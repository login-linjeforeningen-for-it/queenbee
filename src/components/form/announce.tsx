import AnnouncementFields, { type AnnouncementSource } from '@components/form/client/announcementFields'
import Section from '@components/form/section'
import { useState } from 'react'
import { Switch } from 'uibee/components'

type AnnounceProps = {
    channels: Channel[]
    roles: Role[]
    source: AnnouncementSource
    eventId?: number
}

export default function Announce({ channels, roles, source, eventId }: AnnounceProps) {
    const available = !!channels.length && !!roles.length
    const [enabled, setEnabled] = useState(!eventId && available)

    return (
        <Section id='discord'>
            <div className='col-span-full flex items-center gap-4 pb-4'>
                <h2 className='section-title'>Post to Discord</h2>
                <Switch
                    name='announcement_enabled'
                    aria-label='Post to Discord'
                    checked={enabled}
                    onChange={(e) => setEnabled(e.target.checked)}
                    switchOnly
                    reserveError={false}
                    className='w-fit!'
                    disabled={!available}
                />
            </div>
            {available ? (
                <div className='col-span-full grid gap-x-8 gap-y-4 pb-4 lg:grid-cols-2'>
                    <AnnouncementFields channels={channels} roles={roles} source={source} enabled={enabled} />
                    {source.event && <input type='hidden' name='announcement_event_linked' value='true' />}
                    {eventId && <input type='hidden' name='announcement_event_id' value={eventId} />}
                </div>
            ) : (
                <p className='col-span-full pb-4 text-sm text-red-400'>
                    The Discord bot did not answer, so no announcement can be made now. You can still save.
                </p>
            )}
        </Section>
    )
}
