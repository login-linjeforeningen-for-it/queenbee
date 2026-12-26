'use client'

import Example from '@components/form/example'
import Section from '@components/form/section'
import useFields from '@components/form/useFields'
import { Input, Select } from 'uibee/components'

const locationTypes = [
    { label: 'Mazemap', value: 'mazemap' },
    { label: 'Coordinates', value: 'coords' },
    { label: 'Address', value: 'address' },
    { label: 'Digital', value: 'digital' }
]

export default function LocationFields({ defaultValues }: { defaultValues?: GetLocationProps }) {
    const { values, set, input, select } = useFields({
        name_no: defaultValues?.name_no,
        name_en: defaultValues?.name_en,
        url: defaultValues?.url,
        type: defaultValues?.type,
        mazemap_campus_id: defaultValues?.mazemap_campus_id ?? 0,
        mazemap_poi_id: defaultValues?.mazemap_poi_id ?? 0,
        coordinate_lat: defaultValues?.coordinate_lat ?? 0,
        coordinate_long: defaultValues?.coordinate_lon ?? 0,
        address_street: defaultValues?.address_street,
        address_postcode: defaultValues?.address_postcode ?? 0,
        city_name: defaultValues?.city_name
    })

    function readMazemapLink(link: string) {
        if (!link.startsWith('https://use.mazemap.com')) return
        const params = new URLSearchParams(new URL(link).hash.slice(1))
        const campus = params.get('campusid')
        const poi = params.get('sharepoi')
        set({ ...(campus && { mazemap_campus_id: Number(campus) }), ...(poi && { mazemap_poi_id: Number(poi) }) })
    }

    return (
        <Section id='content'>
            {!defaultValues && <Example onClick={() => set(sampleEventLocation)} />}
            <Input {...input('name_no')} label='Name (Norwegian)' required />
            <Input {...input('name_en')} label='Name (English)' required />
            <Select {...select('type')} label='Type' options={locationTypes} required />
            <Input {...input('url')} label='Link' />
            {values.type === 'mazemap' && (
                <>
                    <Input
                        name='mazemap_link'
                        label='Mazemap link'
                        description='Paste a link from use.mazemap.com to fill in the two IDs.'
                        onChange={(e) => readMazemapLink(e.target.value)}
                        className='md:col-span-2'
                    />
                    <Input {...input('mazemap_campus_id')} type='number' label='Campus ID' required />
                    <Input {...input('mazemap_poi_id')} type='number' label='POI ID' required />
                </>
            )}
            {values.type === 'coords' && (
                <>
                    <Input {...input('coordinate_lat')} type='number' step='any' label='Latitude' required />
                    <Input {...input('coordinate_long')} type='number' step='any' label='Longitude' required />
                </>
            )}
            {values.type === 'address' && (
                <>
                    <Input {...input('address_street')} label='Street' required />
                    <Input {...input('address_postcode')} type='number' label='Postcode' required />
                    <Input {...input('city_name')} label='City' required />
                </>
            )}
        </Section>
    )
}

const sampleEventLocation = {
    name_no: '🍊 Login Loungen',
    name_en: '🍊 Login Lounge',
    url: 'https://login.no/',
    type: 'coords',
    mazemap_campus_id: 55,
    mazemap_poi_id: 229153,
    coordinate_lat: 60.787,
    coordinate_long: 10.6815,
    address_street: 'Teknologivegen 22',
    address_postcode: 2815,
    city_name: 'Gjøvik'
}
