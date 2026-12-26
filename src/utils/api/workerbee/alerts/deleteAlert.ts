'use server'

import { deleteWrapper } from '@utils/apiWrapper'

export default async function deleteAlert(id: string) {
    return await deleteWrapper({
        path: `alerts/${Number(id)}`,
        service: 'workerbee'
    })
}
