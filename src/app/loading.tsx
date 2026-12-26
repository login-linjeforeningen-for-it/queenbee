import { Spinner } from 'uibee/components'

export default function Loading() {
    return (
        <div className='grid h-full place-items-center'>
            <Spinner size='lg' />
        </div>
    )
}
