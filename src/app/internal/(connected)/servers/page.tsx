import Meter from '@components/platform/meter'
import PlatformPage from '@components/platform/platformPage'
import Unavailable from '@components/platform/unavailable'
import UpDown from '@components/platform/upDown'
import platform from '@utils/api/platform/platform'
import type { Server } from '@utils/api/platform/types'
import shortDate from '@utils/date/shortDate'

const high = 80

export default async function Page() {
    const servers = await platform<Server[]>('servers')

    return (
        <PlatformPage title='Machines' demo>
            <Unavailable result={servers} name='machines' tool='Proxmox' />
            <ul className='grid gap-4 xl:grid-cols-2'>
                {servers?.map(({ id, name, use, up, cpu, memory, disk, since }) => {
                    const meters = [
                        ['Processor', cpu],
                        ['Memory', memory],
                        ['Disk', disk]
                    ] as const
                    return (
                        <li key={id} className='panel'>
                            <div className='flex items-center justify-between gap-3'>
                                <h2 className='section-title'>{name}</h2>
                                <UpDown up={up} />
                            </div>
                            <p className='text-sm text-login-200'>
                                {use}
                                {since && `, ${up ? 'running' : 'down'} since ${shortDate(since)}`}
                            </p>
                            <dl className='mt-4 grid gap-3'>
                                {meters.map(
                                    ([label, value]) =>
                                        value !== null && (
                                            <div key={label} className='grid grid-cols-[6rem_1fr_3rem] items-center gap-3'>
                                                <dt className='text-login-200'>{label}</dt>
                                                <dd className='order-last text-right'>{value} %</dd>
                                                <dd aria-hidden>
                                                    <Meter percent={value} high={value >= high} />
                                                </dd>
                                            </div>
                                        )
                                )}
                            </dl>
                        </li>
                    )
                })}
            </ul>
        </PlatformPage>
    )
}
