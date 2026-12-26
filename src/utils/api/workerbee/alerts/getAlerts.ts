'use server'

import { getWrapper } from '@utils/apiWrapper'
import listQuery from '@utils/api/listQuery'

export default async function getAlerts(params: GetParamsProps = {}): Promise<GetAlertsProps | string> {
    return await getWrapper({
        path: `alerts?${listQuery(params)}`,
        service: 'workerbee'
    })
}
