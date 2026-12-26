function label(key: string) {
    const words = key.replace(/^announcement_|_id$/g, '').replaceAll('_', ' ')
    return words[0].toUpperCase() + words.slice(1)
}

export function getRequiredString(formData: FormData, key: string): string {
    const value = formData.get(key)
    if (value === null || value === '' || value === undefined) throw new Error(`${label(key)} is required`)
    return value as string
}

export function getOptionalString(formData: FormData, key: string): string | null {
    const value = formData.get(key)
    if (value === null || value === '' || value === undefined) return null
    return value as string
}

export function getRequiredNumber(formData: FormData, key: string): number {
    const value = formData.get(key)
    if (value === null || value === '' || value === undefined) throw new Error(`${label(key)} is required`)
    const num = Number(value)
    if (isNaN(num)) throw new Error(`${label(key)} must be a number`)
    return num
}

export function getOptionalNumber(formData: FormData, key: string): number | null {
    const value = formData.get(key)
    if (value === null || value === '' || value === undefined) return null
    const num = Number(value)
    return isNaN(num) ? null : num
}

export function getOptionalBoolean(formData: FormData, key: string): boolean | null {
    const value = formData.get(key)
    if (value === 'true' || value === 'on') return true
    return false
}

export function getRequiredDateTime(formData: FormData, dateKey: string, timeKey: string, defaultTime?: string): string {
    const date = formData.get(dateKey)
    const time = formData.get(timeKey) || defaultTime
    if (date && time) {
        return `${date}T${time}:00`
    }
    throw new Error(`${label(dateKey)} and time are required`)
}

export function getOptionalDateTime(formData: FormData, dateKey: string, timeKey: string, defaultTime?: string): string | null {
    const date = formData.get(dateKey)
    const time = formData.get(timeKey) || defaultTime
    if (date && time) {
        return `${date}T${time}:00`
    }
    return null
}

export function getRequiredDate(formData: FormData, key: string): string {
    const value = formData.get(key)
    if (value === null || value === '' || value === undefined) throw new Error(`${label(key)} is required`)
    return value as string
}

export function getOptionalArray(formData: FormData, key: string): string[] | null {
    const value = (formData.get(key) as string) || ''
    const array = value
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s !== '')
    return array.length > 0 ? array : null
}

export function getRequiredJSON(formData: FormData, key: string): object {
    const value = formData.get(key)
    if (value === null || value === '' || value === undefined) throw new Error(`${label(key)} is required`)
    try {
        return JSON.parse(value as string)
    } catch (error) {
        throw new Error(`${label(key)} must be valid JSON`, { cause: error })
    }
}
