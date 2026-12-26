'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { ChevronDown, ChevronLeft, ChevronRight, LogOut } from 'lucide-react'
import { setCookie } from 'utilbee/utils'
import { VersionTag } from 'uibee/components'
import { getAreas } from './areas'
import config from '@config'

const row = 'flex h-11 shrink-0 items-center gap-3 rounded-md px-3 transition-colors'
const idle = 'text-login-100 hover:bg-login-600 hover:text-login-50'
const current = 'bg-login/10 font-medium text-login'

export type SidebarProps = {
    groups: string
    mobile?: boolean
    initialExpanded?: boolean
}

export default function Sidebar({ groups, mobile, initialExpanded = true }: SidebarProps) {
    const [open, setOpen] = useState(initialExpanded)
    const pathname = usePathname().replace(/^\/org\/member\/.*/, '/org/directory')
    const [opened, setOpened] = useState({ pathname, group: '' })
    const expanded = mobile || open
    const areas = getAreas(groups)
    const area = areas.find((item) => pathname.split('/')[1] === item.path.split('/')[1]) ?? areas[0]

    function toggle() {
        setCookie('sidebar_expanded', String(!open))
        setOpen(!open)
    }

    function toggleGroup(path: string, isOpen: boolean) {
        if (!expanded) toggle()
        setOpened({ pathname, group: isOpen && expanded ? 'none' : path })
    }

    const hint = (name: string) => (expanded ? {} : { title: name, 'aria-label': name })

    return (
        <aside
            className={`flex flex-col gap-4 overflow-y-auto bg-login-900 p-3 noscroll ${
                mobile ? 'h-[calc(100dvh-var(--h-navbar))]' : `h-full motion-safe:transition-[width] ${expanded ? 'w-64' : 'w-17'}`
            }`}
        >
            {!mobile && (
                <div className={`flex shrink-0 items-center gap-1 ${expanded ? 'justify-between' : 'flex-col'}`}>
                    <Link href='/dashboard' className='flex h-11 items-center gap-3 rounded-md px-1.5'>
                        <Image src='/images/queenbee-logo.png' alt='QueenBee dashboard' width={32} height={32} priority />
                        {expanded && <span className='text-lg font-semibold'>QueenBee</span>}
                    </Link>
                    <button
                        type='button'
                        onClick={toggle}
                        aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
                        aria-expanded={expanded}
                        className={`grid size-11 place-items-center rounded-md ${idle}`}
                    >
                        {expanded ? <ChevronLeft className='size-5' /> : <ChevronRight className='size-5' />}
                    </button>
                </div>
            )}

            {areas.length > 1 && (
                <nav aria-label='Areas' className={`flex shrink-0 rounded-lg bg-login-800 p-1 ${expanded ? '' : 'flex-col'}`}>
                    {areas.map(({ name, path, icon: Icon }) => (
                        <Link
                            key={name}
                            href={path}
                            {...hint(name)}
                            aria-current={name === area.name ? 'true' : undefined}
                            className={`flex h-10 flex-1 items-center justify-center rounded-md px-2 text-sm transition-colors ${
                                name === area.name ? 'bg-login-500 font-medium text-login-50' : idle
                            } ${expanded ? '' : 'min-h-10'}`}
                        >
                            {expanded ? name : <Icon className='size-5' />}
                        </Link>
                    ))}
                </nav>
            )}

            <nav aria-label={area.name} className='flex min-h-40 flex-1 flex-col gap-1 overflow-y-auto noscroll'>
                {area.items.map((item) => {
                    const active = pathname === item.path || (item.path !== '/internal' && pathname.startsWith(`${item.path}/`))
                    const face = (
                        <>
                            <item.icon className='size-5 shrink-0' />
                            {expanded && item.name}
                        </>
                    )
                    if (item.items) {
                        const isOpen = opened.pathname === pathname && opened.group ? opened.group === item.path : active
                        return (
                            <div key={item.path} className='shrink-0'>
                                <button
                                    type='button'
                                    onClick={() => toggleGroup(item.path, isOpen)}
                                    {...hint(item.name)}
                                    aria-expanded={expanded && isOpen}
                                    className={`${row} w-full ${active && !(expanded && isOpen) ? current : idle}`}
                                >
                                    {face}
                                    {expanded && (
                                        <ChevronDown
                                            className={`ml-auto size-4 motion-safe:transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                        />
                                    )}
                                </button>
                                {expanded && isOpen && (
                                    <ul className='ml-5 border-l border-login-500 pl-3'>
                                        {item.items.map((sub) => (
                                            <li key={sub.path}>
                                                <Link
                                                    href={sub.path}
                                                    aria-current={pathname === sub.path ? 'page' : undefined}
                                                    className={`flex h-9 items-center rounded-md px-3 transition-colors [@media(max-height:52rem)]:h-8 pointer-coarse:h-11 ${
                                                        pathname === sub.path ? current : idle
                                                    }`}
                                                >
                                                    {sub.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )
                    }
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            {...hint(item.name)}
                            aria-current={active ? 'page' : undefined}
                            className={`${row} ${active ? current : idle}`}
                        >
                            {face}
                        </Link>
                    )
                })}
            </nav>

            <div className='flex shrink-0 items-center gap-1'>
                <button
                    type='button'
                    onClick={() => (window.location.href = config.authPath.logout)}
                    {...hint('Log out')}
                    className={`${row} flex-1 ${idle}`}
                >
                    <LogOut className='size-5 shrink-0' />
                    {expanded && 'Log out'}
                </button>
                {expanded && (
                    <VersionTag version={config.version} url='https://github.com/login-linjeforeningen-for-it/queenbee/commits/main' />
                )}
            </div>
        </aside>
    )
}
