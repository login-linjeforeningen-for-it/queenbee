import { Status } from '@components/events/eventStatus'
import { discordOptions } from '@components/form/options'
import { RoleRenderer } from '@components/preview/discordRole'
import ListPage, { listParams, listResult, type SearchParams } from '@components/table/listPage'
import ManagedTable from '@components/table/managedTable'
import RowTitle from '@components/table/rowTitle'
import deleteAnnouncement from '@utils/api/bot/announcements/deleteAnnouncement'
import getAnnouncements from '@utils/api/bot/announcements/getAnnouncements'
import shortDate from '@utils/date/shortDate'

const columns = [
    { key: 'title', sortable: false },
    { key: 'status', sortable: false },
    { key: 'time', label: 'Sends', sortable: false },
    { key: 'channel', sortable: false },
    { key: 'roles', sortable: false }
]

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
    const params = await listParams(searchParams)
    const [announcements, { roles, channels }] = await Promise.all([getAnnouncements(params), discordOptions()])
    const { data, ...result } = listResult(announcements, 'announcements')
    const rows = (data as Announcement[]).map((announcement) => {
        const name = announcement.title?.[0]
        const time = announcement.time ? shortDate(announcement.time) : '-'
        const status = <Status status={!announcement.active ? 'off' : announcement.sent ? 'sent' : 'scheduled'} />
        return {
            id: announcement.id,
            name,
            title: (
                <RowTitle title={name}>
                    <div className='mt-0.5 flex flex-wrap gap-x-3 text-login-200 md:hidden'>
                        {time}
                        {status}
                    </div>
                </RowTitle>
            ),
            status,
            time: <span className='whitespace-nowrap'>{time}</span>,
            channel: channels.find(({ value }) => value === announcement.channel)?.label,
            roles: (
                <div className='flex flex-wrap gap-1'>
                    {announcement.roles?.map((role) => (
                        <RoleRenderer key={role} roleId={role} roles={roles} />
                    ))}
                </div>
            )
        }
    })

    return (
        <ListPage title='Announcements' createText='New announcement' createPath='announcements/create'>
            <ManagedTable
                {...result}
                data={rows}
                columns={columns}
                rawKeys={['title', 'status', 'time', 'roles']}
                deleteAction={deleteAnnouncement}
                redirectPath='/announcements/update'
                pageSize={params.limit}
            />
        </ListPage>
    )
}
