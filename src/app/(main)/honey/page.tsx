import ListPage, { listParams, listResult, type SearchParams } from '@components/table/listPage'
import ManagedTable from '@components/table/managedTable'
import TypeTabs from '@components/table/typeTabs'
import deleteHoney from '@utils/api/workerbee/honey/deleteHoney'
import getHoneyList from '@utils/api/workerbee/honey/getList'
import getHoneyServices from '@utils/api/workerbee/honey/getServices'

const columns = [{ key: 'page' }, { key: 'language' }]
const languages: Record<string, string> = { en: 'English', no: 'Norwegian' }

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
    const { type = 'beehive' } = await searchParams
    const params = await listParams(searchParams)
    const [honey, services] = await Promise.all([
        getHoneyList(type, { ...params, offset: params.offset * params.limit }),
        getHoneyServices()
    ])
    const { data, ...result } = listResult(honey, 'honeys')
    const rows = (data as GetHoneyProps[]).map((row) => ({ ...row, language: languages[row.language] ?? row.language }))

    return (
        <ListPage
            title='Honey'
            toolbar={<TypeTabs types={Array.isArray(services) ? services : []} activeType={type} />}
            createText='New honey'
            createPath='honey/create'
        >
            <ManagedTable
                {...result}
                data={rows}
                columns={columns}
                deleteAction={deleteHoney}
                redirectPath='/honey/update'
                pageSize={params.limit}
            />
        </ListPage>
    )
}
