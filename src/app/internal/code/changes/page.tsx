import { Alert } from 'uibee/components'
import PlatformPage from '@components/platform/platformPage'
import RowLink from '@components/platform/rowLink'
import getCommits from '@utils/api/github/getCommits'

export const dynamic = 'force-dynamic'

const zone = { timeZone: 'Europe/Oslo' }

export default async function Page() {
    const commits = await getCommits()
    const days = Map.groupBy(commits ?? [], ({ date }) =>
        new Date(date).toLocaleDateString('en-GB', { ...zone, weekday: 'long', day: 'numeric', month: 'long' })
    )

    return (
        <PlatformPage title='Changes' text='What changed in our code lately. Start here if something suddenly broke.'>
            {!commits && <Alert>GitHub did not answer. Try again in a few minutes.</Alert>}
            {commits && !days.size && <p className='text-login-100'>No changes in the last 60 days.</p>}
            {[...days].map(([day, items]) => (
                <section key={day} className='panel'>
                    <h2 className='section-title'>{day}</h2>
                    <ul className='-mx-3 mt-2'>
                        {items.map(({ sha, url, repo, title, date }) => (
                            <RowLink key={repo + sha} href={url} className='gap-x-4 md:grid md:grid-cols-[4rem_9rem_1fr]'>
                                <span className='text-login-200 max-md:hidden'>
                                    {new Date(date).toLocaleTimeString('en-GB', {
                                        ...zone,
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </span>
                                <span className='text-login-200 max-md:block max-md:text-sm'>{repo}</span>
                                <span className='min-w-0 break-words'>{title}</span>
                            </RowLink>
                        ))}
                    </ul>
                </section>
            ))}
        </PlatformPage>
    )
}
