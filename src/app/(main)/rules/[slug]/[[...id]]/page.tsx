import FormPage from '@components/form/formPage'
import { createRule, updateRule } from '@components/form/actions/rules'
import RuleFields from '@components/form/client/ruleFields'
import getRule from '@utils/api/workerbee/rules/getRule'

export default function Page({ params }: { params: Promise<{ slug: string; id?: string[] }> }) {
    return (
        <FormPage params={params} name='rule' path='rules' load={getRule} create={createRule} update={updateRule}>
            {(_, values) => <RuleFields defaultValues={values} />}
        </FormPage>
    )
}
