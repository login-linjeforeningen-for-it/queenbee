'use server'

import { getWrapper } from '@utils/apiWrapper'
import listQuery from '@utils/api/listQuery'

export default async function getEvents(params: GetParamsProps = {}): Promise<GetEventsProps | string> {
    return await getWrapper({
        path: `events/protected?${listQuery(params)}`,
        service: 'workerbee'
    })
}
