import { Button } from 'uibee/components'

export default function Example({ onClick }: { onClick: () => void }) {
    return (
        <div className='absolute top-0 right-0'>
            <Button variant='secondary' text='Example' onClick={onClick} className='h-11' />
        </div>
    )
}
