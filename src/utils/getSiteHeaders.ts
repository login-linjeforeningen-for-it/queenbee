const sites = [
    'login.no',
    'queenbee.login.no',
    'forms.login.no',
    'studentbee.login.no',
    'wiki.login.no',
    'authentik.login.no',
    'vault.login.no',
    'zammad.login.no'
]

const protections = [
    { header: 'strict-transport-security', name: 'HTTPS only rule' },
    { header: 'x-content-type-options', name: 'File type rule' },
    { header: 'x-frame-options', name: 'Framing rule' },
    { header: 'content-security-policy', name: 'Content Security Policy' }
]

async function check(site: string) {
    try {
        const response = await fetch(`https://${site}`, { cache: 'no-store', signal: AbortSignal.timeout(4000) })
        return { site, missing: protections.filter(({ header }) => !response.headers.has(header)).map(({ name }) => name) }
    } catch {
        return { site, missing: undefined }
    }
}

export default async function getSiteHeaders() {
    return await Promise.all(sites.map(check))
}
