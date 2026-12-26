import Link from 'next/link'
import formatDate from '@utils/date/formatDate'

export default function RecentChanges({ additions }: { additions: GetStatisticsNewAdditionsProps }) {
    return (
        <section className='panel'>
            <h2 className='section-title -mt-2 flex min-h-11 items-center'>Recent changes</h2>
            {additions.length ? (
                <ul className='mt-1 -mx-3 flex flex-col gap-1'>
                    {additions.map(({ id, source, action, name_en, updated_at }) => (
                        <li key={`${source}-${id}-${action}-${updated_at}`}>
                            <Link href={`/${source}/update/${id}`} className='block rounded-md px-3 py-2 hover:bg-login-600'>
                                <span className='block truncate font-medium'>{name_en}</span>
                                <span className='text-sm text-login-200'>
                                    {formatDate(updated_at)}, {action} in {source}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className='mt-3 text-login-100'>No changes yet.</p>
            )}
        </section>
    )
}
