'use client'

import { Tabs } from 'uibee/components'
import { usePathname, useSearchParams, useRouter } from 'next/navigation'

type TypeTabsProps = {
    types: string[]
    activeType: string
}

export default function TypeTabs({ types, activeType }: TypeTabsProps) {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    function handleTabChange(id: string) {
        const params = new URLSearchParams(searchParams.toString())
        params.set('type', id)
        params.delete('page')
        router.push(`${pathname}?${params.toString()}`)
    }

    if (types.length < 2) return null

    const tabs = types.map((type) => ({
        id: type,
        label: `${type[0].toUpperCase()}${type.slice(1)}`
    }))

    return (
        <Tabs tabs={tabs} activeTab={activeType} onTabChange={handleTabChange}>
            {null}
        </Tabs>
    )
}
