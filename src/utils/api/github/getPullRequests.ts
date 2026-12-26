import github, { org } from './github'

type PullRequest = {
    id: number
    title: string
    html_url: string
    repository_url: string
    updated_at: string
    user: { type: string } | null
}

export const isUpdate = ({ user }: PullRequest) => user?.type === 'Bot'

export default async function getPullRequests() {
    return await github<{ items: PullRequest[] }>(`search/issues?q=org:${org}+is:pr+is:open+archived:false&sort=updated&per_page=100`, 300)
}
