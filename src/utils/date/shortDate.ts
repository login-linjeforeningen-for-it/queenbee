export default function shortDate(value: string) {
    const date = new Date(value)
    const text = date.toLocaleString('en-GB', {
        timeZone: 'Europe/Oslo',
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: date.getTime() < Date.now() ? 'numeric' : undefined,
        hour: '2-digit',
        minute: '2-digit'
    })
    return text.replace(',', text.split(',').length > 2 ? '' : ',')
}
