import FormPage from '@components/form/formPage'
import { createHoney, updateHoney } from '@components/form/actions/honeys'
import HoneyFields from '@components/form/client/honeyFields'
import getHoney from '@utils/api/workerbee/honey/get'

export default function Page({ params }: { params: Promise<{ slug: string; id?: string[] }> }) {
    return (
        <FormPage params={params} name='honey' path='honey' load={getHoney} create={createHoney} update={updateHoney}>
            {(_, values) => <HoneyFields defaultValues={values} />}
        </FormPage>
    )
}
