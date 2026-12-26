import type { ReactNode } from 'react'
import { CircleAlert, CircleCheck, CircleMinus, TriangleAlert } from 'lucide-react'
import type { PlatformRow } from '@utils/api/platform/types'

const states = {
    good: { icon: CircleCheck, color: 'text-green-400', label: 'Fine' },
    warning: { icon: TriangleAlert, color: 'text-login', label: 'Needs a look' },
    bad: { icon: CircleAlert, color: 'text-red-400', label: 'Problem' },
    off: { icon: CircleMinus, color: 'text-login-200', label: 'Off' }
}

export type StateTextProps = Pick<PlatformRow, 'state' | 'title' | 'text'>

export default function StateText({ state, title, text, children }: StateTextProps & { children?: ReactNode }) {
    const { icon: Icon, color, label } = states[state]

    return (
        <div className='flex min-w-0 flex-1 gap-3'>
            <Icon className={`mt-0.5 size-5 shrink-0 ${color}`} aria-label={label} />
            <div className='min-w-0 flex-1'>
                <p className='font-medium break-words'>{title}</p>
                <p className='text-sm break-words text-login-200'>{text}</p>
                {children}
            </div>
        </div>
    )
}
