'use server'

import postRule from '@utils/api/workerbee/rules/postRule'
import putRule from '@utils/api/workerbee/rules/putRule'
import { getRequiredString } from '@utils/validate'
import save from '../save'

function ruleProps(formData: FormData) {
    return {
        name_en: getRequiredString(formData, 'name_en'),
        name_no: getRequiredString(formData, 'name_no'),
        description_en: getRequiredString(formData, 'description_en'),
        description_no: getRequiredString(formData, 'description_no')
    } as PostRuleProps
}

export async function createRule(_: unknown, formData: FormData) {
    return save(() => postRule(ruleProps(formData)))
}

export async function updateRule(_: unknown, formData: FormData) {
    return save(() => putRule(Number(formData.get('id')), ruleProps(formData)))
}
