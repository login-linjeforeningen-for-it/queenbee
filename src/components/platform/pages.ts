export type RowSection = {
    kind: string
    title: string
    empty: string
}
type PlatformPage = { title: string; text: string; sections: RowSection[] }

const pages: Record<string, PlatformPage> = {
    'servers/disks': {
        title: 'Disks',
        text: 'Disks that are failing or filling up, before they take data with them.',
        sections: [
            { kind: 'disks', title: 'Health', empty: 'No disks found.' },
            { kind: 'storage', title: 'Space', empty: 'No storage found.' }
        ]
    },
    'servers/versions': {
        title: 'Versions',
        text: 'What is out of date, and what no longer matches apiary, the repo that says what should run.',
        sections: [
            { kind: 'versions', title: 'Tools and apps', empty: 'Nothing to compare.' },
            { kind: 'drift', title: 'Compared with apiary', empty: 'Nothing to compare.' }
        ]
    },
    'security/scans': {
        title: 'Scans',
        text: 'Checks that run by themselves, and what they found.',
        sections: [
            { kind: 'open', title: 'Open ports', empty: 'Nothing unexpected is open.' },
            { kind: 'rules', title: 'Cluster rules', empty: 'Every app follows the rules.' },
            { kind: 'links', title: 'Broken links', empty: 'All links work.' }
        ]
    },
    'security/events': {
        title: 'Events',
        text: 'Serious warnings only. Wazuh and Authentik have the rest.',
        sections: [
            { kind: 'events', title: 'Servers, last 7 days', empty: 'No serious warnings.' },
            { kind: 'logins', title: 'Failed logins, last 24 hours', empty: 'No more failed logins than normal.' }
        ]
    },
    access: {
        title: 'Access',
        text: 'Keys to change and accounts to look at. The keys themselves are never shown here.',
        sections: [
            { kind: 'leaks', title: 'Leaked on GitHub', empty: 'No leaked keys found.' },
            { kind: 'keys', title: 'Keys', empty: 'No keys found.' },
            { kind: 'robots', title: 'Robot accounts', empty: 'No robot accounts.' },
            { kind: 'twostep', title: 'Missing two step login', empty: 'Everyone has two step login.' }
        ]
    }
}

export default pages
