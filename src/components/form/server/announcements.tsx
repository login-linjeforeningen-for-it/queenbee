import AnnouncementFields from '../client/announcementFields'
import { discordOptions } from '../options'

export default async function AnnouncementForm({ defaultValues }: { defaultValues?: GetAnnouncementProps }) {
    return (
        <div className='grid gap-8 lg:grid-cols-2'>
            <AnnouncementFields {...await discordOptions()} defaultValues={defaultValues} />
        </div>
    )
}
