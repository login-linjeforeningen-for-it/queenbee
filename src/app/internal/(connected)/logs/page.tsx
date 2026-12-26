import { SearchInput } from 'uibee/components'
import FilterSelect from '@components/platform/filterSelect'
import PlatformPage from '@components/platform/platformPage'
import Unavailable from '@components/platform/unavailable'
import platform from '@utils/api/platform/platform'
import type { LogLine } from '@utils/api/platform/types'
import hideSecrets from '@utils/hideSecrets'

const colors = { error: 'text-red-400', warning: 'text-login', info: 'text-login-200' }
const levels = [
    { value: 'error', label: 'Error' },
    { value: 'warning', label: 'Warning' },
    { value: 'info', label: 'Info' }
]
const limit = 100

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
    const { q, app, level } = await searchParams
    const result = await platform<LogLine[]>('logs')
    const logs = result?.map((line) => ({ ...line, text: hideSecrets(line.text) }))
    const search = (q ?? '').toLowerCase()
    const found = logs?.filter(
        (line) => (!app || line.app === app) && (!level || line.level === level) && line.text.toLowerCase().includes(search)
    )
    const apps = [...new Set(logs?.map((line) => line.app))].sort().map((name) => ({ value: name, label: name }))

    return (
        <PlatformPage
            title='Logs'
            demo
            text={
                <>
                    The newest lines, plus errors and warnings from the last 24 hours. Passwords, tokens and emails are hidden.{' '}
                    <a href='https://signoz.login.no' target='_blank' rel='noreferrer' className='text-login hover:underline'>
                        Older logs are in SigNoz
                    </a>
                </>
            }
        >
            <Unavailable result={result} name='logs' tool='SigNoz' />
            {logs && (
                <div className='flex flex-wrap items-center gap-3'>
                    <div className='w-full *:w-full md:max-w-80'>
                        <SearchInput />
                    </div>
                    <FilterSelect name='level' all='All levels' options={levels} />
                    <FilterSelect name='app' all='All apps' options={apps} />
                </div>
            )}
            {found && (
                <section className='panel'>
                    <p className='text-sm text-login-200'>
                        {found.length
                            ? `The newest ${Math.min(limit, found.length)} of ${found.length} lines`
                            : 'Nothing matches. Try another search or filter.'}
                    </p>
                    <ul className='mt-3 font-mono text-sm'>
                        {found.slice(0, limit).map((line) => (
                            <li
                                key={line.id}
                                className='flex flex-wrap gap-x-4 border-login-500 py-2 not-first:border-t md:grid md:grid-cols-[5rem_5rem_7rem_1fr]'
                            >
                                <span className='text-login-200'>
                                    {new Date(line.time).toLocaleTimeString('en-GB', { timeZone: 'Europe/Oslo' })}
                                </span>
                                <span className={colors[line.level]}>{line.level}</span>
                                <span className='text-login-200'>{line.app}</span>
                                <span className='min-w-0 break-words max-md:basis-full'>{line.text}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </PlatformPage>
    )
}
