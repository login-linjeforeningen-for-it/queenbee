import shortDate from '@utils/date/shortDate'

type SignupProps = {
    event: Pick<GetEventProps, 'link_signup' | 'time_signup_release' | 'time_signup_deadline' | 'capacity'>
}

export default function Signup({ event }: SignupProps) {
    if (!event.link_signup) return <span className='text-login-200'>No signup</span>

    const now = new Date()
    const { time_signup_release: release, time_signup_deadline: deadline } = event
    let text = 'Open'
    if (release && new Date(release) > now) text = `Opens ${shortDate(release)}`
    else if (deadline && new Date(deadline) < now) text = 'Closed'
    else if (deadline) text = `Open until ${shortDate(deadline)}`

    return (
        <div className='whitespace-nowrap'>
            <div>{text}</div>
            <div className='text-login-200'>{event.capacity ? `${event.capacity} places` : 'No limit'}</div>
        </div>
    )
}
