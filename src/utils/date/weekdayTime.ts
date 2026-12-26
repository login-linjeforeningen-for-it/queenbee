export default function weekdayTime(value: string) {
    return new Date(value).toLocaleString('en-GB', { timeZone: 'Europe/Oslo', weekday: 'short', hour: '2-digit', minute: '2-digit' })
}
