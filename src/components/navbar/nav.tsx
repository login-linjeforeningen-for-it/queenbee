'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from 'uibee/components'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Sidebar, { type SidebarProps } from '@components/sidebar/sidebar'

export default function Nav({ groups }: Pick<SidebarProps, 'groups'>) {
    const pathname = usePathname()
    const [openOn, setOpenOn] = useState<string | null>(null)
    const open = openOn === pathname

    return (
        <div
            className='relative z-50 flex h-(--h-navbar) items-center justify-between bg-login-900 px-4'
            onClick={(e) => {
                if ((e.target as Element).closest('a')) setOpenOn(null)
            }}
            onKeyDown={(e) => {
                if (e.key !== 'Escape' || !open) return
                setOpenOn(null)
                e.currentTarget.querySelector('button')?.focus()
            }}
        >
            <Link href='/dashboard' className='flex h-11 items-center gap-3 rounded-md'>
                <Image src='/images/queenbee-logo.png' alt='QueenBee dashboard' width={36} height={36} priority />
                <span className='text-lg font-semibold'>QueenBee</span>
            </Link>
            <Button
                variant='secondary'
                icon={open ? <X /> : <Menu />}
                label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpenOn(open ? null : pathname)}
                className='h-11 w-11'
            />
            {open && (
                <div className='absolute inset-x-0 top-full'>
                    <Sidebar mobile groups={groups} />
                </div>
            )}
        </div>
    )
}
