import { Suspense } from 'react'
import { Spinner } from 'uibee/components'
import Attention from '@components/platform/attention'
import PlatformPage from '@components/platform/platformPage'
import RowLink from '@components/platform/rowLink'
import Status from '@components/platform/status'

const tools = [
    ['SigNoz', 'Logs and metrics, needs VPN', 'https://signoz.login.no'],
    ['Argo CD', 'What runs, needs VPN', 'https://argocd.login.no'],
    ['Wazuh', 'Security events, needs VPN', 'https://wazuh.login.no'],
    ['Proxmox', 'Virtual machines, needs VPN', 'https://pve.login.no'],
    ['TrueNAS', 'Storage, needs VPN', 'https://truenas.login.no'],
    ['Authentik', 'Users and groups', 'https://authentik.login.no'],
    ['Vault', 'Shared passwords', 'https://vault.login.no'],
    ['Zammad', 'Support tickets', 'https://zammad.login.no'],
    ['GitHub', 'Source code', 'https://github.login.no'],
    ['Issues', 'What we are working on', 'https://issues.login.no'],
    ['Wiki', 'Guides and documentation', 'https://wiki.login.no']
]

export default function Page() {
    return (
        <PlatformPage title='Platform' demo>
            <section className='panel'>
                <h2 className='section-title'>Needs attention now</h2>
                <Suspense fallback={<Spinner />}>
                    <Attention />
                </Suspense>
            </section>
            <section className='panel'>
                <h2 className='section-title'>Status</h2>
                <Suspense fallback={<Spinner />}>
                    <Status />
                </Suspense>
            </section>
            <section className='panel'>
                <h2 className='section-title'>Tools</h2>
                <ul className='-mx-3 mt-2 grid sm:grid-cols-2 xl:grid-cols-3'>
                    {tools.map(([name, use, url]) => (
                        <RowLink key={url} href={url}>
                            <span className='block font-medium'>{name}</span>
                            <span className='block text-sm text-login-200'>{use}</span>
                        </RowLink>
                    ))}
                </ul>
            </section>
        </PlatformPage>
    )
}
