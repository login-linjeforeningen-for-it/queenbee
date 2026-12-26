'use server'

import { deleteWrapper } from '@utils/apiWrapper'

export default async function deleteAlbum(id: string) {
    return await deleteWrapper({
        path: `albums/${Number(id)}`,
        service: 'workerbee'
    })
}
