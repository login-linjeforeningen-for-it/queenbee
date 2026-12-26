'use server'

import postOrganization from '@utils/api/workerbee/organizations/postOrganization'
import putOrganization from '@utils/api/workerbee/organizations/putOrganization'
import { getOptionalString, getRequiredString } from '@utils/validate'
import save from '../save'

function organizationProps(formData: FormData) {
    return {
        description_en: getRequiredString(formData, 'description_en'),
        description_no: getRequiredString(formData, 'description_no'),
        link_facebook: getOptionalString(formData, 'link_facebook'),
        link_homepage: getOptionalString(formData, 'link_homepage'),
        link_instagram: getOptionalString(formData, 'link_instagram'),
        link_linkedin: getOptionalString(formData, 'link_linkedin'),
        logo: getOptionalString(formData, 'logo'),
        name_en: getRequiredString(formData, 'name_en'),
        name_no: getRequiredString(formData, 'name_no')
    } as PostOrganizationProps
}

export async function createOrganization(_: unknown, formData: FormData) {
    return save(() => postOrganization(organizationProps(formData)))
}

export async function updateOrganization(_: unknown, formData: FormData) {
    return save(() => putOrganization(Number(formData.get('id')), organizationProps(formData)))
}
