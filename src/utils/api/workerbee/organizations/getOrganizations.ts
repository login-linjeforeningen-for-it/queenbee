'use server'

import { getWrapper } from '@utils/apiWrapper'
import listQuery from '@utils/api/listQuery'

export default async function getOrganizations(params: GetParamsProps = {}): Promise<GetOrganizationsProps | string> {
    return await getWrapper({
        path: `organizations?${listQuery(params)}`,
        service: 'workerbee'
    })
}
