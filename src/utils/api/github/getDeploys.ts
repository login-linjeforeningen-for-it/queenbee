import getCommits from './getCommits'
import { org } from './github'
import services from './services'

async function getDeployed(service: string) {
    try {
        const response = await fetch(`https://raw.githubusercontent.com/${org}/apiary/main/services/${service}/kustomization.yaml`, {
            next: { revalidate: 300 },
            signal: AbortSignal.timeout(5000)
        })
        return response.ok ? (await response.text()).match(/newTag: sha-([0-9a-f]+)/)?.[1] : undefined
    } catch {
        return undefined
    }
}

export default async function getDeploys() {
    const commits = await getCommits()

    return await Promise.all(
        services.map(async (service) => {
            const deployed = await getDeployed(service)
            const commit = commits?.find(({ repo }) => repo === service)
            const state = !commits || !deployed ? 'unknown' : !commit || commit.sha.startsWith(deployed) ? 'current' : 'waiting'
            return { service, commit, deployed, state } as const
        })
    )
}
