'use server'

import { getWrapper } from '@utils/apiWrapper'
import listQuery from '@utils/api/listQuery'

export default async function getJobs(params: GetParamsProps = {}): Promise<GetJobsProps | string> {
    return await getWrapper({
        path: `jobs/protected?${listQuery(params)}`,
        service: 'workerbee'
    })
}
