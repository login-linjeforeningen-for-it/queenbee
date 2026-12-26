import { notFound } from 'next/navigation'
import pages from '@components/platform/pages'
import PlatformPage from '@components/platform/platformPage'
import RowList from '@components/platform/rowList'

export default async function Page({ params }: { params: Promise<{ page: string[] }> }) {
    const path = (await params).page.join('/')
    if (!Object.hasOwn(pages, path)) notFound()
    const { title, text, sections } = pages[path]

    return (
        <PlatformPage title={title} text={text} demo>
            {sections.map((section) => (
                <RowList key={section.kind} {...section} />
            ))}
        </PlatformPage>
    )
}
