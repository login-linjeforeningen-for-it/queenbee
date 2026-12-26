'use client'

import Example from '@components/form/example'
import Section from '@components/form/section'
import useFields from '@components/form/useFields'
import useImages from '@components/form/useImages'
import Upload from '@components/image/upload'
import { Input, Select, Textarea } from 'uibee/components'

type OrganizationFieldsProps = {
    defaultValues?: GetOrganizationProps
    defaultImages: Option[]
}

export default function OrganizationFields({ defaultValues, defaultImages }: OrganizationFieldsProps) {
    const { set, input, select } = useFields({
        name_no: defaultValues?.name_no,
        name_en: defaultValues?.name_en,
        description_no: defaultValues?.description_no,
        description_en: defaultValues?.description_en,
        link_homepage: defaultValues?.link_homepage,
        link_linkedin: defaultValues?.link_linkedin,
        link_facebook: defaultValues?.link_facebook,
        link_instagram: defaultValues?.link_instagram,
        logo: defaultValues?.logo
    })
    const { images, upload } = useImages('organizations', defaultImages, (name) => set(({ logo }) => ({ logo: logo || name })))

    return (
        <div className='flex flex-col gap-4'>
            {!defaultValues && <Example onClick={() => set(sampleOrganization)} />}
            <Section id='text' title='Text'>
                <Input {...input('name_no')} label='Name (Norwegian)' required />
                <Input {...input('name_en')} label='Name (English)' required />
                <Textarea {...input('description_no')} label='Description (Norwegian)' type='markdown' required />
                <Textarea {...input('description_en')} label='Description (English)' type='markdown' required />
            </Section>
            <Section id='links' title='Links'>
                <Input {...input('link_homepage')} label='Homepage link' required />
                <Input {...input('link_linkedin')} label='LinkedIn link' />
                <Input {...input('link_facebook')} label='Facebook link' />
                <Input {...input('link_instagram')} label='Instagram link' />
            </Section>
            <Section id='logo' title='Logo'>
                <Upload handleFile={upload} />
                <Select {...select('logo')} label='Organization logo' options={images} />
            </Section>
        </div>
    )
}

const sampleOrganization = {
    name_no: 'Login - Linjeforeningen for IT',
    name_en: 'Login - Student Organization for IT',
    description_no: `🎓 Login er linjeforeningen for IT- og teknologistudenter
        ved NTNU Gjøvik.  
- Arrangerer sosiale og faglige aktiviteter  
- Nettverksbygging med næringslivet  
- Støtte til studenter gjennom semesteret`,
    description_en: `🎓 Login is the student organization for IT and technology
        students at NTNU Gjøvik.  
- Organizes social and academic events  
- Networking opportunities with companies  
- Student support throughout the semester`,
    link_homepage: 'https://login.no/',
    link_linkedin: 'https://www.linkedin.com/company/login-student-organization/',
    link_facebook: 'https://www.facebook.com/loginlinjeforeningen',
    link_instagram: 'https://www.instagram.com/loginlinjeforeningen/',
    logo: 'tekkom_32.png'
}
