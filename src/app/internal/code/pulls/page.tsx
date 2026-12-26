import { Alert } from 'uibee/components'
import PlatformPage from '@components/platform/platformPage'
import RowLink from '@components/platform/rowLink'
import getPullRequests, { isUpdate } from '@utils/api/github/getPullRequests'
import formatDate from '@utils/date/formatDate'

export const dynamic = 'force-dynamic'

const getRepo = ({ repository_url }: { repository_url: string }) => repository_url.split('/').pop()

export default async function Page() {
    const items = (await getPullRequests())?.items
    const ours = items?.filter((item) => !isUpdate(item)) ?? []
    const updates = Map.groupBy(items?.filter(isUpdate) ?? [], getRepo)
    const sections = [
        { title: 'From people', pulls: ours },
        ...[...updates].map(([repo, pulls]) => ({ title: `Updates for ${repo}`, pulls }))
    ]

    return (
        <PlatformPage title='Pull requests' text='Code waiting to be reviewed, and new versions of packages from Dependabot.'>
            {!items && <Alert>GitHub did not answer. Try again in a few minutes.</Alert>}
            {items &&
                sections.map(({ title, pulls }) => (
                    <section key={title} className='panel'>
                        <h2 className='section-title mb-3'>
                            {title} <span className='text-login-200'>{pulls.length}</span>
                        </h2>
                        {!pulls.length && <p className='text-login-200'>Nothing to review.</p>}
                        <ul className='-mx-3'>
                            {pulls.map((pull) => (
                                <RowLink key={pull.id} href={pull.html_url} className='justify-between gap-x-6 md:flex'>
                                    <span className='block min-w-0 break-words'>{pull.title}</span>
                                    <span className='shrink-0 text-sm/6 text-login-200'>
                                        {pulls === ours && `${getRepo(pull)}, `}
                                        {formatDate(pull.updated_at)}
                                    </span>
                                </RowLink>
                            ))}
                        </ul>
                    </section>
                ))}
        </PlatformPage>
    )
}
