import shortDate from '@utils/date/shortDate'
import StateGrid from './stateGrid'

const services: { name: string; url: string; detail?: (body: string) => string }[] = [
    { name: 'login.no', url: 'https://login.no/api/health' },
    {
        name: 'Workerbee',
        url: 'https://workerbee.login.no/api/v2/status',
        detail: (body) => `Running since ${shortDate(new Date(Date.now() - JSON.parse(body).uptime * 1000).toISOString())}`
    },
    {
        name: 'Discord bot and database',
        url: 'https://bot.login.no/api/health/database',
        detail: (body) => `Database answers in ${JSON.parse(body).latency} ms`
    },
    { name: 'Forms', url: 'https://forms-api.login.no/api/ping' },
    { name: 'Studentbee', url: 'https://studentbee-api.login.no/api/health' },
    { name: 'Authentik', url: 'https://authentik.login.no/-/health/live/' },
    { name: 'Wiki', url: 'https://wiki.login.no' },
    { name: 'Vault', url: 'https://vault.login.no/alive' }
]

async function check({ name, url, detail }: (typeof services)[number]) {
    const start = performance.now()
    try {
        const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(3000) })
        const time = Math.round(performance.now() - start)
        const body = await response.text()
        return { name, up: response.ok, text: response.ok ? (detail?.(body) ?? `Answered in ${time} ms`) : `Error ${response.status}` }
    } catch {
        return { name, up: false, text: 'No answer' }
    }
}

export default async function Status() {
    const results = await Promise.all(services.map(check))
    const down = results.filter(({ up }) => !up).length

    return (
        <>
            <p className='text-login-200'>
                {down ? `${down} of ${results.length} services have a problem.` : `All ${results.length} services are up.`}
            </p>
            <StateGrid
                items={results
                    .sort((a, b) => Number(a.up) - Number(b.up))
                    .map(({ name, up, text }) => ({ state: up ? 'good' : 'bad', title: name, text }))}
            />
        </>
    )
}
