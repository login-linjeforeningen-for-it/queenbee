'use client'

import { Table, MenuButton, ConfirmPopup, Alert, toast, type Column } from 'uibee/components'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { BoxesIcon, Edit, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import formatDate from '@utils/date/formatDate'

type Props = {
    data: Record<string, unknown>[]
    columns: Column<Record<string, unknown>>[]
    totalRows?: number
    pageSize?: number
    idKey?: string
    deleteAction?: (id: string) => Promise<unknown>
    redirectPath?: string
    rawKeys?: string[]
    hidePagination?: boolean
    error?: string
}

const dateLabels: Record<string, string> = { created_at: 'Created', updated_at: 'Updated' }

function languageLabel(key: string) {
    const match = key.match(/^(.+)_(no|en)$/)
    if (!match) return undefined
    const words = match[1].split('_').map((word) => word[0].toUpperCase() + word.slice(1))
    return `${words.join(' ')} (${match[2].toUpperCase()})`
}

export default function ManagedTable({
    data,
    columns,
    totalRows,
    pageSize,
    idKey,
    deleteAction,
    redirectPath,
    rawKeys,
    hidePagination,
    error
}: Props) {
    const router = useRouter()
    const pathname = usePathname()
    const search = useSearchParams().get('q')
    const [pendingDelete, setPendingDelete] = useState<string | null>(null)

    const processedColumns: Column<Record<string, unknown>>[] = columns.map((col) => ({
        ...col,
        label: col.label ?? dateLabels[col.key] ?? languageLabel(col.key),
        ...(dateLabels[col.key] && {
            render: (v: unknown) => <span className='whitespace-nowrap'>{v ? formatDate(String(v)) : '-'}</span>
        }),
        ...(rawKeys?.includes(col.key) && { render: (v: unknown) => v as ReactNode })
    }))

    const pendingRow = data.find((row) => String(row[idKey ?? 'id']) === pendingDelete)
    const pendingName = [
        pendingRow?.name,
        pendingRow?.name_no,
        pendingRow?.title_no,
        pendingRow?.title,
        pendingRow?.title_en,
        pendingRow?.page
    ].find((name) => typeof name === 'string')

    async function confirmDelete() {
        if (!deleteAction || !pendingDelete) return
        const id = pendingDelete
        setPendingDelete(null)
        const result = await deleteAction(id).catch((err: unknown) => `Error: ${err instanceof Error ? err.message : err}`)
        if (typeof result === 'string' && result.startsWith('Error')) {
            toast.error(result.replace(/^Error: /, ''))
            return
        }
        toast.success('Deleted')
        router.refresh()
    }

    const menuItems = deleteAction
        ? (_: Record<string, unknown>, id: string) => (
              <>
                  <MenuButton icon={<Edit />} text='Edit' onClick={() => router.push(`${pathname}/update/${id}`)} />
                  <MenuButton icon={<BoxesIcon />} text='Duplicate' onClick={() => router.push(`${pathname}/create/${id}`)} />
                  <MenuButton icon={<X />} text='Delete' onClick={() => setPendingDelete(id)} className='[&,&_span]:text-red-400' />
              </>
          )
        : undefined

    return (
        <>
            <Table
                data={data}
                columns={processedColumns}
                idKey={idKey}
                redirectPath={redirectPath}
                menuItems={menuItems}
                totalRows={totalRows}
                pageSize={pageSize}
                urlState={Boolean(totalRows && pageSize)}
                hidePagination={hidePagination}
                emptyState={
                    error ? (
                        <Alert>Could not load this list. Reload the page, or tell TekKom if it keeps happening.</Alert>
                    ) : (
                        <p className='text-login-100'>
                            {search ? 'Nothing matches your search. Try a shorter word.' : 'Nothing here yet.'}
                        </p>
                    )
                }
                className={`max-h-full overflow-hidden border-0! shadow-none! [&_td]:px-2 min-[22rem]:[&_td]:px-3 md:[&_td]:px-4 [&_th]:px-2 min-[22rem]:[&_th]:px-3 md:[&_th]:px-4 ${
                    deleteAction
                        ? '[&_td:last-child]:sticky [&_td:last-child]:right-0 [&_td:last-child]:bg-panel [&_td_button]:size-11 [&_th:last-child]:right-0 [&_th:last-child]:z-20'
                        : ''
                }`}
            />
            <ConfirmPopup
                isOpen={pendingDelete !== null}
                header={`Delete ${pendingName ?? `#${pendingDelete}`}?`}
                description='This cannot be undone.'
                confirmText='Delete'
                variant='danger'
                onConfirm={confirmDelete}
                onCancel={() => setPendingDelete(null)}
            />
        </>
    )
}
