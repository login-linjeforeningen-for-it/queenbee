'use server'

import { getWrapper } from '@utils/apiWrapper'
import listQuery from '@utils/api/listQuery'

export default async function getLocations(params: GetParamsProps = {}): Promise<GetLocationsProps | string> {
    return await getWrapper({
        path: `locations?${listQuery(params)}`,
        service: 'workerbee'
    })
}
