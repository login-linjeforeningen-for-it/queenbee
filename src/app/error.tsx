'use client'

import { Button } from 'uibee/components'

export default function Error({ retry }: { retry: () => void }) {
    return (
        <div className='grid h-full place-content-center justify-items-start gap-4'>
            <h1 className='page-title'>This page did not load</h1>
            <p>A service it needs is not answering. Try again in a moment.</p>
            <Button text='Try again' className='h-11' onClick={retry} />
        </div>
    )
}
