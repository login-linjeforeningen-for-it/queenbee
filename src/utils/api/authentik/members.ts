import { authentikApiWrapper, getUsers, type AuthentikUser } from '@utils/apiAuthentik'
import { AKTIV_GROUP, ORG_UNIT_GROUPS } from './orgGroups'

export type MemberRow = {
    pk: number
    name: string
    username: string
    email: string
    units: string[]
    lastLogin: string | null
    isActive: boolean
}

export type Member = MemberRow & {
    avatar: string | null
    isSuperuser: boolean
    isService: boolean
    joined: string | null
    inAktiv: boolean
    groups: string[]
}

function mapUser(user: AuthentikUser): Member {
    const groups = (user.groups_obj ?? []).map((group) => group.name).sort()
    return {
        pk: user.pk,
        name: user.name || user.username,
        username: user.username,
        email: user.email,
        avatar: user.avatar ?? null,
        isActive: user.is_active,
        isSuperuser: Boolean(user.is_superuser),
        isService: user.type === 'service_account',
        lastLogin: user.last_login ?? null,
        joined: user.date_joined ?? null,
        inAktiv: groups.includes(AKTIV_GROUP),
        units: groups.filter((name) => ORG_UNIT_GROUPS.includes(name)),
        groups
    }
}

export async function getMemberDirectory(): Promise<Member[]> {
    return (await getUsers()).map(mapUser).sort((a, b) => a.name.localeCompare(b.name))
}

export async function getMemberProfile(pk: string): Promise<Member | null> {
    try {
        const user: AuthentikUser = await authentikApiWrapper(`/core/users/${pk}/`)
        return user?.pk ? mapUser(user) : null
    } catch {
        return null
    }
}
