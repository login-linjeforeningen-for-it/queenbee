'use server'

import postAnnouncement from '@utils/api/bot/announcements/postAnnouncement'
import postEvent from '@utils/api/workerbee/events/postEvent'
import putEvent from '@utils/api/workerbee/events/putEvent'
import {
    getOptionalBoolean,
    getOptionalDateTime,
    getOptionalNumber,
    getOptionalString,
    getRequiredDate,
    getRequiredDateTime,
    getRequiredNumber,
    getRequiredString
} from '@utils/validate'
import { enabledAnnouncementProps } from '../announcementProps'
import save from '../save'

function eventProps(formData: FormData) {
    return {
        canceled: getOptionalBoolean(formData, 'canceled') || false,
        capacity: getOptionalNumber(formData, 'capacity'),
        category_id: getRequiredNumber(formData, 'category'),
        description_en: getRequiredString(formData, 'description_en'),
        description_no: getRequiredString(formData, 'description_no'),
        digital: getOptionalBoolean(formData, 'digital') || false,
        is_full: getOptionalBoolean(formData, 'is_full') || false,
        highlight: getOptionalBoolean(formData, 'highlight') || false,
        image_banner: getOptionalString(formData, 'image_banner'),
        image_small: getOptionalString(formData, 'image_small'),
        informational_en: getOptionalString(formData, 'informational_en'),
        informational_no: getOptionalString(formData, 'informational_no'),
        link_discord: getOptionalString(formData, 'link_discord'),
        link_facebook: getOptionalString(formData, 'link_facebook'),
        link_signup: getOptionalString(formData, 'link_signup'),
        link_stream: getOptionalString(formData, 'link_stream'),
        location_id: getOptionalNumber(formData, 'location'),
        name_en: getRequiredString(formData, 'name_en'),
        name_no: getRequiredString(formData, 'name_no'),
        parent_id: getOptionalNumber(formData, 'parent'),
        rule_id: getOptionalNumber(formData, 'rule'),
        audience_id: getOptionalNumber(formData, 'audience_id'),
        organization_id: getOptionalNumber(formData, 'organization'),
        time_end: getRequiredDateTime(formData, 'end_date', 'end_time', '23:59'),
        time_publish: getRequiredDateTime(formData, 'publish_date', 'publish_time', '00:00'),
        time_signup_deadline: getOptionalDateTime(formData, 'deadline_date', 'deadline_time', '23:59'),
        time_signup_release: getOptionalDateTime(formData, 'release_date', 'release_time', '00:00'),
        time_start: getRequiredDateTime(formData, 'start_date', 'start_time', '00:00'),
        time_type: getRequiredString(formData, 'time_type') as time_type,
        visible: getOptionalBoolean(formData, 'visible') || false
    } as PostEventProps
}

export async function createEvent(_: unknown, formData: FormData) {
    return save(async () => {
        const event = eventProps(formData)
        const repeat_type = getOptionalString(formData, 'repeat_type') || undefined
        const repeat_until = repeat_type ? getRequiredDate(formData, 'repeat_until') : undefined
        const announcement = enabledAnnouncementProps(formData)

        const response = await postEvent(event, repeat_type, repeat_until)
        if (typeof response === 'string' || !announcement) return response

        const { id, created_ids } = response as { id?: number; created_ids?: number[] }
        const eventIds = created_ids?.length ? created_ids : id ? [id] : []
        const daysBetween = repeat_type === 'biweekly' ? 14 : 7
        let announcementFailed = false
        for (const [i, event_id] of eventIds.entries()) {
            const time = addDays(announcement.time ?? event.time_publish, i * daysBetween)
            const sent = await postAnnouncement({ ...announcement, event_id, time })
            if (typeof sent === 'string') announcementFailed = true
        }
        return { ...response, announcementFailed }
    })
}

export async function updateEvent(_: unknown, formData: FormData) {
    return save(async () => {
        const event = eventProps(formData)
        const announcement = enabledAnnouncementProps(formData)
        const id = Number(formData.get('id'))

        const response = await putEvent(id, event)
        if (typeof response === 'string' || !announcement) return response

        const sent = await postAnnouncement({ ...announcement, event_id: id, time: announcement.time ?? event.time_publish })
        return { ...response, announcementFailed: typeof sent === 'string' }
    })
}

function addDays(dateTime: string, days: number) {
    const [date, time] = dateTime.split('T')
    const [y, m, d] = date.split('-').map(Number)
    return `${new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10)}T${time}`
}
