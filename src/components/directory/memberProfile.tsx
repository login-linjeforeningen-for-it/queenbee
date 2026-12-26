import { ExternalLink } from 'lucide-react'
import formatDate from '@utils/date/formatDate'
import BackButton from '@components/navigation/back'
import type { Member as Profile } from '@utils/api/authentik/members'
import { isRemovable } from '@utils/api/authentik/orgGroups'

export default function MemberProfile({ profile, authentikUrl }: { profile: Profile; authentikUrl: string }) {
    const otherGroups = profile.groups.filter((group) => profile.isService || !isRemovable(group))
    const status = [profile.isActive ? 'Active' : 'Deactivated', profile.isSuperuser && 'superuser', profile.isService && 'service account']
    const facts = [
        ['Email', profile.email || 'Not set'],
        ['Account created', profile.joined ? formatDate(profile.joined) : 'Unknown'],
        ['Last login', profile.lastLogin ? formatDate(profile.lastLogin) : 'Never'],
        ['Account', status.filter(Boolean).join(', ')],
        ...(otherGroups.length ? [['Other groups', otherGroups.join(', ')]] : [])
    ]

    return (
        <>
            <BackButton pushURL='/org/directory' previous />

            <div className='mb-2 flex flex-wrap items-center justify-between gap-4'>
                <div className='flex min-w-0 items-center gap-4'>
                    {profile.avatar && <img src={profile.avatar} alt='' className='size-14 rounded-full object-cover' />}
                    <div className='min-w-0'>
                        <h1 className='page-title max-w-full break-words'>{profile.name}</h1>
                        <p className='mt-1 break-words text-login-200'>@{profile.username}</p>
                    </div>
                </div>
                <a
                    href={`${authentikUrl}/if/admin/#/identity/users/${profile.pk}`}
                    target='_blank'
                    rel='noreferrer'
                    className='flex h-11 items-center gap-2 rounded-md bg-login-500 px-4 text-sm font-medium hover:bg-login-400'
                >
                    <ExternalLink className='size-4' /> Open in Authentik
                </a>
            </div>

            <dl className='grid gap-x-10 gap-y-4 rounded-lg bg-panel p-5 sm:grid-cols-2 md:p-7 xl:grid-cols-4'>
                {facts.map(([label, value]) => (
                    <div key={label} className='min-w-0'>
                        <dt className='text-sm text-login-200'>{label}</dt>
                        <dd className={`break-words ${value.startsWith('Deactivated') ? 'text-red-400' : ''}`}>{value}</dd>
                    </div>
                ))}
            </dl>
        </>
    )
}
