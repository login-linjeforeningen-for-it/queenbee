import type { ReactNode } from 'react'

export default function RowLink({ href, className = '', children }: { href: string; className?: string; children: ReactNode }) {
    return (
        <li>
            <a href={href} target='_blank' rel='noreferrer' className={`block rounded-md px-3 py-2 hover:bg-login-600 ${className}`}>
                {children}
            </a>
        </li>
    )
}
