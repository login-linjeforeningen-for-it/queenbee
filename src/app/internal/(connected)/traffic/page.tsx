import FilterSelect from '@components/platform/filterSelect'
import PlatformPage from '@components/platform/platformPage'
import Unavailable from '@components/platform/unavailable'
import platform from '@utils/api/platform/platform'
import type { Traffic } from '@utils/api/platform/types'

const count = (value: number) => value.toLocaleString('nb-NO')
const clock = (time: string) => new Date(time).toLocaleTimeString('en-GB', { timeZone: 'Europe/Oslo', hour: '2-digit', minute: '2-digit' })

const periods = [{ value: '7d', label: 'Last 7 days' }]
const statuses = [
    { value: 'errors', label: 'Errors' },
    { value: 'slow', label: 'Slower than 1 second' }
]
const date = (time: string) => new Date(time).toLocaleDateString('en-GB', { timeZone: 'Europe/Oslo' })
const day = (time: string) => new Date(time).toLocaleDateString('en-GB', { timeZone: 'Europe/Oslo', weekday: 'short' })

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
    const { period, app, only } = await searchParams
    const query = { period, app, only }
    const search = new URLSearchParams(Object.entries(query).filter((entry): entry is [string, string] => !!entry[1]))
    const traffic = await platform<Traffic>(`traffic?${search}`)
    const label = period === '7d' ? day : clock
    if (!traffic) {
        return (
            <PlatformPage title='Traffic' demo>
                <Unavailable result={traffic} name='traffic' tool='SigNoz' />
            </PlatformPage>
        )
    }

    const { hours, apps, names, missing } = traffic
    const sum = (list: Traffic['hours']) => list.reduce((total, { requests }) => total + requests, 0)
    const bars =
        period === '7d'
            ? [...Map.groupBy(hours, ({ time }) => date(time)).values()].map((list) => ({ time: list[0].time, requests: sum(list) }))
            : hours
    const highest = Math.max(1, ...bars.map(({ requests }) => requests))

    return (
        <PlatformPage title='Traffic' demo>
            <div className='flex flex-wrap items-center gap-3'>
                <FilterSelect name='period' all='Last 24 hours' options={periods} />
                <FilterSelect name='only' all='All requests' options={statuses} />
                <FilterSelect name='app' all='All apps' options={names.map((name) => ({ value: name, label: name }))} />
            </div>
            <section className='panel'>
                <h2 className='section-title'>{count(sum(hours))} requests</h2>
                <ol className='mt-4 flex h-40 items-end gap-0.5 md:gap-1'>
                    {bars.map(({ time, requests }) => (
                        <li
                            key={time}
                            title={`${label(time)}: ${count(requests)} requests`}
                            className='min-h-0.5 flex-1 rounded-t-xs bg-login hover:bg-login-50'
                            style={{ height: `${(requests / highest) * 100}%` }}
                        >
                            <span className='sr-only'>{`${label(time)}: ${count(requests)} requests`}</span>
                        </li>
                    ))}
                </ol>
                <p aria-hidden className='mt-2 flex text-sm text-login-200'>
                    {bars
                        .filter((_, i) => i % Math.ceil(bars.length / 8) === 0)
                        .map(({ time }) => (
                            <span key={time} className='flex-1'>
                                {label(time)}
                            </span>
                        ))}
                </p>
            </section>
            <div className='grid items-start gap-4 xl:grid-cols-2'>
                <section className='panel'>
                    <h2 className='section-title'>By app</h2>
                    <table className='mt-3 w-full text-right'>
                        <thead className='text-sm text-login-200'>
                            <tr>
                                <th className='py-2 text-left font-normal'>App</th>
                                <th className='font-normal'>Requests</th>
                                <th className='font-normal'>Errors</th>
                                <th className='font-normal'>Speed</th>
                            </tr>
                        </thead>
                        <tbody>
                            {apps.map(({ name, requests, errors, time }) => (
                                <tr key={name} className='border-t border-login-500'>
                                    <td className='py-2 text-left font-medium'>{name}</td>
                                    <td>{count(requests)}</td>
                                    <td className={errors / requests > 0.01 ? 'text-red-400' : ''}>{count(errors)}</td>
                                    <td>{time} ms</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
                <section className='panel'>
                    <h2 className='section-title'>Pages people did not find</h2>
                    <p className='text-login-200'>Often a broken link somewhere.</p>
                    {!missing.length && <p className='mt-3'>None.</p>}
                    <ul className='mt-3'>
                        {missing.map(({ path, count: times }) => (
                            <li key={path} className='flex justify-between gap-4 border-login-500 py-2 not-first:border-t'>
                                <span className='min-w-0 break-all'>{path}</span>
                                <span className='shrink-0 text-login-200'>{count(times)} times</span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </PlatformPage>
    )
}
