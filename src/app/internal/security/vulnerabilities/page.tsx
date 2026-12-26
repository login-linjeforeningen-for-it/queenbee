import { Suspense } from 'react'
import { Spinner } from 'uibee/components'
import PlatformPage from '@components/platform/platformPage'
import RowList from '@components/platform/rowList'
import Vulnerabilities from '@components/platform/vulnerabilities'

export const dynamic = 'force-dynamic'

export default function Page() {
    return (
        <PlatformPage title='Vulnerabilities' text='Known security holes in our apps, and in the images they run in.'>
            <section className='panel'>
                <h2 className='section-title'>Packages</h2>
                <Suspense fallback={<Spinner />}>
                    <Vulnerabilities />
                </Suspense>
            </section>
            <RowList demo kind='images' title='Images' empty='No images found.' />
        </PlatformPage>
    )
}
