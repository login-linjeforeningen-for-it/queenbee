import type { ReactNode } from 'react'
import config from '@config'

type PlatformPageProps = {
    title: string
    text?: ReactNode
    demo?: boolean
    children?: ReactNode
}

export default function PlatformPage({ title, text, demo, children }: PlatformPageProps) {
    return (
        <div className='mx-auto flex max-w-360 flex-col gap-4'>
            <div className='mb-2'>
                <div className='flex items-center justify-between gap-3'>
                    <h1 className='page-title'>{title}</h1>
                    {demo && config.platformDemo && <span className='shrink-0 text-sm text-login-200'>Demo data</span>}
                </div>
                {text && <p className='mt-1 text-login-200'>{text}</p>}
            </div>
            {children}
        </div>
    )
}
