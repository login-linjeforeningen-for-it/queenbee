import FormPage from '@components/form/formPage'
import { createAnnouncement, updateAnnouncement } from '@components/form/actions/announcements'
import AnnouncementForm from '@components/form/server/announcements'
import getAnnouncement from '@utils/api/bot/announcements/getAnnouncement'

async function load(id: number) {
    const announcements = await getAnnouncement(id)
    return typeof announcements === 'string' ? announcements : announcements[0]
}

export default function Page({ params }: { params: Promise<{ slug: string; id?: string[] }> }) {
    return (
        <FormPage
            params={params}
            name='announcement'
            path='announcements'
            load={load}
            create={createAnnouncement}
            update={updateAnnouncement}
        >
            {(_, values) => <AnnouncementForm defaultValues={values} />}
        </FormPage>
    )
}
