import PlatformPage from '@components/platform/platformPage'
import RowList from '@components/platform/rowList'
import StateGrid from '@components/platform/stateGrid'
import getCertificates, { warnDays } from '@utils/getCertificates'
import getDnsChecks from '@utils/getDnsChecks'
import getSiteHeaders from '@utils/getSiteHeaders'

export const dynamic = 'force-dynamic'

export default async function Page() {
    const [checks, sites, certificates] = await Promise.all([getDnsChecks(), getSiteHeaders(), getCertificates()])

    return (
        <PlatformPage title='Domains' text='What protects login.no, and what is about to expire.'>
            <section className='panel'>
                <h2 className='section-title'>Email and DNS</h2>
                <StateGrid items={checks.map(({ name, fine, text }) => ({ state: fine ? 'good' : 'warning', title: name, text }))} />
            </section>
            <section className='panel'>
                <h2 className='section-title'>Websites</h2>
                <StateGrid
                    items={sites.map(({ site, missing }) => ({
                        state: missing?.length === 0 ? 'good' : 'warning',
                        title: site,
                        text: !missing ? 'No answer' : missing.length ? `Missing: ${missing.join(', ')}` : 'Protects its visitors'
                    }))}
                />
            </section>
            <RowList demo kind='dns' title='Addresses' empty='Every address answers.' />
            <section className='panel'>
                <h2 className='section-title'>Certificates</h2>
                <StateGrid
                    items={certificates.map(({ host, days }) => ({
                        state: days < warnDays ? 'bad' : 'good',
                        title: host,
                        text: days < 0 ? 'No valid certificate' : `${days} days left`
                    }))}
                />
            </section>
        </PlatformPage>
    )
}
