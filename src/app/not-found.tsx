import Image from 'next/image'
import { Button } from 'uibee/components'

export default function NotFound() {
    return (
        <div className='grid h-full place-content-center justify-items-start gap-4'>
            <Image src='/images/notFound.gif' width={500} height={282} alt='' className='h-auto max-w-full rounded-lg' />
            <h1 className='page-title'>This page does not exist</h1>
            <p>Check the link, or bribe TekKom with pizza.</p>
            <Button text='Back to dashboard' path='/dashboard' className='h-11' />
        </div>
    )
}
