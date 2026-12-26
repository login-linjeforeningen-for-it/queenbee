'use server'

import postAlbum from '@utils/api/workerbee/albums/postAlbum'
import putAlbum from '@utils/api/workerbee/albums/putAlbum'
import { getOptionalNumber, getRequiredString } from '@utils/validate'
import save from '../save'

function albumProps(formData: FormData) {
    return {
        name_en: getRequiredString(formData, 'name_en'),
        name_no: getRequiredString(formData, 'name_no'),
        description_en: getRequiredString(formData, 'description_en'),
        description_no: getRequiredString(formData, 'description_no'),
        year: getOptionalNumber(formData, 'year'),
        event_id: getOptionalNumber(formData, 'event_id')
    } as PostAlbumProps
}

export async function createAlbum(_: unknown, formData: FormData) {
    return save(() => postAlbum(albumProps(formData)))
}

export async function updateAlbum(_: unknown, formData: FormData) {
    return save(() => putAlbum(Number(formData.get('id')), albumProps(formData)))
}
