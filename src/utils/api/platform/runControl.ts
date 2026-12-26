'use server'

import { cookies } from 'next/headers'
import config from '@config'
import platform from './platform'
import type { Control } from './types'

const controls: Record<string, string[]> = {
    databases: ['backup']
}

async function isTekKom() {
    const token = (await cookies()).get('access_token')?.value
    if (!token) return false
    try {
        const response = await fetch(config.authentik.url.userinfo, {
            headers: { Authorization: `Bearer ${token}` },
            cache: 'no-store',
            signal: AbortSignal.timeout(3000)
        })
        const { groups } = response.ok ? await response.json() : {}
        return Array.isArray(groups) && ['queenbee', 'tekkom'].every((name) => groups.some((group: string) => group.toLowerCase() === name))
    } catch {
        return false
    }
}

export default async function runControl({ kind, id, action }: Control) {
    if (!Object.hasOwn(controls, kind) || !controls[kind].includes(action) || !/^[\w-]+$/.test(id)) return false
    if (!(await isTekKom())) return false
    return !!(await platform(`${kind}/${id}/${action}`, 'POST'))
}
