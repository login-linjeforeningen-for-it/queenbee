import {
    Activity,
    GitBranch,
    BriefcaseBusiness,
    Building2,
    Calendar,
    ChartColumn,
    ClipboardList,
    Contact,
    Gavel,
    Globe,
    Images,
    KeyRound,
    LayoutDashboard,
    MapPin,
    Megaphone,
    Network,
    ScrollText,
    Server,
    Shield,
    ShieldCheck,
    TriangleAlert,
    Tv,
    Users,
    createLucideIcon
} from 'lucide-react'
import { hexagons7 } from '@lucide/lab'
import type { SidebarItem } from 'uibee/components'

const content: SidebarItem[] = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Events', path: '/events', icon: Calendar },
    { name: 'Jobs', path: '/jobs', icon: BriefcaseBusiness },
    { name: 'Announcements', path: '/announcements', icon: Megaphone },
    { name: 'Albums', path: '/albums', icon: Images },
    { name: 'Organizations', path: '/organizations', icon: Building2 },
    { name: 'Locations', path: '/locations', icon: MapPin },
    { name: 'Rules', path: '/rules', icon: Gavel },
    { name: 'Honey', path: '/honey', icon: createLucideIcon('hexagons-7', hexagons7) },
    { name: 'TV', path: '/tv', icon: Tv }
]

const platform: SidebarItem[] = [
    { name: 'Overview', path: '/internal', icon: LayoutDashboard },
    { name: 'Monitoring', path: '/internal/monitoring', icon: Activity },
    { name: 'Logs', path: '/internal/logs', icon: ScrollText },
    { name: 'Traffic', path: '/internal/traffic', icon: ChartColumn },
    {
        name: 'Servers',
        path: '/internal/servers',
        icon: Server,
        items: [
            { name: 'Machines', path: '/internal/servers' },
            { name: 'Storage', path: '/internal/servers/storage' },
            { name: 'Databases', path: '/internal/servers/databases' },
            { name: 'Versions', path: '/internal/servers/versions' }
        ]
    },
    {
        name: 'Security',
        path: '/internal/security',
        icon: ShieldCheck,
        items: [
            { name: 'Vulnerabilities', path: '/internal/security/vulnerabilities' },
            { name: 'Domains', path: '/internal/security/domains' },
            { name: 'Scans', path: '/internal/security/scans' },
            { name: 'Events', path: '/internal/security/events' }
        ]
    },
    { name: 'Access', path: '/internal/access', icon: KeyRound },
    {
        name: 'Code',
        path: '/internal/code',
        icon: GitBranch,
        items: [
            { name: 'Deploys', path: '/internal/code' },
            { name: 'Changes', path: '/internal/code/changes' },
            { name: 'Pull requests', path: '/internal/code/pulls' }
        ]
    },
    { name: 'Site alerts', path: '/internal/alerts', icon: TriangleAlert }
]

const org: SidebarItem[] = [
    { name: 'Org chart', path: '/org/chart', icon: Network },
    { name: 'Directory', path: '/org/directory', icon: Contact },
    { name: 'Report', path: '/org/report', icon: ClipboardList }
]

export function getAreas(groups: string) {
    const lowerGroups = groups.toLowerCase()
    const canManageOrg = lowerGroups.includes('styret') || lowerGroups.includes('authentik admins')

    return [
        { name: 'Content', path: '/dashboard', icon: Globe, items: content, show: true },
        { name: 'Platform', path: '/internal', icon: Shield, items: platform, show: lowerGroups.includes('tekkom') },
        { name: 'Org', path: '/org/chart', icon: Users, items: org, show: canManageOrg }
    ].filter((area) => area.show)
}
