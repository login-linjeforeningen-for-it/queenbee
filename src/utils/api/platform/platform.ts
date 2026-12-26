import { cookies } from 'next/headers'
import config from '@config'

export default async function platform<T>(path: string, method: 'GET' | 'POST' = 'GET'): Promise<T | null | undefined> {
    const token = (await cookies()).get('access_token')?.value ?? ''
    try {
        const response = await fetch(`${config.url.platform}/${path}`, {
            method,
            headers: { Authorization: `Bearer ${token}` },
            cache: 'no-store',
            signal: AbortSignal.timeout(5000)
        })
        if (response.status === 501) return undefined
        return response.ok ? await response.json() : null
    } catch {
        return null
    }
}
