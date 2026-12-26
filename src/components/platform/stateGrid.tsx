import StateText, { type StateTextProps } from './stateText'

export default function StateGrid({ items }: { items: StateTextProps[] }) {
    return (
        <ul className='mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2 xl:grid-cols-3'>
            {items.map((item) => (
                <li key={item.title}>
                    <StateText {...item} />
                </li>
            ))}
        </ul>
    )
}
