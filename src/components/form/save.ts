export default async function save<T>(send: () => Promise<T>) {
    try {
        return await send()
    } catch (error) {
        return error instanceof Error ? error.message : 'Unknown error'
    }
}
