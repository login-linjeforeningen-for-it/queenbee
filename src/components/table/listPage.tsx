import type { ReactNode } from 'react'
import { Button, SearchInput } from 'uibee/components'

type ListPageProps = {
    title: ReactNode
    aside?: ReactNode
    toolbar?: ReactNode
    createText?: string
    createPath?: string
    children: ReactNode
}

export default function ListPage({ title, aside, toolbar, createText, createPath, children }: ListPageProps) {
    return (
        <div className='flex h-full flex-col gap-4 overflow-hidden'>
            <div className='flex flex-wrap items-center justify-between gap-x-6 gap-y-3'>
                <h1 className='page-title'>{title}</h1>
                {createPath && <Button text={createText} icon='+' path={createPath} className='h-11' />}
            </div>
            <div className='flex flex-wrap items-center gap-x-6 gap-y-2'>
                <SearchInput />
                {toolbar}
                {aside}
            </div>
            <div className='flex min-h-0 flex-1 flex-col'>{children}</div>
        </div>
    )
}

export function listResult<K extends string>(result: string | ({ [P in K]: unknown } & { total_count?: number }), key: K) {
    if (typeof result === 'string') return { data: [], totalRows: 0, error: result }
    const rows = result[key]
    return Array.isArray(rows)
        ? { data: rows as Record<string, unknown>[], totalRows: Number(result.total_count) || 0, error: undefined }
        : { data: [], totalRows: 0, error: undefined }
}

export type SearchParams = Promise<{ [key: string]: string | undefined }>

export async function listParams(searchParams: SearchParams) {
    const { q, page, column, order } = await searchParams
    return {
        search: q,
        offset: page ? Number(page) - 1 : 0,
        limit: 14,
        orderBy: column ?? 'id',
        sort: order === 'desc' ? ('desc' as const) : ('asc' as const)
    }
}
