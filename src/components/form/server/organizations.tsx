import OrganizationFields from '../client/organizationFields'
import { imageOptions } from '../options'

export default async function OrganizationForm({ defaultValues }: { defaultValues?: GetOrganizationProps }) {
    return <OrganizationFields defaultValues={defaultValues} defaultImages={await imageOptions('organizations')} />
}
