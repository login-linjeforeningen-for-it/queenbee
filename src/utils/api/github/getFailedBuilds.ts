import github, { org } from './github'
import services from './services'

type Run = {
    id: number
    name: string
    display_title: string
    html_url: string
    head_sha: string
    conclusion: string | null
    created_at: string
}

export default async function getFailedBuilds() {
    const results = await Promise.all(
        services.map(async (service) => {
            const result = await github<{ workflow_runs: Run[] }>(
                `repos/${org}/${service}/actions/runs?branch=main&event=push&per_page=5`,
                900
            )
            const runs = result?.workflow_runs.filter(({ head_sha }) => head_sha === result.workflow_runs[0].head_sha)
            return { service, runs }
        })
    )
    return {
        unknown: results.filter(({ runs }) => !runs).map(({ service }) => service),
        failed: results.flatMap(({ service, runs }) =>
            (runs ?? []).filter(({ conclusion }) => conclusion === 'failure').map((run) => ({ ...run, service }))
        )
    }
}
