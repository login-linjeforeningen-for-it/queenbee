import ListPage, { listParams, listResult, type SearchParams } from '@components/table/listPage'
import ManagedTable from '@components/table/managedTable'
import deleteAlert from '@utils/api/workerbee/alerts/deleteAlert'
import getAlerts from '@utils/api/workerbee/alerts/getAlerts'

const columns = [{ key: 'title_no', label: 'Title' }, { key: 'service' }, { key: 'page' }]

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
    const params = await listParams(searchParams)
    const result = listResult(await getAlerts(params), 'alerts')

    return (
        <ListPage title='Site alerts' createText='New alert' createPath='alerts/create'>
            <ManagedTable
                {...result}
                columns={columns}
                deleteAction={deleteAlert}
                redirectPath='/internal/alerts/update'
                pageSize={params.limit}
            />
        </ListPage>
    )
}
