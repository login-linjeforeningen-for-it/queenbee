import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import FormWrapper, { type FormAction } from './wrapper'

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

    const values = id && (await load(Number(id[0])))
    if (typeof values === 'string' || (id && !Object.keys(values ?? {}).length)) notFound()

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
