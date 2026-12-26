'use server'

import postAnnouncement from '@utils/api/bot/announcements/postAnnouncement'
import putAnnouncement from '@utils/api/bot/announcements/putAnnouncement'
import { getRequiredNumber } from '@utils/validate'
import announcementProps from '../announcementProps'
import save from '../save'

export async function createAnnouncement(_: unknown, formData: FormData) {
    return save(() => postAnnouncement(announcementProps(formData)))
}

export async function updateAnnouncement(_: unknown, formData: FormData) {
    return save(() => putAnnouncement({ ...announcementProps(formData), id: getRequiredNumber(formData, 'id') }))
}
