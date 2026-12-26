import { CircleCheck } from 'lucide-react'
import getVulnerabilities from '@utils/api/osv/getVulnerabilities'
import RowLink from './rowLink'

const colors: Record<string, string> = { CRITICAL: 'text-red-400', HIGH: 'text-red-400', MODERATE: 'text-login' }

export default async function Vulnerabilities() {
    const { checked, failed, found } = await getVulnerabilities()

    return (
        <>
            <p className='text-login-200'>Checked {checked} packages from our code on GitHub against osv.dev. Can be an hour old.</p>
            {!!failed.length && <p className='mt-2 text-red-400'>Could not check {failed.join(', ')}.</p>}
            {!found.length && !failed.length && (
                <p className='mt-4 flex items-center gap-2'>
                    <CircleCheck className='size-5 text-green-400' />
                    No known vulnerabilities.
                </p>
            )}
            <ul className='-mx-3 mt-3 flex flex-col'>
                {found.map(({ id, app, name, version, summary, severity, fixed }) => (
                    <RowLink key={app + name + id} href={`https://osv.dev/vulnerability/${id}`} className='justify-between gap-x-6 md:flex'>
                        <span className='min-w-0'>
                            <span className='block font-medium break-words'>{summary ?? id}</span>
                            <span className='block text-sm break-words text-login-200'>
                                {app}: {name} {version}
                                {fixed.length ? `, fixed in ${fixed.join(' or ')}` : ', no fixed version yet'}
                            </span>
                        </span>
                        <span className={`block shrink-0 text-sm/6 font-medium capitalize ${colors[severity ?? ''] ?? 'text-login-200'}`}>
                            {(severity ?? 'Unknown').toLowerCase()}
                        </span>
                    </RowLink>
                ))}
            </ul>
        </>
    )
}
