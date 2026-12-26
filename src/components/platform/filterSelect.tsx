'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Select } from 'uibee/components'

type FilterSelectProps = {
    name: string
    all: string
    options: { value: string; label: string }[]
}

export default function FilterSelect({ name, all, options }: FilterSelectProps) {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    function handleChange(value: string | number | null) {
        const params = new URLSearchParams(searchParams)
        if (value) params.set(name, String(value))
        else params.delete(name)
        router.push(`${pathname}?${params}`)
    }

    return (
        <div className='h-10 w-full sm:w-52'>
            <Select
                name={name}
                placeholder={all}
                options={options}
                value={searchParams.get(name)}
                onChange={handleChange}
                searchable={false}
            />
        </div>
    )
}
