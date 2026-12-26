'use client'

import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Button } from 'uibee/components'

export default function BackButton({ pushURL, previous }: { pushURL: string; previous?: boolean }) {
    const router = useRouter()
    return (
        <Button
            icon={<ArrowLeft />}
            text='Back'
            variant='secondary'
            className='h-11'
            onClick={() => (previous && window.navigation?.canGoBack ? router.back() : router.push(pushURL))}
        />
    )
}
