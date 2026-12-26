'use server'

import { deleteWrapper } from '@utils/apiWrapper'

export default async function deleteOrganization(id: string) {
    return await deleteWrapper({
        path: `organizations/${Number(id)}`,
        service: 'workerbee'
    })
}
