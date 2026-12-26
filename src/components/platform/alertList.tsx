import type { PlatformAlert, PlatformRow } from '@utils/api/platform/types'
import shortDate from '@utils/date/shortDate'
import Row from './row'

function toRow({ id, title, text, app, severity, state, since }: PlatformAlert): PlatformRow {
    const active = severity === 'critical' ? 'bad' : 'warning'
    return {
        id,
        title,
        text,
        state: state === 'resolved' ? 'good' : state === 'muted' ? 'off' : active,
        value: `${app}, ${shortDate(since)}${state === 'muted' ? ', muted' : ''}`
    }
}

export default function AlertList({ title, empty, alerts }: { title: string; empty: string; alerts: PlatformAlert[] }) {
    return (
        <section className='panel'>
            <h2 className='section-title'>
                {title} <span className='text-login-200'>{alerts.length}</span>
            </h2>
            {alerts.length ? (
                <ul className='mt-1 -mb-3'>
                    {alerts.map((alert) => (
                        <Row key={alert.id} row={toRow(alert)} />
                    ))}
                </ul>
            ) : (
                <p className='mt-2 text-login-200'>{empty}</p>
            )}
        </section>
    )
}
