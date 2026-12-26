'use client'

import { useRef, useTransition, type FormEvent, type ReactNode } from 'react'
import { ArrowLeft, Save } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Button, toast } from 'uibee/components'
import useUnsavedWarning from '@hooks/useUnsavedWarning'

export type FormAction = (state: null, formData: FormData) => Promise<unknown>

type FormWrapperProps = {
    name: FormName
    path: string
    type: 'create' | 'update'
    id?: string
    formAction: FormAction
    customRedirect?: string
    children: ReactNode
}

export default function FormWrapper({ name, path, type, id, formAction, customRedirect, children }: FormWrapperProps) {
    const [pending, startTransition] = useTransition()
    const router = useRouter()
    const formRef = useRef<HTMLFormElement>(null)
    useUnsavedWarning(formRef)

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        startTransition(async () => {
            let result: string | { id?: number; announcementFailed?: boolean }
            try {
                result = (await formAction(null, formData)) as typeof result
            } catch {
                toast.error('Not saved. Log in again in a new tab, then try again here.')
                return
            }
            if (typeof result === 'string') {
                toast.error(result.replace(/^Error: /, ''))
                return
            }
            const saved = `${name[0].toUpperCase()}${name.slice(1)} ${type}d`
            if (result?.announcementFailed) toast.error(`${saved}, but the Discord announcement failed. Make it again under Announcements.`)
            else toast.success(saved)
            router.push(result?.id && customRedirect ? `/${path}/${customRedirect}/${result.id}` : `/${path}`)
        })
    }

    return (
        <div className='relative mx-auto flex max-w-360 flex-col gap-6'>
            <h1 className='page-title mr-30'>
                {type === 'create' ? 'New' : 'Edit'} {name}
            </h1>
            <form ref={formRef} onSubmit={submit} className='flex flex-col gap-4'>
                {id && <input type='hidden' name='id' value={id} />}
                {children}
                <div className='tall:sticky -bottom-6 z-30 -mx-4 -mb-6 flex items-center justify-between gap-3 bg-login-800 px-4 py-3 md:-bottom-8 md:-mx-8 md:-mb-8 md:px-8'>
                    <Button variant='secondary' icon={<ArrowLeft />} text='Back' path={`/${path}`} className='h-11' />
                    <Button
                        type='submit'
                        className='h-11'
                        icon={<Save />}
                        text={pending ? 'Saving…' : type === 'create' ? 'Create' : 'Save changes'}
                        disabled={pending}
                    />
                </div>
            </form>
        </div>
    )
}
