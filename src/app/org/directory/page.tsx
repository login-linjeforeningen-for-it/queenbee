import { getMemberDirectory, type Member } from '@utils/api/authentik/members'
import ListPage from '@components/table/listPage'
import HistoricalSwitch from '@components/inputs/historical'
import MemberTable from '@components/directory/memberTable'

export const metadata = {
    title: 'Member directory · QueenBee'
}

const pageSize = 14

const sortKeys: Record<string, (member: Member) => string> = {
    name: (member) => member.name,
    email: (member) => member.email || member.username,
    last_login: (member) => member.lastLogin ?? ''
}

export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
    const filters = await searchParams
    const search = (filters.q ?? '').toLowerCase()
    const page = Math.max(1, Number(filters.page) || 1)
    const sortKey = sortKeys[filters.column ?? ''] ?? sortKeys.name

    const members = (await getMemberDirectory())
        .filter((member) => filters.service === 'true' || !member.isService)
        .filter((member) => filters.aktiv !== 'true' || member.inAktiv)
        .filter(
            (member) =>
                !search ||
                [member.name, member.username, member.email, ...member.groups].some((value) => value.toLowerCase().includes(search))
        )
        .sort((a, b) => sortKey(a).localeCompare(sortKey(b)) * (filters.order === 'desc' ? -1 : 1))

    return (
        <ListPage
            title='Member directory'
            aside={
                <>
                    <HistoricalSwitch name='aktiv' label='Aktiv only' />
                    <HistoricalSwitch name='service' label='Service accounts' />
                </>
            }
        >
            <MemberTable members={members.slice((page - 1) * pageSize, page * pageSize)} totalRows={members.length} pageSize={pageSize} />
        </ListPage>
    )
}
