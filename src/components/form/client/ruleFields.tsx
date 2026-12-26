'use client'

import Example from '@components/form/example'
import Section from '@components/form/section'
import useFields from '@components/form/useFields'
import { Input, Textarea } from 'uibee/components'

export default function RuleFields({ defaultValues }: { defaultValues?: GetRuleProps }) {
    const { set, input } = useFields({
        name_no: defaultValues?.name_no,
        name_en: defaultValues?.name_en,
        description_no: defaultValues?.description_no,
        description_en: defaultValues?.description_en
    })

    return (
        <Section id='content'>
            {!defaultValues && <Example onClick={() => set(sampleRule)} />}
            <Input {...input('name_no')} label='Name (Norwegian)' required />
            <Input {...input('name_en')} label='Name (English)' required />
            <Textarea {...input('description_no')} label='Description (Norwegian)' type='markdown' required />
            <Textarea {...input('description_en')} label='Description (English)' type='markdown' required />
        </Section>
    )
}

const sampleRule = {
    name_no: '📋 Deltakerretningslinjer',
    name_en: '📋 Participant Guidelines',
    description_no: `✨ Vennligst følg disse retningslinjene under arrangementet:
- Møt opp til avtalt tid ⏰  
- Respekter andre deltakere og arrangører 🤝  
- Følg sikkerhetsinstruksjoner ⚠️  
- Hold området ryddig 🧹  
- Still spørsmål ✅`,
    description_en: `✨ Please follow these guidelines during the event:  
- Arrive on time ⏰  
- Respect other participants and organizers 🤝  
- Follow safety instructions ⚠️  
- Keep the area tidy 🧹  
- Ask questions ✅`
}
