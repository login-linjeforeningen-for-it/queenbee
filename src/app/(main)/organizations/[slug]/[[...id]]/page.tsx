import FormPage from '@components/form/formPage'
import { createOrganization, updateOrganization } from '@components/form/actions/organizations'
import OrganizationForm from '@components/form/server/organizations'
import getOrganization from '@utils/api/workerbee/organizations/getOrganization'

export default function Page({ params }: { params: Promise<{ slug: string; id?: string[] }> }) {
    return (
        <FormPage
            params={params}
            name='organization'
            path='organizations'
            load={getOrganization}
            create={createOrganization}
            update={updateOrganization}
        >
            {(_, values) => <OrganizationForm defaultValues={values} />}
        </FormPage>
    )
}
