import Link from 'next/link'
import { Crown } from 'lucide-react'
import type { OrgUnit } from '@utils/api/authentik/getOrgChart'

type OrgUnitPanelProps = {
    unit: OrgUnit
    title?: string
    leads?: Map<number, string>
    className?: string
}

export default function OrgUnitPanel({ unit, title = unit.name, leads, className = '' }: OrgUnitPanelProps) {
    return (
        <section className='panel'>
            <h2 className='section-title'>
                {title} <span className='text-login-200'>{unit.members.length}</span>
            </h2>
            {unit.members.length === 0 && <p className='mt-2 text-login-200'>No active members</p>}
            <ul className={`-mx-3 mt-2 grid ${className}`}>
                {unit.members.map(({ pk, name, email }) => (
                    <li key={pk}>
                        <Link
                            href={`/org/member/${pk}`}
                            title={email}
                            className='flex min-h-11 flex-col justify-center rounded-md px-3 py-1 hover:bg-login-600 md:min-h-9'
                        >
                            <span className='flex items-center gap-2'>
                                <span className='min-w-0 break-words'>{name}</span>
                                {unit.leaderPks.includes(pk) && (
                                    <Crown className='size-4 shrink-0 text-login' fill='currentColor' role='img' aria-label='Leader' />
                                )}
                            </span>
                            {leads?.has(pk) && <span className='text-sm text-login-200'>Leads {leads.get(pk)}</span>}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}
