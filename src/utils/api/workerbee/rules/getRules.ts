'use server'

import { getWrapper } from '@utils/apiWrapper'
import listQuery from '@utils/api/listQuery'

export default async function getRules(params: GetParamsProps = {}): Promise<GetRulesProps | string> {
    return await getWrapper({
        path: `rules?${listQuery(params)}`,
        service: 'workerbee'
    })
}
