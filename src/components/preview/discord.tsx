import Image from 'next/image'
import { Markdown } from './markdown'
import DiscordCardPreview from './card'

type DiscordPreviewProps = {
    channel?: string
    roles: Role[]
    selected: string[]
    event?: Record<string, unknown>
    eventId?: number | null
    title: string[]
    description: string[]
    color: string
    embed: boolean
}

export default function DiscordPreview({
    channel = 'channel',
    roles,
    selected,
    event,
    eventId,
    title,
    description,
    color,
    embed
}: DiscordPreviewProps) {
    if (event || eventId) {
        return <DiscordCardPreview channel={channel} roles={roles} input={{ roles: selected, event, event_id: eventId }} />
    }

    const heading = title.some(Boolean) ? title : ['Title', '']

    if (embed) {
        return <DiscordCardPreview channel={channel} roles={roles} input={{ roles: selected, color, title: heading, description }} />
    }

    const pings = roles.filter(({ value }) => selected.includes(value)).map(({ label }) => `@${label}`)
    const [norwegian, english] = [0, 1].map((i) => [heading[i], description[i]])

    return (
        <div className='h-fit rounded-md bg-[#2b2b2b] p-4 text-foreground'>
            <p className='mb-2 text-sm text-[#949ba4]'># {channel}</p>
            <div className={`flex gap-2 rounded-md p-3 ${pings.length ? 'border-l-4 border-login bg-login/15' : ''}`}>
                <Image src='/images/tekkom.png' alt='' width={48} height={48} className='size-12 shrink-0 rounded-full' />
                <div className='min-w-0'>
                    <div className='flex gap-2 text-sm font-semibold'>
                        <span className='text-blue-400'>TekKom</span>
                        <span className='rounded-md bg-[#5865F2] px-2'>APP</span>
                    </div>
                    {pings.length > 0 && <div className='text-[#c9cdfb]'>{pings.join(' ')}</div>}
                    <Message title={norwegian[0]} description={norwegian[1]} roles={roles} />
                    {norwegian.some(Boolean) && english.some(Boolean) && <div className='h-4' />}
                    <Message title={english[0]} description={english[1]} roles={roles} />
                </div>
            </div>
        </div>
    )
}

function Message({ title, description, roles }: { title: string; description: string; roles: Role[] }) {
    return (
        <>
            {title && <Markdown markdown={format(title, roles)} className='font-semibold' />}
            {description && <Markdown markdown={format(description, roles)} className='max-w-100 text-[#dcddde]!' />}
        </>
    )
}

function format(text: string, roles: Role[]) {
    return text.replace(/<@&(\d+)>/g, (match, id) => {
        const role = roles.find(({ value }) => value === id)
        return role ? `@${role.label}` : match
    })
}
