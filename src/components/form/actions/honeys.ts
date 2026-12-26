'use server'

import postHoney from '@utils/api/workerbee/honey/postHoney'
import putHoney from '@utils/api/workerbee/honey/putHoney'
import { getRequiredJSON, getRequiredString } from '@utils/validate'
import save from '../save'

function honeyProps(formData: FormData) {
    return {
        service: getRequiredString(formData, 'service'),
        page: getRequiredString(formData, 'page'),
        language: getRequiredString(formData, 'language'),
        text: JSON.stringify(getRequiredJSON(formData, 'text'))
    } as PostHoneyProps
}

export async function createHoney(_: unknown, formData: FormData) {
    return save(() => postHoney(honeyProps(formData)))
}

export async function updateHoney(_: unknown, formData: FormData) {
    return save(() => putHoney(Number(formData.get('id')), honeyProps(formData)))
}
