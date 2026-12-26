import type { ReactNode } from 'react'

export default function RowTitle({ title, children }: { title: ReactNode; children: ReactNode }) {
    return (
        <div className='w-[calc(100vw-6.75rem)] min-[22rem]:w-[calc(100vw-7.5rem)] md:w-max md:max-w-80'>
            <div className='font-medium'>{title}</div>
            {children}
        </div>
    )
}
