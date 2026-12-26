import JobFields from '../client/jobFields'
import { discordOptions, imageOptions, toOptions } from '../options'
import getTypes from '@utils/api/workerbee/jobs/getTypes'
import getAllOrganizations from '@utils/api/workerbee/organizations/getAllOrganizations'

export default async function JobForm({ defaultValues, type }: { defaultValues?: GetJobProps; type: 'create' | 'update' }) {
    const [images, organizations, jobTypes, discord] = await Promise.all([
        imageOptions('jobs'),
        getAllOrganizations(),
        getTypes(),
        discordOptions()
    ])

    return (
        <JobFields
            {...discord}
            type={type}
            defaultValues={defaultValues}
            organizations={toOptions(organizations)}
            jobTypes={toOptions(typeof jobTypes === 'string' ? jobTypes : jobTypes.job_types)}
            defaultImages={images}
        />
    )
}
