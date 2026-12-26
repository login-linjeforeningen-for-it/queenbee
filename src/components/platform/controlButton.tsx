'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'uibee/components'
import runControl from '@utils/api/platform/runControl'
import type { Control } from '@utils/api/platform/types'

type ControlButtonProps = Control & { text: string; done: string }

export default function ControlButton({ text, done, ...control }: ControlButtonProps) {
    const router = useRouter()
    const [pending, startTransition] = useTransition()

    function run() {
        startTransition(async () => {
            const worked = await runControl(control).catch(() => false)
            if (worked) toast.success(done)
            else toast.error('That did not work. Nothing was changed.')
            router.refresh()
        })
    }

    return (
        <button
            type='button'
            onClick={run}
            disabled={pending}
            className='h-9 shrink-0 rounded-md bg-login-500 px-3 text-sm font-medium hover:bg-login-400 disabled:opacity-50 pointer-coarse:h-11'
        >
            {pending ? 'Working…' : text}
        </button>
    )
}
