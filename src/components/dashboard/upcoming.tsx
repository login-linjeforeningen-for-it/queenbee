import Link from 'next/link'
import EventStatus from '@components/events/eventStatus'
import DateTile from '@components/events/dateTile'
import weekdayTime from '@utils/date/weekdayTime'

export default function Upcoming({ events }: { events: GetEventProps[] }) {
    return (
        <section className='panel'>
            <div className='-mt-2 flex flex-wrap items-center justify-between gap-x-4'>
                <h2 className='section-title'>Upcoming events</h2>
                <Link href='/events' className='flex h-11 items-center text-login hover:underline'>
                    All events
                </Link>
            </div>
            {events.length ? (
                <ul className='mt-1 -mx-3 flex flex-col gap-1'>
                    {events.map((event) => (
                        <li key={event.id}>
                            <Link
                                href={`/events/update/${event.id}`}
                                className='flex items-center gap-4 rounded-md px-3 py-2 hover:bg-login-600'
                            >
                                <DateTile date={event.time_start} color={event.category?.color} />
                                <span className='min-w-0 flex-1 items-center justify-between gap-4 sm:flex'>
                                    <span className='block'>
                                        <span className='block font-medium'>{event.name_no}</span>
                                        <span className='block text-sm text-login-200'>
                                            {[weekdayTime(event.time_start), event.location?.name_no].filter(Boolean).join(', ')}
                                        </span>
                                    </span>
                                    <EventStatus event={event} />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className='mt-3 text-login-100'>No upcoming events. Create one with New event.</p>
            )}
        </section>
    )
}
