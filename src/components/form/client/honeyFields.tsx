'use client'

import Example from '@components/form/example'
import Section from '@components/form/section'
import useFields from '@components/form/useFields'
import { Input, Select, Textarea } from 'uibee/components'

export default function HoneyFields({ defaultValues }: { defaultValues?: GetHoneyProps }) {
    const { set, input, select } = useFields({
        service: defaultValues?.service,
        page: defaultValues?.page,
        language: defaultValues?.language ?? 'en',
        text: defaultValues?.text && JSON.stringify(JSON.parse(defaultValues.text), null, 4)
    })

    return (
        <Section id='content'>
            {!defaultValues && <Example onClick={() => set(sampleHoney)} />}
            <Input {...input('page')} label='Page' required />
            <Input {...input('service')} label='Service' required />
            <Select
                {...select('language')}
                label='Language'
                options={[
                    { label: 'English', value: 'en' },
                    { label: 'Norwegian', value: 'no' }
                ]}
                required
            />
            <Textarea {...input('text')} label='Text (JSON)' type='json' required />
        </Section>
    )
}

const sampleHoney = {
    service: 'beehive',
    page: '/albums',
    language: 'en',
    text: JSON.stringify({ title: 'Albums', description: 'Discover our collection of albums featuring our events.' }, null, 4)
}
