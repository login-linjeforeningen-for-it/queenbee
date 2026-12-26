'use client'

import Announce from '@components/form/announce'
import Example from '@components/form/example'
import Section from '@components/form/section'
import useFields from '@components/form/useFields'
import useImages from '@components/form/useImages'
import Upload from '@components/image/upload'
import { toLocalTimeString } from '@utils/timeZone'
import { Input, Select, Switch, TagInput, Textarea } from 'uibee/components'

type NamedOption = { label: string; value: number; name_no: string }

type JobFieldsProps = {
    type: 'create' | 'update'
    defaultValues?: GetJobProps
    organizations: NamedOption[]
    jobTypes: NamedOption[]
    defaultImages: Option[]
    channels: Channel[]
    roles: Role[]
}

export default function JobFields({ type, defaultValues, organizations, jobTypes, defaultImages, channels, roles }: JobFieldsProps) {
    const { values, set, input, select } = useFields({
        title_no: defaultValues?.title_no,
        title_en: defaultValues?.title_en,
        position_title_no: defaultValues?.position_title_no,
        position_title_en: defaultValues?.position_title_en,
        description_short_no: defaultValues?.description_short_no,
        description_short_en: defaultValues?.description_short_en,
        description_long_no: defaultValues?.description_long_no,
        description_long_en: defaultValues?.description_long_en,
        organization: defaultValues?.organization.id,
        banner_image: defaultValues?.banner_image,
        cities: defaultValues?.cities,
        job_type_id: defaultValues?.job_type.id,
        skills: defaultValues?.skills,
        publish_date: defaultValues?.time_publish.split('T')[0],
        publish_time: toLocalTimeString(defaultValues?.time_publish),
        highlight: defaultValues?.highlight,
        visible: defaultValues ? Boolean(defaultValues.visible) : true,
        expire_date: defaultValues?.time_expire.split('T')[0],
        expire_time: toLocalTimeString(defaultValues?.time_expire),
        application_url: defaultValues?.application_url
    })
    const { images, upload } = useImages('jobs', defaultImages, (name) =>
        set(({ banner_image }) => ({ banner_image: banner_image || name }))
    )

    const organization = organizations.find(({ value }) => value === values.organization)
    const jobType = jobTypes.find(({ value }) => value === values.job_type_id)
    const cities = values.cities?.join(', ')
    const deadline = values.expire_date && `${values.expire_date.split('-').reverse().join('.')} ${values.expire_time ?? ''}`

    function announcementText(text = '', details: Record<string, string | null | undefined>) {
        const lines = Object.entries(details).map(([label, value]) => `**${label}:** ${value ?? ''}\n`)
        return `${text}\n\n${lines.join('')}`
    }

    return (
        <div className='flex flex-col gap-4'>
            {!defaultValues && <Example onClick={() => set(sampleJob)} />}
            <Section id='text' title='Text'>
                <Input {...input('title_no')} label='Title (Norwegian)' required />
                <Input {...input('title_en')} label='Title (English)' required />
                <Input {...input('position_title_no')} label='Position (Norwegian)' required />
                <Input {...input('position_title_en')} label='Position (English)' required />
                <Input {...input('description_short_no')} label='Short description (Norwegian)' required />
                <Input {...input('description_short_en')} label='Short description (English)' required />
                <Textarea {...input('description_long_no')} label='Description (Norwegian)' type='markdown' rows={6} required />
                <Textarea {...input('description_long_en')} label='Description (English)' type='markdown' rows={6} required />
            </Section>
            <Section id='details' title='Details' description='Is the company not in the list? Add it under Organizations first.'>
                <Select {...select('organization')} label='Organization' options={organizations} required />
                <Select {...select('job_type_id')} label='Job type' options={jobTypes} required />
                <TagInput name='cities' label='Cities' value={values.cities ?? []} onChange={(cities) => set({ cities })} />
                <TagInput name='skills' label='Skills' value={values.skills ?? []} onChange={(skills) => set({ skills })} />
                <Input {...input('application_url')} label='Application link' required />
            </Section>
            <Section id='publish' title='Publishing' description='Students see the ad between these times.'>
                <div className='grid grid-cols-2 gap-x-4'>
                    <Input {...input('publish_date')} type='date' label='Publish date' required />
                    <Input {...input('publish_time')} type='time' label='Publish time' required />
                </div>
                <div className='grid grid-cols-2 gap-x-4'>
                    <Input {...input('expire_date')} type='date' label='Closes date' required />
                    <Input {...input('expire_time')} type='time' label='Closes time' required />
                </div>
                <Switch
                    name='visible'
                    label='Show on login.no'
                    checked={values.visible ?? false}
                    onChange={(e) => set({ visible: e.target.checked })}
                />
                <Switch
                    name='highlight'
                    label='Highlight'
                    checked={values.highlight ?? false}
                    onChange={(e) => set({ highlight: e.target.checked })}
                />
            </Section>
            <Section id='image' title='Image'>
                <Upload handleFile={upload} />
                <Select {...select('banner_image')} label='Banner image' options={images} />
            </Section>
            {type === 'create' && (
                <Announce
                    channels={channels}
                    roles={roles}
                    source={{
                        title: [values.title_no ?? '', values.title_en ?? ''],
                        description: [
                            announcementText(values.description_long_no, {
                                Organisasjon: organization?.name_no,
                                Søknadstype: jobType?.name_no,
                                Byer: cities,
                                Søknadsfrist: deadline,
                                Søknad: values.application_url
                            }),
                            announcementText(values.description_long_en, {
                                Organization: organization?.label,
                                'Application Type': jobType?.label,
                                Cities: cities,
                                'Application Deadline': deadline,
                                Apply: values.application_url
                            })
                        ],
                        publishDate: values.publish_date,
                        publishTime: values.publish_time
                    }}
                />
            )}
        </div>
    )
}

const nextMonth = new Date()
nextMonth.setMonth(nextMonth.getMonth() + 1)

const sampleJob = {
    title_no: 'UI Designer',
    title_en: 'UI Designer',
    position_title_no: 'UI-designer hos Login',
    position_title_en: 'UI Designer at Login',
    description_short_no: 'Design og forbedre brukeropplevelsen for Login sitt digitale innhold.',
    description_short_en: 'Design and improve the user experience for Login’s digital content.',
    description_long_no: `🎨 Som UI-designer hos Login vil du:
- Lage intuitive og attraktive grensesnitt for nettside og app
- Samarbeide tett med markedsføring og arrangementsteam
- Bidra med kreativ input på prosjekter og kampanjer`,
    description_long_en: `🎨 As a UI Designer at Login you will:
- Create intuitive and attractive interfaces for the website and app
- Work closely with marketing and event teams
- Provide creative input on projects and campaigns`,
    organization: 1,
    banner_image: 'adbanner.png',
    cities: ['Gjøvik'],
    job_type_id: 1,
    skills: ['Figma', 'Adobe XD', 'Creativity', 'Attention to detail'],
    publish_date: new Date().toISOString().split('T')[0],
    publish_time: '09:00',
    highlight: true,
    expire_date: nextMonth.toISOString().split('T')[0],
    expire_time: '23:59',
    application_url: 'https://login.no/jobs'
}
