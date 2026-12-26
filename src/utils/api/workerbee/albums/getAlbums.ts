'use server'

import { getWrapper } from '@utils/apiWrapper'
import listQuery from '@utils/api/listQuery'

export default async function getAlbums(params: GetParamsProps = {}): Promise<GetAlbumsProps | string> {
    return await getWrapper({
        path: `albums?${listQuery(params)}`,
        service: 'workerbee'
    })
}
