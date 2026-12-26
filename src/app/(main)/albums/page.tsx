import ListPage, { listParams, listResult, type SearchParams } from '@components/table/listPage'
import ManagedTable from '@components/table/managedTable'
import RowTitle from '@components/table/rowTitle'
import deleteAlbum from '@utils/api/workerbee/albums/deleteAlbum'
import getAlbums from '@utils/api/workerbee/albums/getAlbums'

const columns = [{ key: 'name_no', label: 'Name' }, { key: 'year' }, { key: 'created_at' }]

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
    const params = await listParams(searchParams)
    const { data, ...result } = listResult(await getAlbums(params), 'albums')
    const rows = (data as GetAlbumProps[]).map(({ id, name_no, year, created_at }) => ({
        id,
        name: name_no,
        name_no: (
            <RowTitle title={name_no}>
                <div className='text-login-200 md:hidden'>{year}</div>
            </RowTitle>
        ),
        year,
        created_at
    }))

    return (
        <ListPage title='Albums' createText='New album' createPath='albums/create'>
            <ManagedTable
                {...result}
                data={rows}
                columns={columns}
                rawKeys={['name_no']}
                deleteAction={deleteAlbum}
                redirectPath='/albums/update'
                pageSize={params.limit}
            />
        </ListPage>
    )
}
