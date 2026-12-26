'use server'

import postAnnouncement from '@utils/api/bot/announcements/postAnnouncement'
import postJob from '@utils/api/workerbee/jobs/postJob'
import putJob from '@utils/api/workerbee/jobs/putJob'
import {
    getOptionalArray,
    getOptionalBoolean,
    getOptionalString,
    getRequiredDateTime,
    getRequiredNumber,
    getRequiredString
} from '@utils/validate'
import { enabledAnnouncementProps } from '../announcementProps'
import save from '../save'

function jobProps(formData: FormData) {
    return {
        application_url: getOptionalString(formData, 'application_url'),
        banner_image: getOptionalString(formData, 'banner_image'),
        description_long_en: getRequiredString(formData, 'description_long_en'),
        description_long_no: getRequiredString(formData, 'description_long_no'),
        description_short_en: getRequiredString(formData, 'description_short_en'),
        description_short_no: getRequiredString(formData, 'description_short_no'),
        highlight: getOptionalBoolean(formData, 'highlight') || false,
        job_type_id: getRequiredNumber(formData, 'job_type_id'),
        organization_id: getRequiredNumber(formData, 'organization'),
        position_title_en: getRequiredString(formData, 'position_title_en'),
        position_title_no: getRequiredString(formData, 'position_title_no'),
        time_expire: getRequiredDateTime(formData, 'expire_date', 'expire_time', '23:59'),
        time_publish: getRequiredDateTime(formData, 'publish_date', 'publish_time', '00:00'),
        title_en: getRequiredString(formData, 'title_en'),
        title_no: getRequiredString(formData, 'title_no'),
        visible: getOptionalBoolean(formData, 'visible') || false,
        cities: getOptionalArray(formData, 'cities'),
        skills: getOptionalArray(formData, 'skills')
    } as PostJobProps
}

export async function createJob(_: unknown, formData: FormData) {
    return save(async () => {
        const job = jobProps(formData)
        const announcement = enabledAnnouncementProps(formData)

        const response = await postJob(job)
        if (typeof response === 'string' || !announcement) return response
        return { ...response, announcementFailed: typeof (await postAnnouncement(announcement)) === 'string' }
    })
}

export async function updateJob(_: unknown, formData: FormData) {
    return save(() => putJob(Number(formData.get('id')), jobProps(formData)))
}
