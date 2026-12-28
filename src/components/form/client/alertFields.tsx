'use client'

import Example from '@components/form/example'
import Section from '@components/form/section'
import useFields from '@components/form/useFields'
import { Input, Textarea } from 'uibee/components'

export default function AlertFields({ defaultValues }: { defaultValues?: GetAlertProps }) {
    const { set, input } = useFields({
        title_no: defaultValues?.title_no,
        title_en: defaultValues?.title_en,
        description_no: defaultValues?.description_no,
        description_en: defaultValues?.description_en,
        service: defaultValues?.service,
        page: defaultValues?.page
    })

    return (
        <Section id='content'>
            {!defaultValues && <Example onClick={() => set(sampleAlert)} />}
            <Input {...input('title_no')} label='Title (Norwegian)' required />
            <Input {...input('title_en')} label='Title (English)' required />
            <Textarea {...input('description_no')} label='Description (Norwegian)' type='markdown' required />
            <Textarea {...input('description_en')} label='Description (English)' type='markdown' required />
            <Input {...input('service')} label='Service' description='For example beehive.' required />
            <Input {...input('page')} label='Page' description='For example / or /events.' required />
        </Section>
    )
}

const sampleAlert = {
    title_no: 'Vedlikehold pågår',
    title_en: 'Maintenance in progress',
    description_no: 'Vi utfører vedlikehold på systemet vårt. Tjenesten vil være utilgjengelig i omtrent 30 minutter.',
    description_en: 'We are performing maintenance on our system. The service will be unavailable for approximately 30 minutes.',
    service: 'beehive',
    page: '/'
}
