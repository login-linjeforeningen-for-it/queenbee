'use server'

import postLocation from '@utils/api/workerbee/locations/postLocation'
import putLocation from '@utils/api/workerbee/locations/putLocation'
import { getOptionalNumber, getOptionalString, getRequiredString } from '@utils/validate'
import save from '../save'

function locationProps(formData: FormData) {
    return {
        address_postcode: getOptionalNumber(formData, 'address_postcode'),
        address_street: getOptionalString(formData, 'address_street'),
        city_name: getOptionalString(formData, 'city_name'),
        coordinate_lat: getOptionalNumber(formData, 'coordinate_lat'),
        coordinate_lon: getOptionalNumber(formData, 'coordinate_long'),
        mazemap_campus_id: getOptionalNumber(formData, 'mazemap_campus_id'),
        mazemap_poi_id: getOptionalNumber(formData, 'mazemap_poi_id'),
        name_en: getRequiredString(formData, 'name_en'),
        name_no: getRequiredString(formData, 'name_no'),
        type: getRequiredString(formData, 'type'),
        url: getOptionalString(formData, 'url')
    } as PostLocationProps
}

export async function createLocation(_: unknown, formData: FormData) {
    return save(() => postLocation(locationProps(formData)))
}

export async function updateLocation(_: unknown, formData: FormData) {
    return save(() => putLocation(Number(formData.get('id')), locationProps(formData)))
}
