import AlbumFields from '../client/albumFields'
import getAllEvents from '@utils/api/workerbee/events/getAllEvents'

export default async function AlbumForm({ defaultValues, type }: { defaultValues?: GetAlbumProps; type: 'create' | 'update' }) {
    const events = await getAllEvents()
    const options = Array.isArray(events)
        ? events.map(({ id, name_en, time_start }) => ({ label: `${name_en} | ${time_start.split('T')[0]}`, value: id }))
        : []

    return <AlbumFields defaultValues={defaultValues} type={type} events={options} />
}
