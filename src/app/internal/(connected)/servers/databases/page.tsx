import ControlButton from '@components/platform/controlButton'
import PlatformPage from '@components/platform/platformPage'
import Unavailable from '@components/platform/unavailable'
import platform from '@utils/api/platform/platform'
import type { Database } from '@utils/api/platform/types'
import shortDate from '@utils/date/shortDate'
import hasOldBackup from '@utils/hasOldBackup'

export default async function Page() {
    const databases = await platform<Database[]>('databases')
    const old = databases?.filter(hasOldBackup).length

    return (
        <PlatformPage
            title='Databases'
            demo
            text={
                databases &&
                (old ? `No backup from the last day: ${old} of ${databases.length}.` : 'All of them have a backup from the last day.')
            }
        >
            <Unavailable result={databases} name='databases' tool='Argo CD' />
            <ul className='grid gap-4 xl:grid-cols-2'>
                {databases?.map((database) => {
                    const { id, name, size, connections, maxConnections, lastBackup, lastTest, running } = database
                    const facts = [
                        ['Size', size ?? 'Could not be read'],
                        ['Connections', connections === null ? 'Could not be read' : `${connections} of ${maxConnections}`],
                        ['Last backup', running ? 'Running now' : lastBackup ? shortDate(lastBackup) : 'Never'],
                        ...(lastTest ? [['Last restore test', shortDate(lastTest)]] : [])
                    ]
                    return (
                        <li key={id} className='panel'>
                            <div className='flex flex-wrap items-center justify-between gap-3'>
                                <h2 className='section-title'>{name}</h2>
                                {!running && (
                                    <ControlButton
                                        kind='databases'
                                        id={id}
                                        action='backup'
                                        text='Back up now'
                                        done={`Backing up ${name}`}
                                    />
                                )}
                            </div>
                            <dl className='mt-4 grid gap-y-2'>
                                {facts.map(([label, value]) => (
                                    <div key={label} className='grid grid-cols-[9rem_1fr]'>
                                        <dt className='text-login-200'>{label}</dt>
                                        <dd className={label === 'Last backup' && !running && hasOldBackup(database) ? 'text-red-400' : ''}>
                                            {value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </li>
                    )
                })}
            </ul>
        </PlatformPage>
    )
}
