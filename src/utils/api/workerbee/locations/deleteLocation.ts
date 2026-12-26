'use server'

import { deleteWrapper } from '@utils/apiWrapper'

export default async function deleteLocation(id: string) {
    return await deleteWrapper({
        path: `locations/${Number(id)}`,
        service: 'workerbee'
    })
}
