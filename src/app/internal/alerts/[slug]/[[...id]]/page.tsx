import FormPage from '@components/form/formPage'
import { createAlert, updateAlert } from '@components/form/actions/alerts'
import AlertFields from '@components/form/client/alertFields'
import getAlert from '@utils/api/workerbee/alerts/getAlert'

export default function Page({ params }: { params: Promise<{ slug: string; id?: string[] }> }) {
    return (
        <FormPage params={params} name='alert' path='internal/alerts' load={getAlert} create={createAlert} update={updateAlert}>
            {(_, values) => <AlertFields defaultValues={values} />}
        </FormPage>
    )
}
