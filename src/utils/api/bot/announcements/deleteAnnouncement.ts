'use server'

import { deleteWrapper } from '@utils/apiWrapper'

export default async function deleteAnnouncement(id: string) {
    return await deleteWrapper({
        path: 'announcements',
        data: { id: Number(id) },
        service: 'bot'
    })
}
