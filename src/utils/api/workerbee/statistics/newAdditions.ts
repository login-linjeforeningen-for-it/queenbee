'use server'

import { getWrapper } from '@utils/apiWrapper'

export default async function getStatisticsNewAdditions(limit: number): Promise<GetStatisticsNewAdditionsProps | string> {
    return await getWrapper({
        path: `stats/new-additions?limit=${limit}`,
        service: 'workerbee'
    })
}
