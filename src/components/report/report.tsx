import { CircleAlert, CircleCheck } from 'lucide-react'
import MemberTable from '@components/directory/memberTable'
import type { MemberReport } from '@utils/api/authentik/getMemberReport'

export default function Report({ report }: { report: MemberReport }) {
    const findings = [
        {
            title: 'In a group but not in Aktiv',
            description: 'In a committee or on the board, but missing from the Aktiv group.',
            members: report.notInAktiv
        },
        {
            title: 'In Aktiv but no group',
            description: 'Marked active, but not in a committee or on the board.',
            members: report.unplacedActive
        },
        {
            title: `No login for ${report.dormantMonths} months`,
            description: 'Still in Aktiv. Ask if they want to stay, or offboard them.',
            members: report.dormant
        },
        {
            title: 'Deactivated but still in a group',
            description: 'The account is turned off, but it was never removed from its groups.',
            members: report.inactiveAccounts
        }
    ]

    const checks = [
        ...findings.map(({ title, members }) => ({
            title,
            found: members.length ? `${members.length} ${members.length === 1 ? 'member' : 'members'}` : ''
        })),
        { title: 'Committees without a leader', found: report.committeesWithoutLeader.join(', ') },
        { title: 'Empty groups', found: report.emptyUnits.join(', ') }
    ]

    return (
        <div className='mx-auto flex max-w-360 flex-col gap-4'>
            <div className='mb-2'>
                <h1 className='page-title'>Member report</h1>
                <p className='mt-1 text-login-200'>
                    {report.activeCount} members in Aktiv. {checks.filter(({ found }) => found).length} of {checks.length} checks found
                    something.
                </p>
            </div>

            <section className='panel'>
                <ul className='grid gap-x-10 gap-y-3 md:grid-cols-2'>
                    {checks.map(({ title, found }) => {
                        const Icon = found ? CircleAlert : CircleCheck
                        return (
                            <li key={title} className='flex items-center gap-3'>
                                <Icon className={`size-5 shrink-0 ${found ? 'text-login' : 'text-green-400'}`} />
                                <span>
                                    <span className='block font-medium'>{title}</span>
                                    <span className='block text-sm text-login-200'>{found || 'None'}</span>
                                </span>
                            </li>
                        )
                    })}
                </ul>
            </section>

            {findings
                .filter(({ members }) => members.length)
                .map(({ title, description, members }) => (
                    <section key={title} className='mt-4'>
                        <h2 className='section-title'>{title}</h2>
                        <p className='mb-3 text-login-200'>{description}</p>
                        <MemberTable members={members} />
                    </section>
                ))}
        </div>
    )
}
