import config from '@config'

export type AuthentikUser = {
    pk: number
    username: string
    name: string
    email: string
    avatar?: string
    is_active: boolean
    is_superuser?: boolean
    type?: string
    last_login?: string | null
    date_joined?: string
    groups_obj?: { name: string }[]
}

type AuthentikGroup = {
    pk: string
    name: string
    users_obj?: AuthentikUser[]
}

export async function authentikApiWrapper(path: string, body?: object) {
    try {
        const response = await fetch(`${config.url.authentik}/api/v3${path}`, {
            method: body ? 'POST' : 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${config.authentik.token ?? ''}`
            },
            signal: AbortSignal.timeout(3000),
            body: body && JSON.stringify(body)
        })
        const text = await response.text()

        if (!response.ok) {
            throw new Error(`Authentik API error: ${response.status} ${text}`)
        }

        return text ? JSON.parse(text) : null
    } catch (error) {
        console.error('Authentik API call failed:', error)
        throw error
    }
}

export async function getGroups(): Promise<Map<string, AuthentikGroup>> {
    const data = await authentikApiWrapper('/core/groups/?page_size=200')
    const groups: AuthentikGroup[] = data?.results ?? []
    return new Map(groups.map((group) => [group.name, group]))
}

export async function getUsers(): Promise<AuthentikUser[]> {
    const users: AuthentikUser[] = []
    for (let page = 1; page <= 20; page += 1) {
        const data = await authentikApiWrapper(`/core/users/?page_size=100&page=${page}`)
        users.push(...(data?.results ?? []))
        if (!data?.pagination?.next) break
    }
    return users
}
