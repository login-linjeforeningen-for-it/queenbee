import type { PlatformRow } from '@utils/api/platform/types'
import Meter from './meter'
import StateText from './stateText'

export default function Row({ row }: { row: PlatformRow }) {
    return (
        <li className='flex flex-col justify-between gap-x-6 gap-y-1 border-login-500 py-3 not-first:border-t md:flex-row md:items-center'>
            <StateText state={row.state} title={row.title} text={row.text}>
                {row.percent !== undefined && (
                    <div className='mt-2 max-w-xl'>
                        <Meter percent={row.percent} high={row.state === 'bad'} />
                    </div>
                )}
            </StateText>
            {row.value && <span className='shrink-0 text-sm text-login-100 max-md:pl-8'>{row.value}</span>}
        </li>
    )
}
