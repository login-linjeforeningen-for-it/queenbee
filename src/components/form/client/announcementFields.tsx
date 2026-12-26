'use client'

import Example from '@components/form/example'
import useFields from '@components/form/useFields'
import DiscordPreview from '@components/preview/discord'
import { toLocalTimeString } from '@utils/timeZone'
import { useState } from 'react'
import { Input, Select, Switch, Textarea } from 'uibee/components'

export type AnnouncementSource = {
    event?: Record<string, unknown>
    title?: [string, string]
    description?: [string, string]
    publishDate?: string
    publishTime?: string
}

type AnnouncementFieldsProps = {
    channels: Channel[]
    roles: Role[]
    defaultValues?: GetAnnouncementProps
    source?: AnnouncementSource
    enabled?: boolean
}

const cron = /^[\d*,/-]+(\s+[\d*,/-]+){4}(\s+\*?\/\d+)?$/

export default function AnnouncementFields({ channels, roles, defaultValues, source, enabled = true }: AnnouncementFieldsProps) {
    const { values, set, input, select } = useFields({
        title_no: defaultValues?.title?.[0] ?? '',
        title_en: defaultValues?.title?.[1] ?? '',
        description_no: defaultValues?.description?.[0] ?? '',
        description_en: defaultValues?.description?.[1] ?? '',
        channel: defaultValues?.channel ?? '',
        roles: defaultValues?.roles?.join(' ') ?? '',
        embed: defaultValues?.embed ?? true,
        color: defaultValues?.color || '#fd8738',
        interval: defaultValues?.interval ?? '',
        time: defaultValues?.time
    })
    const [now] = useState(() => new Date().toISOString())

    const linked = Boolean(source?.event || defaultValues?.event_id)
    const title = source?.title ?? [values.title_no, values.title_en]
    const description = source?.description ?? [values.description_no, values.description_en]
    const publish = source?.publishDate && source.publishTime ? `${source.publishDate}T${source.publishTime}` : undefined
    const time = values.time ?? publish ?? now
    const date = time.split('T')[0]
    const clock = toLocalTimeString(time)
    const sameAsPublish = source && !values.time ? ' (same as publish)' : ''

    return (
        <>
            <fieldset
                disabled={!enabled}
                className={`min-w-0 ${enabled ? '' : 'hidden'} ${source ? '' : 'rounded-lg bg-panel p-5 pb-1 md:p-7 md:pb-3'}`}
            >
                {!source && !defaultValues && <Example onClick={() => set(sampleAnnouncement)} />}
                {source || linked ? (
                    <>
                        <input type='hidden' name='announcement_title_no' value={title[0]} />
                        <input type='hidden' name='announcement_title_en' value={title[1]} />
                        <input type='hidden' name='announcement_description_no' value={description[0]} />
                        <input type='hidden' name='announcement_description_en' value={description[1]} />
                    </>
                ) : (
                    <div className='grid gap-x-4 md:grid-cols-2'>
                        <Input {...input('title_no')} name='announcement_title_no' label='Title (Norwegian)' />
                        <Input {...input('title_en')} name='announcement_title_en' label='Title (English)' />
                        <Textarea
                            {...input('description_no')}
                            name='announcement_description_no'
                            label='Description (Norwegian)'
                            type='markdown'
                        />
                        <Textarea
                            {...input('description_en')}
                            name='announcement_description_en'
                            label='Description (English)'
                            type='markdown'
                        />
                    </div>
                )}
                <Select {...select('channel')} name='announcement_channel' label='Discord channel' options={channels} required />
                <Select {...select('roles')} name='announcement_roles' label='Role' options={roles} />
                {linked ? (
                    <input type='hidden' name='announcement_embed' value='on' />
                ) : (
                    <>
                        <Switch
                            name='announcement_embed'
                            label='Card layout (off = plain text)'
                            checked={values.embed}
                            onChange={(e) => set({ embed: e.target.checked })}
                        />
                        <Input {...input('color')} name='announcement_color' type='color' label='Card color' />
                        <Input
                            {...input('interval')}
                            name='announcement_interval'
                            label='Repeat (cron, optional)'
                            description='Leave empty to send once. 0 12 * * 1 means every Monday at 12:00.'
                            error={values.interval && !cron.test(values.interval.trim()) ? 'Write five parts, like 0 12 * * 1' : undefined}
                        />
                    </>
                )}
                {defaultValues?.event_id && <input type='hidden' name='announcement_event_id' value={defaultValues.event_id} />}
                {source && !linked ? (
                    <>
                        <input type='hidden' name='announcement_publish_date' value={date} />
                        <input type='hidden' name='announcement_publish_time' value={clock} />
                    </>
                ) : (
                    <div className='grid gap-x-4 sm:grid-cols-2'>
                        <Input
                            name='announcement_publish_date'
                            label={`Send date${sameAsPublish}`}
                            type='date'
                            value={date}
                            onChange={(e) => set({ time: `${e.target.value}T${clock}` })}
                        />
                        <Input
                            name='announcement_publish_time'
                            label={`Send time${sameAsPublish}`}
                            type='time'
                            value={clock}
                            onChange={(e) => set({ time: `${date}T${e.target.value}` })}
                        />
                    </div>
                )}
            </fieldset>
            <DiscordPreview
                channel={channels.find(({ value }) => value === values.channel)?.label}
                roles={roles}
                selected={values.roles?.split(' ').filter(Boolean) ?? []}
                event={source?.event}
                eventId={defaultValues?.event_id}
                title={title}
                description={description}
                color={values.color}
                embed={values.embed}
            />
        </>
    )
}

const sampleAnnouncement = {
    title_no: '🍹 Mocktailkurs på Login Loungen',
    title_en: '🍹 Mocktail course at the Login Lounge',
    description_no: 'Hei! Det arrangeres mocktailkurs på Login Loungen i dag kl 15.',
    description_en: 'Hi! There is a mocktail course at the Login Lounge today at 15.'
}
