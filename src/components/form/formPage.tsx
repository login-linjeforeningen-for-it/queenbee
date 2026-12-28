import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import Unavailable from '@components/platform/unavailable'
import FormWrapper, { type FormAction } from './wrapper'

export const missing = ['Error: no row found', 'Error: did not find document']

type FormPageProps<T> = {
    params: Promise<{ slug: string; id?: string[] }>
    name: FormName
    path: string
    load: (id: number) => Promise<T | string>
    create: FormAction
    update: FormAction
    customRedirect?: string
    children: (type: 'create' | 'update', values?: T) => ReactNode
}

export default async function FormPage<T>({ params, name, path, load, create, update, customRedirect, children }: FormPageProps<T>) {
    const { slug, id } = await params
    if (slug !== 'create' && (slug !== 'update' || !id)) notFound()
    if (id && !/^\d+$/.test(id[0])) notFound()

    const values = id && (await load(Number(id[0])))
    if (typeof values === 'string') {
        if (missing.includes(values)) notFound()
        return <Unavailable result={null} name={`this ${name}`} />
    }
    if (id && !Object.keys(values ?? {}).length) notFound()

    return (
        <FormWrapper
            name={name}
            path={path}
            type={slug}
            id={slug === 'update' ? id?.[0] : undefined}
            formAction={slug === 'create' ? create : update}
            customRedirect={slug === 'create' ? customRedirect : undefined}
        >
            {children(slug, values)}
        </FormWrapper>
    )
}
