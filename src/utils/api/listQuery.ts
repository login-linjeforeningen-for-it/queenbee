export default function listQuery({ search, limit, offset, orderBy, sort, historical, type }: GetParamsProps) {
    const params = Object.entries({ search, limit, offset, order_by: orderBy, sort, historical, type })
    return new URLSearchParams(params.flatMap(([key, value]) => (value ? [[key, String(value)]] : []))).toString()
}
