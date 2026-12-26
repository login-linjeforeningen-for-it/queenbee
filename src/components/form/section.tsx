import type { ReactNode } from 'react'

type SectionProps = {
    id: string
    title?: string
    description?: string
    children: ReactNode
}

export default function Section({ id, title, description, children }: SectionProps) {
    return (
        <section id={id} className='scroll-mt-4 rounded-lg bg-panel p-5 pb-1 md:p-7 md:pb-3'>
            {title && <h2 className='section-title'>{title}</h2>}
            {description && <p className='text-login-200'>{description}</p>}
            <div className={`grid grid-cols-1 gap-x-6 md:grid-cols-2 ${title ? 'mt-4' : ''}`}>{children}</div>
        </section>
    )
}
