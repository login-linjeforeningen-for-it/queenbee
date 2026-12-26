import github, { org } from './github'

type Commit = {
    sha: string
    html_url: string
    repository: { name: string }
    commit: { message: string; committer: { date: string } }
}

const period = 60 * 24 * 60 * 60 * 1000

export default async function getCommits() {
    const since = new Date(Date.now() - period).toISOString().slice(0, 10)
    const result = await github<{ items: Commit[] }>(
        `search/commits?q=org:${org}+committer-date:%3E${since}&sort=committer-date&order=desc&per_page=100`,
        300
    )
    return result?.items.map(({ sha, html_url, repository, commit }) => ({
        sha,
        url: html_url,
        repo: repository.name,
        title: commit.message.split('\n')[0],
        date: commit.committer.date
    }))
}
