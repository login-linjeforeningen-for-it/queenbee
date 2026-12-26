import Link from 'next/link'
import { Alert, Button } from 'uibee/components'
import Activity from '@components/dashboard/activity'
import RecentChanges from '@components/dashboard/recentChanges'
import Upcoming from '@components/dashboard/upcoming'
import getAnnouncements from '@utils/api/bot/announcements/getAnnouncements'
import getAlbums from '@utils/api/workerbee/albums/getAlbums'
import getEvents from '@utils/api/workerbee/events/getEvents'
import getJobs from '@utils/api/workerbee/jobs/getJobs'
import getLocations from '@utils/api/workerbee/locations/getLocations'
import getOrganizations from '@utils/api/workerbee/organizations/getOrganizations'
import getStatisticsNewAdditions from '@utils/api/workerbee/statistics/newAdditions'
import getStatisticsYearlyActivity from '@utils/api/workerbee/statistics/yearlyActivity'

const editable = ['events', 'jobs', 'organizations', 'locations', 'albums', 'rules']

export default async function Home() {
    const [events, jobs, announcements, organizations, locations, albums, additions, activity] = await Promise.all([
        getEvents({ limit: 7, orderBy: 'time_start', sort: 'asc' }),
        getJobs({ limit: 1 }),
        getAnnouncements(),
        getOrganizations({ limit: 1 }),
        getLocations({ limit: 1 }),
        getAlbums({ limit: 1 }),
        getStatisticsNewAdditions(14),
        getStatisticsYearlyActivity()
    ])
    const eventList = typeof events === 'string' ? [] : (events.events ?? [])
    const totals = Object.entries({ events, jobs, announcements, organizations, locations, albums })

    return (
        <div className='mx-auto flex max-w-360 flex-col gap-4'>
            <div className='mb-2 flex flex-wrap items-center justify-between gap-3'>
                <h1 className='page-title'>Dashboard</h1>
                <Button text='New event' icon='+' path='/events/create' className='h-11' />
            </div>
            {typeof activity === 'string' ? (
                <Alert>Could not load the activity graph. Reload the page to try again.</Alert>
            ) : (
                <Activity stats={activity ?? []} />
            )}
            <div className='grid gap-4 xl:grid-cols-[1fr_22rem]'>
                {typeof events === 'string' ? (
                    <Alert>Could not load events. Reload the page, or tell TekKom if it keeps happening.</Alert>
                ) : (
                    <Upcoming events={eventList} />
                )}
                {typeof additions === 'string' ? (
                    <Alert>Could not load recent changes. Reload the page to try again.</Alert>
                ) : (
                    <RecentChanges additions={(additions ?? []).filter(({ source }) => editable.includes(source)).slice(0, 7)} />
                )}
            </div>
            <ul className='flex flex-wrap gap-x-6 text-login-100'>
                {totals.map(([name, result]) => (
                    <li key={name}>
                        <Link href={`/${name}`} className='flex h-11 items-center gap-2 hover:text-login-50 hover:underline'>
                            <span className='font-medium text-login-50'>{typeof result === 'string' ? '?' : result.total_count}</span>
                            {name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
