import config from '@config'
import platform from '@utils/api/platform/platform'
import type { PlatformRow } from '@utils/api/platform/types'
import type { RowSection } from './pages'
import Row from './row'
import Unavailable from './unavailable'

export default async function RowList({ kind, title, empty, demo }: RowSection & { demo?: boolean }) {
    const rows = config.url.platform ? await platform<PlatformRow[]>(kind) : undefined

    return (
        <section className='panel'>
            <div className='flex items-baseline justify-between gap-3'>
                <h2 className='section-title'>{title}</h2>
                {demo && config.platformDemo && <span className='shrink-0 text-sm text-login-200'>Demo data</span>}
            </div>
            {!rows && (
                <div className='mt-2'>
                    <Unavailable result={rows} name={title} />
                </div>
            )}
            {rows && !rows.length && <p className='mt-2 text-login-200'>{empty}</p>}
            {!!rows?.length && (
                <ul className='mt-1 -mb-3'>
                    {rows.map((row) => (
                        <Row key={row.id} row={row} />
                    ))}
                </ul>
            )}
        </section>
    )
}
