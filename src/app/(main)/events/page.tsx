import EventStatus from '@components/events/eventStatus'
import Signup from '@components/events/signup'
import ListPage, { listParams, listResult, type SearchParams } from '@components/table/listPage'
import ManagedTable from '@components/table/managedTable'
import RowTitle from '@components/table/rowTitle'
import HistoricalSwitch from '@components/inputs/historical'
import deleteEvent from '@utils/api/workerbee/events/deleteEvent'
import getEvents from '@utils/api/workerbee/events/getEvents'
import shortDate from '@utils/date/shortDate'

const columns = [
    { key: 'name_no', label: 'Name' },
    { key: 'status', sortable: false },
    { key: 'time_start', label: 'Starts' },
    { key: 'signup', sortable: false },
    { key: 'updated_at' }
]

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
    const { historical, column, order } = await searchParams
    const params = {
        ...(await listParams(searchParams)),
        historical: historical === 'true',
        orderBy: column ?? 'time_start',
        ...(historical === 'true' && !column && !order && { sort: 'desc' as const })
    }
    const { data, ...result } = listResult(await getEvents(params), 'events')
    const rows = (data as GetEventProps[]).map((event) => ({
        id: event.id,
        name: event.name_no,
        name_no: (
            <RowTitle title={event.name_no}>
                <div className='text-login-200 max-md:hidden'>{event.name_en}</div>
                <div className='mt-0.5 flex flex-wrap gap-x-3 text-login-200 md:hidden'>
                    {shortDate(event.time_start)}
                    <EventStatus event={event} />
                </div>
            </RowTitle>
        ),
        status: <EventStatus event={event} />,
        time_start: <span className='whitespace-nowrap'>{shortDate(event.time_start)}</span>,
        signup: <Signup event={event} />,
        updated_at: event.updated_at
    }))

    return (
        <ListPage
            title='Events'
            aside={<HistoricalSwitch name='historical' label='Past events' />}
            createText='New event'
            createPath='events/create'
        >
            <ManagedTable
                {...result}
                data={rows}
                columns={columns}
                rawKeys={['name_no', 'status', 'time_start', 'signup']}
                deleteAction={deleteEvent}
                redirectPath='/events/update'
                pageSize={params.limit}
            />
        </ListPage>
    )
}
