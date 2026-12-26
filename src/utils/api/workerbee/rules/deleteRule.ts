'use server'

import { deleteWrapper } from '@utils/apiWrapper'

export default async function deleteRule(id: string) {
    return await deleteWrapper({
        path: `rules/${Number(id)}`,
        service: 'workerbee'
    })
}
