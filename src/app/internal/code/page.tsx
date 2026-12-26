import { CircleCheck, CircleHelp, Clock } from 'lucide-react'
import PlatformPage from '@components/platform/platformPage'
import RowLink from '@components/platform/rowLink'
import RowList from '@components/platform/rowList'
import StateText from '@components/platform/stateText'
import getDeploys from '@utils/api/github/getDeploys'
import getFailedBuilds from '@utils/api/github/getFailedBuilds'
import { org } from '@utils/api/github/github'
import shortDate from '@utils/date/shortDate'

export const dynamic = 'force-dynamic'

const states = {
    current: { text: 'Up to date', icon: CircleCheck, color: 'text-green-400' },
    waiting: { text: 'Not deployed yet', icon: Clock, color: 'text-sky-400' },
    unknown: { text: 'Could not check', icon: CircleHelp, color: 'text-login-200' }
}

export default async function Page() {
    const [deploys, { failed, unknown }] = await Promise.all([getDeploys(), getFailedBuilds()])

    return (
        <PlatformPage title='Deploys' text='The newest code on main, and whether it is rolled out yet. Can be 5 minutes old.'>
            <ul className='rounded-lg bg-panel px-5 md:px-7'>
                {deploys.map(({ service, commit, deployed, state }) => {
                    const { text, icon: Icon, color } = states[state]
                    return (
                        <li
                            key={service}
                            className='grid gap-x-6 gap-y-1 border-login-500 py-4 not-first:border-t md:grid-cols-[9rem_1fr_11rem] md:items-center'
                        >
                            <a
                                href={`https://github.com/${org}/${service}`}
                                target='_blank'
                                rel='noreferrer'
                                className='w-fit font-medium capitalize hover:underline'
                            >
                                {service}
                            </a>
                            <div className='min-w-0'>
                                {commit ? (
                                    <a href={commit.url} target='_blank' rel='noreferrer' className='block truncate hover:underline'>
                                        {commit.title}
                                    </a>
                                ) : (
                                    <span className='text-login-200'>
                                        {state === 'unknown' ? 'GitHub did not answer' : 'No changes in the last 60 days'}
                                    </span>
                                )}
                                <span className='block text-sm text-login-200'>
                                    {[commit && shortDate(commit.date), deployed && `Rolled out: ${deployed}`].filter(Boolean).join(', ')}
                                </span>
                            </div>
                            <span className={`flex items-center gap-2 text-sm font-medium ${color}`}>
                                <Icon className='size-4 shrink-0' />
                                {text}
                            </span>
                        </li>
                    )
                })}
            </ul>
            <section className='panel'>
                <h2 className='section-title'>Failed builds</h2>
                {!!unknown.length && <p className='mt-2 text-login-200'>GitHub did not answer for {unknown.join(', ')}.</p>}
                {!failed.length && !unknown.length && <p className='mt-2 text-login-200'>The newest code builds in every app.</p>}
                {!!failed.length && (
                    <ul className='-mx-3 mt-2'>
                        {failed.map(({ id, service, name, display_title, html_url, created_at }) => (
                            <RowLink key={id} href={html_url}>
                                <StateText state='bad' title={display_title} text={`${service}, ${name}, ${shortDate(created_at)}`} />
                            </RowLink>
                        ))}
                    </ul>
                )}
            </section>
            <RowList demo kind='containers' title='Running now' empty='Nothing is running.' />
        </PlatformPage>
    )
}
