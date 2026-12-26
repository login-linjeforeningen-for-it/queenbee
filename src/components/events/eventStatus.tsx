import { Ban, CircleCheck, CircleOff, CircleSlash, Clock, EyeOff } from 'lucide-react'

const statuses = {
    canceled: { text: 'Cancelled', icon: Ban, color: 'text-red-400' },
    hidden: { text: 'Hidden', icon: EyeOff, color: 'text-login-200' },
    scheduled: { text: 'Scheduled', icon: Clock, color: 'text-sky-400' },
    full: { text: 'Full', icon: CircleSlash, color: 'text-login' },
    published: { text: 'Published', icon: CircleCheck, color: 'text-green-400' },
    sent: { text: 'Sent', icon: CircleCheck, color: 'text-green-400' },
    closed: { text: 'Closed', icon: CircleOff, color: 'text-login-200' },
    off: { text: 'Off', icon: CircleOff, color: 'text-login-200' }
}

type EventState = Pick<GetEventProps, 'canceled' | 'visible' | 'time_publish' | 'is_full'>

function getEventStatus({ canceled, visible, time_publish, is_full }: EventState) {
    if (canceled) return 'canceled'
    if (!visible) return 'hidden'
    if (new Date(time_publish) > new Date()) return 'scheduled'
    return is_full ? 'full' : 'published'
}

export default function EventStatus({ event }: { event: EventState }) {
    return <Status status={getEventStatus(event)} />
}

export function Status({ status }: { status: keyof typeof statuses }) {
    const { text, icon: Icon, color } = statuses[status]

    return (
        <span className={`inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap ${color}`}>
            <Icon className='size-4 shrink-0' />
            {text}
        </span>
    )
}
