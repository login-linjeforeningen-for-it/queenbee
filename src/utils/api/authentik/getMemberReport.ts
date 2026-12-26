import { getGroups } from '@utils/apiAuthentik'
import type { MemberRow } from './members'
import { AKTIV_GROUP, BOARD_GROUP, COMMITTEE_GROUPS, LEADER_GROUPS, ORG_UNIT_GROUPS } from './orgGroups'

export type MemberReport = Awaited<ReturnType<typeof getMemberReport>>

const DORMANT_MONTHS = 6

export default async function getMemberReport() {
    const groups = await getGroups()
    const usersOf = (name: string) => groups.get(name)?.users_obj ?? []
    const isIn = (pk: number, name: string) => usersOf(name).some((user) => user.pk === pk)

    const people = new Map([...ORG_UNIT_GROUPS, AKTIV_GROUP].flatMap(usersOf).map((user) => [user.pk, user]))
    const members = [...people.values()]
        .map((user): MemberRow & { inAktiv: boolean } => ({
            pk: user.pk,
            name: user.name || user.username,
            username: user.username,
            email: user.email,
            lastLogin: user.last_login ?? null,
            isActive: user.is_active,
            inAktiv: isIn(user.pk, AKTIV_GROUP),
            units: ORG_UNIT_GROUPS.filter((name) => isIn(user.pk, name)).sort()
        }))
        .sort((a, b) => a.name.localeCompare(b.name))
    const inAktiv = members.filter((member) => member.inAktiv)

    const dormantCutoff = Date.now() - DORMANT_MONTHS * 30 * 24 * 60 * 60 * 1000

    return {
        activeCount: inAktiv.length,
        dormantMonths: DORMANT_MONTHS,
        notInAktiv: members.filter((member) => !member.inAktiv),
        unplacedActive: inAktiv.filter((member) => member.units.length === 0),
        dormant: inAktiv
            .filter(({ isActive, lastLogin }) => isActive && (!lastLogin || new Date(lastLogin).getTime() < dormantCutoff))
            .sort((a, b) => (a.lastLogin ?? '').localeCompare(b.lastLogin ?? '')),
        inactiveAccounts: members.filter((member) => !member.isActive),
        committeesWithoutLeader: COMMITTEE_GROUPS.filter(
            (name) => !usersOf(name).some(({ pk }) => isIn(pk, BOARD_GROUP) && !LEADER_GROUPS.some((group) => isIn(pk, group)))
        ),
        emptyUnits: ORG_UNIT_GROUPS.filter((name) => usersOf(name).length === 0)
    }
}
