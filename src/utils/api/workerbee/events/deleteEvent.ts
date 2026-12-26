'use server'

import { deleteWrapper } from '@utils/apiWrapper'

export default async function deleteEvent(id: string) {
    return await deleteWrapper({
        path: `events/${Number(id)}`,
        service: 'workerbee'
    })
}
