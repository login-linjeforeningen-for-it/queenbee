import { getOptionalBoolean, getOptionalDateTime, getOptionalNumber, getOptionalString, getRequiredString } from '@utils/validate'

export default function announcementProps(formData: FormData) {
    const title = ['announcement_title_no', 'announcement_title_en']
        .map((key) => getOptionalString(formData, key))
        .filter((t) => t !== null)
    const description = ['announcement_description_no', 'announcement_description_en']
        .map((key) => getOptionalString(formData, key))
        .filter((d) => d !== null)

    const event_id = getOptionalNumber(formData, 'announcement_event_id')
    const eventLinked = formData.get('announcement_event_linked') === 'true' || !!event_id

    if (!eventLinked && !title.length) throw new Error('Title is required')
    if (!eventLinked && !description.length) throw new Error('Description is required')

    return {
        event_id,
        title,
        description,
        channel: getRequiredString(formData, 'announcement_channel'),
        roles: getOptionalString(formData, 'announcement_roles')?.split(' ') ?? [],
        embed: getOptionalBoolean(formData, 'announcement_embed'),
        color: getOptionalString(formData, 'announcement_color'),
        interval: getOptionalString(formData, 'announcement_interval'),
        time: getOptionalDateTime(formData, 'announcement_publish_date', 'announcement_publish_time'),
        active: true
    } as PostAnnouncementProps
}

export function enabledAnnouncementProps(formData: FormData) {
    return formData.get('announcement_enabled') === 'on' ? announcementProps(formData) : null
}
