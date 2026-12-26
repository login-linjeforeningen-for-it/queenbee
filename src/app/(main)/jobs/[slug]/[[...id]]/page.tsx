import FormPage from '@components/form/formPage'
import { createJob, updateJob } from '@components/form/actions/jobs'
import JobForm from '@components/form/server/jobs'
import getJob from '@utils/api/workerbee/jobs/getJob'

export default function Page({ params }: { params: Promise<{ slug: string; id?: string[] }> }) {
    return (
        <FormPage params={params} name='job' path='jobs' load={getJob} create={createJob} update={updateJob}>
            {(type, values) => <JobForm type={type} defaultValues={values} />}
        </FormPage>
    )
}
