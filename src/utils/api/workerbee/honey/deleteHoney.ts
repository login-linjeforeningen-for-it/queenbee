'use server'

import { deleteWrapper } from '@utils/apiWrapper'

export default async function deleteHoney(id: string) {
    return await deleteWrapper({
        path: `honeys/${Number(id)}`,
        service: 'workerbee'
    })
}
