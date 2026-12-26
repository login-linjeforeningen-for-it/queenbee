'use client'

import Announce from '@components/form/announce'
import Example from '@components/form/example'
import Section from '@components/form/section'
import useFields from '@components/form/useFields'
import useImages from '@components/form/useImages'
import Upload from '@components/image/upload'
import apiRequestClient from '@utils/api/client/request'
import { toLocalTimeString } from '@utils/timeZone'
import { useEffect, useState } from 'react'
import { Input, Select, Switch, Textarea, toast } from 'uibee/components'

type SignupForm = {
    published_at: string
    expires_at: string
    limit: number | null
}

function getSignupSlug(link?: string | null) {
    return link?.match(/^(?:https?:\/\/)?forms\.login\.no\/f\/([a-z0-9-_]+)\/?(?:[?#].*)?$/)?.[1]
}

const dateTime = (date?: string, time?: string) => (date ? `${date}T${time || '00:00'}:00` : null)

type EventFieldsProps = {
    defaultValues?: GetEventProps
    defaultImages: Option[]
    categories: (Option & { color: string })[]
    audiences: Option[]
    organizations: Option[]
    timeTypes: Option[]
    rules: Option[]
    locations: (Option & { name_no: string; name_en: string })[]
    channels: Channel[]
    roles: Role[]
    type: 'create' | 'update'
}

export default function EventFields({
    defaultValues,
    defaultImages,
    categories,
    organizations,
    audiences,
    timeTypes,
    rules,
    locations,
    channels,
    roles,
    type
}: EventFieldsProps) {
    const { values, set, input, select } = useFields({
        name_no: defaultValues?.name_no ?? '',
        name_en: defaultValues?.name_en ?? '',
        informational_no: defaultValues?.informational_no ?? '',
        informational_en: defaultValues?.informational_en ?? '',
        description_no: defaultValues?.description_no ?? '',
        description_en: defaultValues?.description_en ?? '',
        category: defaultValues?.category?.id,
        organization: defaultValues?.organization?.id,
        rule: defaultValues?.rule?.id,
        location: defaultValues?.location?.id,
        audience_id: defaultValues?.audience?.id,
        time_type: defaultValues?.time_type ?? 'default',
        start_date: defaultValues?.time_start.split('T')[0],
        end_date: defaultValues?.time_end.split('T')[0],
        start_time: toLocalTimeString(defaultValues?.time_start),
        end_time: toLocalTimeString(defaultValues?.time_end),
        publish_date: defaultValues?.time_publish.split('T')[0],
        publish_time: toLocalTimeString(defaultValues?.time_publish),
        capacity: defaultValues?.capacity,
        release_date: defaultValues?.time_signup_release?.split('T')[0],
        release_time: toLocalTimeString(defaultValues?.time_signup_release ?? undefined),
        deadline_date: defaultValues?.time_signup_deadline?.split('T')[0],
        deadline_time: toLocalTimeString(defaultValues?.time_signup_deadline ?? undefined),
        image_banner: defaultValues?.image_banner,
        image_small: defaultValues?.image_small,
        highlight: defaultValues?.highlight,
        visible: defaultValues ? Boolean(defaultValues.visible) : true,
        canceled: defaultValues?.canceled,
        is_full: defaultValues?.is_full,
        link_signup: defaultValues?.link_signup,
        link_facebook: defaultValues?.link_facebook,
        link_discord: defaultValues?.link_discord,
        link_stream: defaultValues?.link_stream,
        repeat_type: '',
        repeat_until: ''
    })
    const { images, upload } = useImages('events', defaultImages, (name) =>
        set(({ image_banner, image_small }) => ({ image_banner: image_banner || name, image_small: image_small || name }))
    )

    const signupSlug = getSignupSlug(values.link_signup)
    const [fetchedSlug, setFetchedSlug] = useState(signupSlug)

    const hasSignupTime = Boolean(values.release_date || values.release_time || values.deadline_date || values.deadline_time)
    const hasSignup = hasSignupTime || Boolean(values.link_signup?.trim())

    useEffect(() => {
        if (!signupSlug || signupSlug === fetchedSlug) return

        let cancelled = false
        const timeout = setTimeout(async () => {
            try {
                const form = await apiRequestClient<SignupForm>({ method: 'GET', path: `api/forms/${signupSlug}` })
                if (cancelled) return
                const [release_date, releaseClock] = form.published_at.split('T')
                const [deadline_date, deadlineClock] = form.expires_at.split('T')
                set({
                    release_date,
                    release_time: releaseClock.slice(0, 5),
                    deadline_date,
                    deadline_time: deadlineClock.slice(0, 5),
                    capacity: form.limit
                })
                toast.success('Filled in signup times and capacity from forms.login.no')
            } catch {
                if (!cancelled) toast.error('Could not get the signup times from forms.login.no. Fill them in yourself.')
            } finally {
                if (!cancelled) setFetchedSlug(signupSlug)
            }
        }, 500)

        return () => {
            cancelled = true
            clearTimeout(timeout)
        }
    }, [signupSlug, fetchedSlug])

    const location = locations.find(({ value }) => value === values.location)
    const allDay = values.time_type === 'whole_day' || values.time_type === 'tbd'
    const noEnd = values.time_type === 'no_end'
    const startTime = allDay ? '00:00' : values.start_time
    const endTime = allDay ? '23:59' : noEnd ? '23:00' : values.end_time
    const previewEvent = {
        id: defaultValues?.id,
        name_no: values.name_no || values.name_en || 'Event name',
        name_en: values.name_en,
        description_no: values.description_no,
        description_en: values.description_en,
        informational_no: values.informational_no,
        time_type: values.time_type,
        time_start: dateTime(values.start_date, startTime) ?? new Date().toISOString().slice(0, 19),
        time_end: dateTime(values.end_date || values.start_date, endTime) ?? new Date().toISOString().slice(0, 19),
        time_signup_release: dateTime(values.release_date, values.release_time),
        time_signup_deadline: dateTime(values.deadline_date, values.deadline_time),
        link_signup: values.link_signup,
        link_discord: values.link_discord,
        link_stream: values.link_stream,
        image_banner: values.image_banner,
        capacity: values.capacity,
        category: { color: categories.find(({ value }) => value === values.category)?.color },
        location: location ? { name_no: location.name_no, name_en: location.name_en } : null,
        organization: { name_no: organizations.find(({ value }) => value === values.organization)?.label }
    }

    return (
        <div className='flex flex-col gap-4'>
            {defaultValues?.digital && <input type='hidden' name='digital' value='true' />}
            {defaultValues?.parent_id && <input type='hidden' name='parent' value={defaultValues.parent_id} />}
            {!defaultValues && <Example onClick={() => set(sampleEvent)} />}
            <Section id='text' title='Text'>
                <Input {...input('name_no')} label='Name (Norwegian)' required />
                <Input {...input('name_en')} label='Name (English)' required />
                <Textarea {...input('description_no')} label='Description (Norwegian)' type='markdown' rows={6} required />
                <Textarea {...input('description_en')} label='Description (English)' type='markdown' rows={6} required />
                <Input {...input('informational_no')} label='Extra info (Norwegian)' />
                <Input {...input('informational_en')} label='Extra info (English)' />
            </Section>
            <Section id='details' title='Details'>
                <Select {...select('category')} label='Category' options={categories} required />
                <Select {...select('location')} label='Location' options={locations} />
                <Select {...select('organization')} label='Organization' options={organizations} />
                <Select {...select('audience_id')} label='Audience' options={audiences} />
                <Select {...select('rule')} label='Rule' options={rules} />
            </Section>
            <Section id='time' title='Time'>
                <Select {...select('time_type')} label='Time type' options={timeTypes} required className='md:col-span-2' />
                <div className='grid grid-cols-2 gap-x-4'>
                    <Input {...input('start_date')} type='date' label='Start date' required />
                    <Input
                        {...input('start_time')}
                        value={startTime ?? ''}
                        type='time'
                        label='Start time'
                        disabled={allDay}
                        required={!allDay}
                    />
                </div>
                <div className='grid grid-cols-2 gap-x-4'>
                    <Input {...input('end_date')} type='date' label='End date' required />
                    <Input
                        {...input('end_time')}
                        value={endTime ?? ''}
                        type='time'
                        label='End time'
                        disabled={allDay || noEnd}
                        required={!(allDay || noEnd)}
                    />
                </div>
            </Section>
            <Section id='publish' title='Publishing' description='Students see the event from this time.'>
                <div className='grid grid-cols-2 gap-x-4'>
                    <Input {...input('publish_date')} type='date' label='Publish date' required />
                    <Input {...input('publish_time')} type='time' label='Publish time' required />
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
                {type === 'update' && (
                    <Switch
                        name='canceled'
                        label='Cancelled'
                        checked={values.canceled ?? false}
                        onChange={(e) => set({ canceled: e.target.checked })}
                    />
                )}
                {type === 'create' && (
                    <Select
                        {...select('repeat_type')}
                        label='Repeat'
                        placeholder='Does not repeat'
                        options={[
                            { label: 'Every week', value: 'weekly' },
                            { label: 'Every other week', value: 'biweekly' }
                        ]}
                    />
                )}
                {values.repeat_type && <Input {...input('repeat_until')} type='date' label='Repeat until' required />}
            </Section>
            <Section id='signup' title='Signup' description='Leave this empty if students do not need to sign up.'>
                <Input {...input('link_signup')} label='Signup link' required={hasSignupTime} onBlur={() => setFetchedSlug(undefined)} />
                <Input {...input('capacity')} type='number' label='Capacity' />
                <div className='grid grid-cols-2 gap-x-4'>
                    <Input {...input('release_date')} type='date' label='Opens date' required={hasSignup} />
                    <Input {...input('release_time')} type='time' label='Opens time' required={hasSignup} />
                </div>
                <div className='grid grid-cols-2 gap-x-4'>
                    <Input {...input('deadline_date')} type='date' label='Closes date' required={hasSignup} />
                    <Input {...input('deadline_time')} type='time' label='Closes time' required={hasSignup} />
                </div>
                {type === 'update' && (
                    <Switch
                        name='is_full'
                        label='Full'
                        checked={values.is_full ?? false}
                        onChange={(e) => set({ is_full: e.target.checked })}
                    />
                )}
            </Section>
            <Section id='images' title='Images'>
                <Upload handleFile={upload} showTag />
                <Select {...select('image_banner')} label='Banner image' options={images} />
                <Select {...select('image_small')} label='Small image' options={images} />
            </Section>
            <Section id='links' title='Links'>
                <Input {...input('link_facebook')} label='Facebook link' />
                <Input {...input('link_discord')} label='Discord link' />
                <Input {...input('link_stream')} label='Stream link' />
            </Section>
            <Announce
                channels={channels}
                roles={roles}
                source={{
                    event: previewEvent,
                    publishDate: values.publish_date,
                    publishTime: values.publish_time || '00:00'
                }}
                eventId={type === 'update' ? defaultValues?.id : undefined}
            />
        </div>
    )
}

const today = new Date()

const sampleEvent = {
    name_no: '🍽️ Studentlunsj med Login',
    name_en: '🍽️ Student Lunch with Login',
    informational_no: 'Bli kjent med medstudenter og Login over lunsj!',
    informational_en: 'Meet fellow students and get to know Login better over lunch!',
    description_no: `🎉 Velkommen til en sosial studentlunsj hos Login i Gjøvik!
- Gratis mat og drikke  
- Møt andre studenter på studiet  
- Få informasjon om kommende arrangementer og aktiviteter`,
    description_en: `🎉 Welcome to a social student lunch with Login in Gjøvik!  
- Free food and drinks  
- Meet fellow students in the study program  
- Learn about upcoming events and activities`,
    category: 1,
    organization: 1,
    rule: 1,
    location: 1,
    audience_id: 1,
    time_type: 'default' as time_type,
    start_date: new Date(today.getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end_date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    start_time: '09:00',
    end_time: '19:00',
    publish_date: today.toISOString().split('T')[0],
    publish_time: '04:00',
    capacity: 50,
    release_date: today.toISOString().split('T')[0],
    release_time: '12:00',
    deadline_date: today.toISOString().split('T')[0],
    deadline_time: '20:00',
    image_banner: '',
    image_small: '',
    highlight: true,
    link_signup: 'https://login.no/signup/studentlunsj',
    link_facebook: 'https://www.facebook.com/loginlinjeforeningen/events/',
    link_discord: 'https://discord.gg/login',
    link_stream: 'https://login.no/stream'
}
