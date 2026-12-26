import ListPage, { listParams, listResult, type SearchParams } from '@components/table/listPage'
import ManagedTable from '@components/table/managedTable'
import RowTitle from '@components/table/rowTitle'
import TypeTabs from '@components/table/typeTabs'
import deleteLocation from '@utils/api/workerbee/locations/deleteLocation'
import getLocations from '@utils/api/workerbee/locations/getLocations'

const types = {
    address: {
        api: 'address',
        columns: [
            { key: 'address_street', label: 'Street' },
            { key: 'address_postcode', label: 'Postcode' },
            { key: 'city_name', label: 'City' }
        ]
    },
    mazemap: {
        api: 'mazemap',
        columns: [
            { key: 'mazemap_campus_id', label: 'Campus ID' },
            { key: 'mazemap_poi_id', label: 'POI ID' }
        ]
    },
    coordinates: {
        api: 'coords',
        columns: [
            { key: 'coordinate_lat', label: 'Latitude' },
            { key: 'coordinate_lon', label: 'Longitude' }
        ]
    },
    digital: { api: 'digital', columns: [{ key: 'url', label: 'Link' }] }
}

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
    const { type = '' } = await searchParams
    const params = await listParams(searchParams)
    const activeType = Object.hasOwn(types, type) ? (type as keyof typeof types) : 'address'
    const { api, columns } = types[activeType]

    const { data, ...result } = listResult(await getLocations({ ...params, type: api }), 'locations')
    const rows = data.map((row) => ({
        ...row,
        name: row.name_no,
        name_no: (
            <RowTitle title={String(row.name_no)}>
                <div className='truncate text-login-200 md:hidden'>
                    {columns
                        .map(({ key }) => row[key])
                        .filter(Boolean)
                        .join(', ')}
                </div>
            </RowTitle>
        )
    }))

    return (
        <ListPage
            title='Locations'
            toolbar={<TypeTabs types={Object.keys(types)} activeType={activeType} />}
            createText='New location'
            createPath='locations/create'
        >
            <ManagedTable
                {...result}
                data={rows}
                columns={[{ key: 'name_no', label: 'Name' }, ...columns, { key: 'updated_at' }]}
                rawKeys={['name_no']}
                deleteAction={deleteLocation}
                redirectPath='/locations/update'
                pageSize={params.limit}
            />
        </ListPage>
    )
}
