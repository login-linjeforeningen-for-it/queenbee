'use client'

import formatDate from '@utils/date/formatDate'
import ManagedTable from '@components/table/managedTable'
import type { MemberRow } from '@utils/api/authentik/members'

type MemberTableProps = {
    members: MemberRow[]
    totalRows?: number
    pageSize?: number
}

function NameCell({ name, email, units, isActive }: MemberRow) {
    return (
        <div className='max-md:py-1'>
            <div className='font-medium wrap-anywhere md:whitespace-nowrap'>
                {name}
                {!isActive && <span className='ml-2 text-red-400'>Deactivated</span>}
            </div>
            <div className='mt-0.5 wrap-anywhere text-login-200 md:hidden'>{email}</div>
            <div className='text-login-200 md:hidden'>{units.join(', ')}</div>
        </div>
    )
}

export default function MemberTable({ members, totalRows, pageSize }: MemberTableProps) {
    return (
        <div className='flex min-h-0 flex-col pointer-coarse:[&_nav_button]:size-11 pointer-coarse:[&_th_button]:min-h-11 max-md:[&_:is(td,th):is(:nth-child(2),:nth-child(3))]:hidden'>
            <ManagedTable
                data={members.map((member) => ({ ...member, email: member.email || member.username, last_login: member.lastLogin }))}
                columns={[
                    { key: 'name', render: (_, row) => <NameCell {...(row as MemberRow)} /> },
                    { key: 'email' },
                    { key: 'units', label: 'Groups', sortable: !pageSize },
                    {
                        key: 'last_login',
                        label: 'Last login',
                        render: (value) => <span className='whitespace-nowrap'>{value ? formatDate(String(value)) : 'Never'}</span>
                    }
                ]}
                idKey='pk'
                redirectPath='/org/member'
                totalRows={totalRows}
                pageSize={pageSize}
                hidePagination={!pageSize}
            />
        </div>
    )
}
