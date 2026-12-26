'use client'

import { useState } from 'react'

const weekdays = ['Mon', '', 'Wed', '', 'Fri', '', '']
const levels = ['bg-login-500', 'bg-activity-1', 'bg-activity-2', 'bg-activity-3', 'bg-activity-4']
const dayLength = 86400000

function format(date: Date, options: Intl.DateTimeFormatOptions) {
    return date.toLocaleDateString('en-GB', { timeZone: 'UTC', ...options })
}

function describe(date: Date, count: number) {
    const day = format(date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
    return `${count || 'Nothing'} added on ${day.replace(',', '')}`
}

export default function Activity({ stats }: { stats: GetStatisticsYearlyActivityProps }) {
    const [hovered, setHovered] = useState<string | null>(null)
    const counts = new Map(stats.map((item) => [item.insert_date.slice(0, 10), item.inserted_count]))
    const today = Date.parse(new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Oslo' }))
    const monday = today - ((new Date(today).getUTCDay() + 6) % 7) * dayLength
    const weeks = Array.from({ length: 53 }, (_, week) => new Date(monday - (52 - week) * 7 * dayLength))
    const days = weeks.flatMap((week) => Array.from({ length: 7 }, (_, day) => new Date(week.getTime() + day * dayLength)))
    const past = days
        .filter((date) => date.getTime() <= today)
        .map((date) => ({ date, count: counts.get(date.toISOString().slice(0, 10)) ?? 0 }))
    const total = past.reduce((sum, { count }) => sum + count, 0)
    const best = past.reduce((top, day) => (day.count > top.count ? day : top))
    const month = (date: Date) => format(date, { month: 'short' })

    return (
        <section className='corner panel'>
            <h2 className='section-title pr-8'>Activity last year</h2>
            <div dir='rtl' tabIndex={0} role='region' aria-label='Activity per day' className='-mx-[3px] mt-3 overflow-x-auto noscroll'>
                <table
                    dir='ltr'
                    className='w-full min-w-200 table-fixed border-separate border-spacing-[3px] text-left text-xs text-login-200'
                >
                    <thead>
                        <tr>
                            <td className='w-8' />
                            {weeks.map((week, index) => (
                                <th key={week.getTime()} scope='col' className='h-5 p-0 font-normal whitespace-nowrap'>
                                    <div className='w-0'>
                                        {index < 51 &&
                                            (index ? month(week) !== month(weeks[index - 1]) : month(week) === month(weeks[2])) &&
                                            month(week)}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody onPointerLeave={() => setHovered(null)}>
                        {weekdays.map((weekday, row) => (
                            <tr key={row}>
                                <th scope='row' className='p-0 leading-none font-normal'>
                                    {weekday}
                                </th>
                                {weeks.map((_, week) => {
                                    const day = past[week * 7 + row]
                                    if (!day) return <td key={week} />
                                    const text = describe(day.date, day.count)
                                    return (
                                        <td
                                            key={week}
                                            onPointerEnter={() => setHovered(text)}
                                            className={`p-0 rounded-md hover:outline-2 hover:outline-login-50 ${levels[Math.ceil((day.count / best.count) * 4) || 0]}`}
                                        >
                                            <div className='aspect-square'>
                                                <span className='sr-only'>{text}</span>
                                            </div>
                                        </td>
                                    )
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className='mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-login-100'>
                <span>
                    {hovered ?? (total ? `${total} added in total. Best day: ${describe(best.date, best.count)}` : 'Nothing added yet')}
                </span>
                <span className='flex items-center gap-1' aria-hidden='true'>
                    <span className='mr-1'>Less</span>
                    {levels.map((level) => (
                        <span key={level} className={`size-3.5 rounded-md ${level}`} />
                    ))}
                    <span className='ml-1'>More</span>
                </span>
            </div>
        </section>
    )
}
