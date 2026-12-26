import EventStatus, { Status } from '@components/events/eventStatus'
import ListPage, { listParams, listResult, type SearchParams } from '@components/table/listPage'
import ManagedTable from '@components/table/managedTable'
import RowTitle from '@components/table/rowTitle'
import HistoricalSwitch from '@components/inputs/historical'
import deleteJob from '@utils/api/workerbee/jobs/deleteJob'
import getJobs from '@utils/api/workerbee/jobs/getJobs'
import shortDate from '@utils/date/shortDate'

const columns = [
    { key: 'title_no', label: 'Title' },
    { key: 'status', sortable: false },
    { key: 'time_publish', label: 'Published' },
    { key: 'time_expire', label: 'Closes', sortable: false },
    { key: 'updated_at' }
]

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
    const params = { ...(await listParams(searchParams)), historical: (await searchParams).historical === 'true' }
    const { data, ...result } = listResult(await getJobs(params), 'jobs')
    const rows = (data as GetJobProps[]).map((job) => {
        const status =
            new Date(job.time_expire) < new Date() ? (
                <Status status='closed' />
            ) : (
                <EventStatus event={{ ...job, canceled: false, is_full: false }} />
            )
        return {
            id: job.id,
            name: job.title_no,
            title_no: (
                <RowTitle title={job.title_no}>
                    <div className='flex flex-wrap gap-x-3 text-login-200'>
                        {job.organization?.name_no}
                        <span className='md:hidden'>{status}</span>
                    </div>
                </RowTitle>
            ),
            status,
            time_publish: <span className='whitespace-nowrap'>{shortDate(job.time_publish)}</span>,
            time_expire: <span className='whitespace-nowrap'>{shortDate(job.time_expire)}</span>,
            updated_at: job.updated_at
        }
    })

    return (
        <ListPage
            title='Jobs'
            aside={<HistoricalSwitch name='historical' label='Past jobs' />}
            createText='New job'
            createPath='jobs/create'
        >
            <ManagedTable
                {...result}
                data={rows}
                columns={columns}
                rawKeys={['title_no', 'status', 'time_publish', 'time_expire']}
                deleteAction={deleteJob}
                redirectPath='/jobs/update'
                pageSize={params.limit}
            />
        </ListPage>
    )
}
