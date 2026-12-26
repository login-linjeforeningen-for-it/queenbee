import { org } from '@utils/api/github/github'

const day = 86400
const lockfiles = [
    'beehive/main/bun.lock',
    'beeformed/main/api/bun.lock',
    'beeformed/main/frontend/bun.lock',
    'beekeeper/main/api/bun.lock',
    'dronebee/main/bun.lock',
    'dronebee/main/api/bun.lock',
    'queenbee/main/bun.lock',
    'studentbee/main/api/bun.lock',
    'studentbee/main/frontend/bun.lock',
    'workerbee/main/api/go.mod'
]

const severities = ['CRITICAL', 'HIGH', 'MODERATE', 'LOW']
const rank = (severity = '') => severities.indexOf(severity) + 1 || severities.length + 1

type Advisory = {
    id: string
    summary?: string
    database_specific?: { severity?: string }
    affected?: { package?: { name: string }; ranges?: { events: { fixed?: string }[] }[] }[]
}

async function request(url: string, revalidate: number, init?: RequestInit) {
    const response = await fetch(url, { ...init, next: { revalidate }, signal: AbortSignal.timeout(8000) })
    if (!response.ok) throw new Error(`${url} answered ${response.status}`)
    return response
}

function getPackages(file: string, text: string) {
    const isGo = file.endsWith('go.mod')
    const pattern = isGo ? /^\s*(?:require )?([\w./-]+\.[\w./-]+) v([\w.+-]+)/gm : /^ {4}"[^"]+": \["((?:@[^"/]+\/)?[^"@]+)@([^":]+)"/gm
    const packages = [...text.matchAll(pattern)].map(([, name, version]) => ({ name, version }))
    return [...new Map(packages.map((item) => [`${item.name}@${item.version}`, item])).values()].map(({ name, version }) => ({
        package: { name, ecosystem: isGo ? 'Go' : 'npm' },
        version
    }))
}

async function checkFile(path: string) {
    const app = path.replace('/main/', '/').replace(/\/?(bun\.lock|go\.mod)$/, '')
    try {
        const text = await (await request(`https://raw.githubusercontent.com/${org}/${path}`, 3600)).text()
        const queries = getPackages(path, text)
        const body = JSON.stringify({ queries })
        const { results } = await (await request('https://api.osv.dev/v1/querybatch', 3600, { method: 'POST', body })).json()
        const hits = (results as { vulns?: { id: string }[] }[]).flatMap(({ vulns }, i) =>
            (vulns ?? []).map(({ id }) => ({ id, name: queries[i].package.name, version: queries[i].version }))
        )
        const found = await Promise.all(
            hits.map(async (hit) => {
                const advisory: Advisory = await (await request(`https://api.osv.dev/v1/vulns/${hit.id}`, day)).json()
                const fixed = advisory.affected
                    ?.filter((item) => item.package?.name === hit.name)
                    .flatMap((item) => item.ranges ?? [])
                    .flatMap((range) => range.events)
                    .flatMap((event) => event.fixed ?? [])
                return { ...hit, summary: advisory.summary, severity: advisory.database_specific?.severity, fixed: [...new Set(fixed)] }
            })
        )
        return { app, packages: queries.length, found }
    } catch {
        return { app, packages: 0, found: [] }
    }
}

export default async function getVulnerabilities() {
    const results = await Promise.all(lockfiles.map(checkFile))
    return {
        checked: results.reduce((sum, { packages }) => sum + packages, 0),
        failed: results.filter(({ packages }) => !packages).map(({ app }) => app),
        found: results
            .flatMap(({ app, found }) => found.map((item) => ({ ...item, app })))
            .sort((a, b) => rank(a.severity) - rank(b.severity))
    }
}
