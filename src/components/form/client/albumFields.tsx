'use client'

import Example from '@components/form/example'
import Section from '@components/form/section'
import useFields from '@components/form/useFields'
import { Images } from 'lucide-react'
import { Button, Input, Select, Textarea } from 'uibee/components'

type AlbumFieldsProps = {
    defaultValues?: GetAlbumProps
    type: 'create' | 'update'
    events: Option[]
}

export default function AlbumFields({ defaultValues, type, events }: AlbumFieldsProps) {
    const { set, input, select } = useFields({
        name_no: defaultValues?.name_no,
        name_en: defaultValues?.name_en,
        description_no: defaultValues?.description_no,
        description_en: defaultValues?.description_en,
        year: defaultValues?.year ?? new Date().getFullYear(),
        event_id: defaultValues?.event?.id
    })

    return (
        <Section id='content'>
            {!defaultValues && <Example onClick={() => set(sampleAlbum)} />}
            <Input {...input('name_no')} label='Name (Norwegian)' required />
            <Input {...input('name_en')} label='Name (English)' required />
            <Textarea {...input('description_no')} label='Description (Norwegian)' required />
            <Textarea {...input('description_en')} label='Description (English)' required />
            <Input {...input('year')} type='number' label='Year' required />
            <Select {...select('event_id')} label='Event' options={events} />
            {type === 'update' && (
                <div className='col-span-full pb-4'>
                    <Button
                        variant='secondary'
                        icon={<Images />}
                        text='Manage images'
                        path={`/albums/images/${defaultValues?.id}`}
                        className='h-11'
                    />
                </div>
            )}
        </Section>
    )
}

const sampleAlbum = {
    name_no: 'Tekkom på Future Tech',
    name_en: 'Tekkom at Future Tech',
    description_no: 'Tekkom deltok på Future Tech 2025, hvor vi presenterte våre nyeste prosjekter og teknologier.',
    description_en: 'Tekkom participated in Future Tech 2025, where we showcased our latest projects and technologies.',
    year: 2025,
    event_id: 1
}
