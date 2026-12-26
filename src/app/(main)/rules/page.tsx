import ListPage, { listParams, listResult, type SearchParams } from '@components/table/listPage'
import ManagedTable from '@components/table/managedTable'
import deleteRule from '@utils/api/workerbee/rules/deleteRule'
import getRules from '@utils/api/workerbee/rules/getRules'

const columns = [{ key: 'name_no', label: 'Name' }, { key: 'updated_at' }]

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
    const params = await listParams(searchParams)
    const result = listResult(await getRules(params), 'rules')

    return (
        <ListPage title='Rules' createText='New rule' createPath='rules/create'>
            <ManagedTable {...result} columns={columns} deleteAction={deleteRule} redirectPath='/rules/update' pageSize={params.limit} />
        </ListPage>
    )
}
