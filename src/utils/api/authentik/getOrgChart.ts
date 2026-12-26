import { getGroups, getUsers } from '@utils/apiAuthentik'
import { AKTIV_GROUP, BOARD_GROUP, COMMITTEE_GROUPS, FONDET_GROUP, HR_GROUP, LEADER_GROUPS } from './orgGroups'

export type OrgUnit = {
    name: string
    members: { pk: number; name: string; email: string }[]
    leaderPks: number[]
}

export default async function getOrgChart() {
    const [groups, users] = await Promise.all([getGroups(), getUsers()])
    const joined = new Map(users.map((user) => [user.pk, user.date_joined]))
    const joinedAt = (pk: number) => joined.get(pk) || '9999'

    const usersOf = (name: string) => groups.get(name)?.users_obj ?? []
    const activePks = new Set(
        usersOf(AKTIV_GROUP)
            .filter((user) => user.is_active)
            .map((user) => user.pk)
    )

    const membersOf = (name: string) =>
        usersOf(name)
            .filter((user) => activePks.has(user.pk))
            .map((user) => ({ pk: user.pk, name: user.name || user.username, email: user.email || user.username }))
            .sort((a, b) => joinedAt(a.pk).localeCompare(joinedAt(b.pk)) || a.name.localeCompare(b.name))
    const pksOf = (name: string) => membersOf(name).map((member) => member.pk)

    const unit = (name: string, leaderPks: number[] = []): OrgUnit => ({
        name,
        leaderPks,
        members: membersOf(name).sort((a, b) => Number(leaderPks.includes(b.pk)) - Number(leaderPks.includes(a.pk)))
    })

    const boardPks = pksOf(BOARD_GROUP)
    const orgLeaderPks = LEADER_GROUPS.flatMap(pksOf)
    const committeeCount = (pk: number) => COMMITTEE_GROUPS.filter((name) => pksOf(name).includes(pk)).length

    return {
        activeCount: activePks.size,
        board: unit(
            BOARD_GROUP,
            boardPks.filter((pk) => orgLeaderPks.includes(pk))
        ),
        fondet: unit(FONDET_GROUP),
        hr: unit(HR_GROUP),
        committees: COMMITTEE_GROUPS.map((name) => {
            const candidates = pksOf(name).filter((pk) => boardPks.includes(pk) && !orgLeaderPks.includes(pk))
            return unit(name, candidates.sort((a, b) => committeeCount(a) - committeeCount(b)).slice(0, 1))
        })
    }
}
