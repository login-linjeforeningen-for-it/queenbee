import FormPage from '@components/form/formPage'
import { createLocation, updateLocation } from '@components/form/actions/locations'
import LocationFields from '@components/form/client/locationFields'
import getLocation from '@utils/api/workerbee/locations/getLocation'

export default function Page({ params }: { params: Promise<{ slug: string; id?: string[] }> }) {
    return (
        <FormPage params={params} name='location' path='locations' load={getLocation} create={createLocation} update={updateLocation}>
            {(_, values) => <LocationFields defaultValues={values} />}
        </FormPage>
    )
}
