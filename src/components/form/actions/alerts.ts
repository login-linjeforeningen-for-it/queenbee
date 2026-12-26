'use server'

import postAlert from '@utils/api/workerbee/alerts/postAlert'
import putAlert from '@utils/api/workerbee/alerts/putAlert'
import { getRequiredString } from '@utils/validate'
import save from '../save'

function alertProps(formData: FormData) {
    return {
        title_en: getRequiredString(formData, 'title_en'),
        title_no: getRequiredString(formData, 'title_no'),
        description_en: getRequiredString(formData, 'description_en'),
        description_no: getRequiredString(formData, 'description_no'),
        service: getRequiredString(formData, 'service'),
        page: getRequiredString(formData, 'page')
    } as PostAlertProps
}

export async function createAlert(_: unknown, formData: FormData) {
    return save(() => postAlert(alertProps(formData)))
}

export async function updateAlert(_: unknown, formData: FormData) {
    return save(() => putAlert(Number(formData.get('id')), alertProps(formData)))
}
