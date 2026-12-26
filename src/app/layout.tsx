import type { Metadata } from 'next'
import 'uibee/styles'
import './globals.css'
import { ViewTransition } from 'react'
import { cookies } from 'next/headers'
import { Poppins } from 'next/font/google'
import Nav from '@/components/navbar/nav'
import Sidebar from '@/components/sidebar/sidebar'
import { Toaster } from 'uibee/components'

const poppins = Poppins({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], variable: '--font-poppins' })

export const metadata: Metadata = {
    title: 'QueenBee',
    description: 'The internal tool for Login'
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const Cookies = await cookies()
    const hasToken = !!Cookies.get('access_token')?.value
    const groups = Cookies.get('user_groups')?.value ?? ''
    const sidebarExpanded = Cookies.get('sidebar_expanded')?.value !== 'false'

    return (
        <html lang='en' className={`dark ${poppins.variable} h-full`}>
            <body className='flex h-full flex-col'>
                {hasToken && (
                    <header className='lg:hidden'>
                        <Nav groups={groups} />
                    </header>
                )}
                <div className='flex flex-1 overflow-hidden'>
                    {hasToken && (
                        <div className='hidden h-full shrink-0 lg:block'>
                            <Sidebar groups={groups} initialExpanded={sidebarExpanded} />
                        </div>
                    )}
                    <main className='relative h-full min-w-0 flex-1 overflow-auto scroll-pb-24 px-4 py-6 md:px-8 md:py-8'>
                        <ViewTransition>{children}</ViewTransition>
                    </main>
                </div>
                <Toaster />
            </body>
        </html>
    )
}
