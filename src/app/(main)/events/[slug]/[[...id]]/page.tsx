import FormPage from '@components/form/formPage'
import { createEvent, updateEvent } from '@components/form/actions/events'
import EventForm from '@components/form/server/events'
import getEvent from '@utils/api/workerbee/events/getEvent'

export default function Page({ params }: { params: Promise<{ slug: string; id?: string[] }> }) {
    return (
        <FormPage params={params} name='event' path='events' load={getEvent} create={createEvent} update={updateEvent}>
            {(type, values) => <EventForm defaultValues={values} type={type} />}
        </FormPage>
    )
}
