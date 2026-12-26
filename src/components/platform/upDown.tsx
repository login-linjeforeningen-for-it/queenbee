import { CircleAlert, CircleCheck } from 'lucide-react'

export default function UpDown({ up }: { up: boolean }) {
    const Icon = up ? CircleCheck : CircleAlert

    return (
        <span className={`flex items-center gap-2 text-sm font-medium ${up ? 'text-green-400' : 'text-red-400'}`}>
            <Icon className='size-4 shrink-0' />
            {up ? 'Up' : 'Down'}
        </span>
    )
}
