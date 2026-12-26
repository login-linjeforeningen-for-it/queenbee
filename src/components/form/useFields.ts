import { useState, type ChangeEvent } from 'react'

export default function useFields<T extends object>(initial: T) {
    const [values, setValues] = useState(initial)

    function set(next: Partial<T> | ((current: T) => Partial<T>)) {
        setValues((current) => ({ ...current, ...(typeof next === 'function' ? next(current) : next) }))
    }

    function input(name: keyof T & string) {
        return {
            name,
            value: (values[name] ?? '') as string | number,
            onChange: ({ target }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                set({ [name]: target.type === 'number' && target.value ? Number(target.value) : target.value } as Partial<T>)
        }
    }

    function select(name: keyof T & string) {
        return {
            name,
            value: (values[name] || '') as string | number,
            onChange: (value: string | number | null) => set({ [name]: value } as Partial<T>)
        }
    }

    return { values, set, input, select }
}
