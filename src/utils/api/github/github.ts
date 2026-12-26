export const org = 'login-linjeforeningen-for-it'

export default async function github<T>(path: string, revalidate: number): Promise<T | null> {
    try {
        const response = await fetch(`https://api.github.com/${path}`, {
            next: { revalidate },
            signal: AbortSignal.timeout(5000)
        })
        return response.ok ? await response.json() : null
    } catch {
        return null
    }
}
