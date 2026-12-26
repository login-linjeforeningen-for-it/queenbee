'use server'

import { getWrapper } from '@utils/apiWrapper'
import listQuery from '@utils/api/listQuery'

export default async function getHoneyList(service: string, params: GetParamsProps): Promise<GetHoneyListProps | string> {
    return await getWrapper({
        path: `text/${service}?${listQuery(params)}`,
        service: 'workerbee'
    })
}
