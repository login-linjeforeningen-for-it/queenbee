type DateTileProps = {
    date: string
    color?: string
}

function isBright(hex: string) {
    const [red, green, blue] = [1, 3, 5].map((start) => (parseInt(hex.slice(start, start + 2), 16) / 255) ** 2.2)
    return red * 0.2126 + green * 0.7152 + blue * 0.0722 > 0.18
}

export default function DateTile({ date, color }: DateTileProps) {
    const valid = /^#[0-9a-f]{6}$/i.test(color ?? '') ? color! : '#545b5f'
    const part = (options: Intl.DateTimeFormatOptions) =>
        new Date(date).toLocaleDateString('en-GB', { timeZone: 'Europe/Oslo', ...options })

    return (
        <span
            className={`flex size-12 shrink-0 flex-col items-center justify-center rounded-lg ${isBright(valid) ? 'text-black' : 'text-white'}`}
            style={{ background: valid }}
        >
            <span className='text-lg/5 font-medium'>{part({ day: 'numeric' })}</span>
            <span className='text-xs/4'>{part({ month: 'short' })}</span>
        </span>
    )
}
