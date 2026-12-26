'use server'

import { deleteWrapper } from '@utils/apiWrapper'

export default async function deleteJob(id: string) {
    return await deleteWrapper({
        path: `jobs/${Number(id)}`,
        service: 'workerbee'
    })
}
