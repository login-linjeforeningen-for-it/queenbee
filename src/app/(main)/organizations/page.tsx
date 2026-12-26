import ListPage, { listParams, listResult, type SearchParams } from '@components/table/listPage'
import ManagedTable from '@components/table/managedTable'
import deleteOrganization from '@utils/api/workerbee/organizations/deleteOrganization'
import getOrganizations from '@utils/api/workerbee/organizations/getOrganizations'

const columns = [{ key: 'name_no', label: 'Name' }, { key: 'updated_at' }]

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
    const params = await listParams(searchParams)
    const result = listResult(await getOrganizations(params), 'organizations')

    return (
        <ListPage title='Organizations' createText='New organization' createPath='organizations/create'>
            <ManagedTable
                {...result}
                columns={columns}
                deleteAction={deleteOrganization}
                redirectPath='/organizations/update'
                pageSize={params.limit}
            />
        </ListPage>
    )
}
