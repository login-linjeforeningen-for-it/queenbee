import AlertList from '@components/platform/alertList'
import PlatformPage from '@components/platform/platformPage'
import Unavailable from '@components/platform/unavailable'
import UpDown from '@components/platform/upDown'
import platform from '@utils/api/platform/platform'
import type { Monitor, PlatformAlert } from '@utils/api/platform/types'

const maxBars = 48

function toBars(history: Monitor['history']) {
    const size = Math.ceil(history.length / maxBars)
    return Array.from({ length: Math.ceil(history.length / size) }, (_, i) => history.slice(i * size, (i + 1) * size).includes(null))
}

export default async function Page() {
    const [monitors, alerts] = await Promise.all([platform<Monitor[]>('monitors'), platform<PlatformAlert[]>('alerts')])
    const down = monitors?.filter(({ state }) => state === 'down').length

    return (
        <PlatformPage
            title='Monitoring'
            demo
            text={monitors?.length ? (down ? `Down: ${down} of ${monitors.length} services.` : 'Everything is up.') : undefined}
        >
            <Unavailable result={alerts} name='alerts' tool='SigNoz' />
            {alerts && (
                <AlertList title='Alerts' empty='Nothing needs attention.' alerts={alerts.filter(({ state }) => state !== 'resolved')} />
            )}
            <Unavailable result={monitors} name='services' />
            {monitors && (
                <section className='panel'>
                    <h2 className='section-title'>Services</h2>
                    <ul className='mt-1 -mb-4'>
                        {monitors
                            .sort((a, b) => Number(b.state === 'down') - Number(a.state === 'down'))
                            .map(({ id, name, state, uptime, time, history }) => {
                                const failed = history.filter((value) => value === null).length
                                return (
                                    <li
                                        key={id}
                                        className='grid gap-x-8 gap-y-3 border-login-500 py-4 not-first:border-t lg:grid-cols-[11rem_1fr_9rem] lg:items-center'
                                    >
                                        <span>
                                            <span className='block font-medium'>{name}</span>
                                            <UpDown up={state === 'up'} />
                                        </span>
                                        <span
                                            role='img'
                                            aria-label={`Last 24 hours: ${failed} of ${history.length} checks failed`}
                                            title={`Last 24 hours: ${failed} of ${history.length} checks failed`}
                                            className='flex h-5 gap-0.5'
                                        >
                                            {toBars(history).map((failing, i) => (
                                                <span key={i} className={`flex-1 rounded-xs ${failing ? 'bg-red-400' : 'bg-login-400'}`} />
                                            ))}
                                        </span>
                                        <span>
                                            <span className='block'>{uptime} % up</span>
                                            <span className='block text-sm text-login-200'>
                                                {state === 'up' ? `${time} ms` : 'No answer time'}
                                            </span>
                                        </span>
                                    </li>
                                )
                            })}
                    </ul>
                </section>
            )}
            {alerts && (
                <AlertList title='Resolved' empty='No resolved alerts.' alerts={alerts.filter(({ state }) => state === 'resolved')} />
            )}
        </PlatformPage>
    )
}
