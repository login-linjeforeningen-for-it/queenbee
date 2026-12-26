import Link from 'next/link'
import platform from '@utils/api/platform/platform'
import type { Database, Monitor, PlatformAlert, PlatformRow, Server } from '@utils/api/platform/types'
import shortDate from '@utils/date/shortDate'
import getCertificates from '@utils/getCertificates'
import hasOldBackup from '@utils/hasOldBackup'
import StateText from './stateText'

type Problem = { title: string; text: string; path: string }

const urgentDays = 7

async function check<T>(kind: string, name: string, path: string, find: (items: T[]) => Omit<Problem, 'path'>[]) {
    const items = await platform<T[]>(kind)
    return { failed: items ? undefined : name, problems: items ? find(items).map((problem) => ({ ...problem, path })) : [] }
}

const badRows = (rows: PlatformRow[]) => rows.filter(({ state }) => state === 'bad')

async function checkCertificates() {
    const certificates = await getCertificates()
    return {
        failed: undefined,
        problems: certificates
            .filter(({ days }) => days < urgentDays)
            .map(({ host, days }) => ({
                title: host,
                text: days < 0 ? 'No valid certificate' : `The certificate runs out in ${days} days`,
                path: '/internal/security/domains'
            }))
    }
}

export default async function Attention() {
    const results = await Promise.all([
        check<Monitor>('monitors', 'websites', '/internal/monitoring', (monitors) =>
            monitors.filter(({ state }) => state === 'down').map(({ name }) => ({ title: name, text: 'The website is down' }))
        ),
        check<PlatformAlert>('alerts', 'alerts', '/internal/monitoring', (alerts) =>
            alerts.filter(({ state, severity }) => state === 'firing' && severity === 'critical')
        ),
        check<Server>('servers', 'servers', '/internal/servers', (servers) =>
            servers
                .filter(({ up, use }) => !up && use === 'Proxmox server')
                .map(({ name }) => ({ title: name, text: 'The server is down' }))
        ),
        check<PlatformRow>('containers', 'apps', '/internal/code', (apps) =>
            badRows(apps).map(({ title }) => ({ title, text: 'The app is not running' }))
        ),
        check<PlatformRow>('disks', 'disks', '/internal/servers/disks', badRows),
        check<PlatformRow>('storage', 'storage', '/internal/servers/disks', badRows),
        check<Database>('databases', 'databases', '/internal/servers/databases', (databases) =>
            databases
                .filter((database) => !database.running && hasOldBackup(database))
                .map(({ name, lastBackup }) => ({
                    title: `${name} database`,
                    text: lastBackup ? `Last backup was ${shortDate(lastBackup)}` : 'Has no backup'
                }))
        ),
        check<PlatformRow>('dns', 'addresses', '/internal/security/domains', badRows),
        check<PlatformRow>('open', 'open ports', '/internal/security/scans', badRows),
        checkCertificates(),
        check<PlatformRow>('images', 'images', '/internal/security/vulnerabilities', (images) => {
            const bad = badRows(images)
            if (!bad.length) return []
            const title = bad.length === 1 ? '1 image has critical security holes' : `${bad.length} images have critical security holes`
            return [{ title, text: bad.map(({ title }) => title).join(', ') }]
        }),
        check<PlatformRow>('leaks', 'leaked keys', '/internal/access', (leaks) => {
            const bad = badRows(leaks)
            if (!bad.length) return []
            const title = bad.length === 1 ? '1 leaked key is open on GitHub' : `${bad.length} leaked keys are open on GitHub`
            return [{ title, text: 'Change the key, then close the alert' }]
        })
    ])
    const problems = results.flatMap(({ problems }) => problems)
    const failed = results.flatMap(({ failed }) => failed ?? [])

    return (
        <>
            {!!problems.length && (
                <ul className='-mx-3 mt-2'>
                    {problems.map(({ title, text, path }) => (
                        <li key={`${path} ${title} ${text}`}>
                            <Link href={path} className='block rounded-md px-3 py-2 hover:bg-login-600'>
                                <StateText state='bad' title={title} text={text} />
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
            {!problems.length && (
                <p className='mt-2 text-login-200'>
                    {failed.length
                        ? 'Nothing urgent in what could be checked.'
                        : 'Nothing critical in websites, servers, apps, disks, backups, addresses, ports, certificates, images or leaked keys.'}
                </p>
            )}
            {!!failed.length && <p className='mt-2 text-login'>Could not check {failed.join(', ')}.</p>}
        </>
    )
}
