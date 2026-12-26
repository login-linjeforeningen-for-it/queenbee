import { revalidatePath } from 'next/cache'
import { Alert } from 'uibee/components'
import config from '@config'
import AssetCard, { type Asset } from '@components/tv/assetCard'

async function anthias(path: string, init?: RequestInit) {
    const auth = Buffer.from(`${config.anthias.user}:${config.anthias.password}`).toString('base64')
    const res = await fetch(`${config.url.anthias}/api/v2/assets${path}`, {
        ...init,
        headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
        cache: 'no-store',
        signal: AbortSignal.timeout(5000)
    })
    if (!res.ok) throw new Error(`Anthias responded ${res.status}`)
    return res.json()
}

async function show(formData: FormData) {
    'use server'
    const id = formData.get('id')
    const assets: Asset[] = await anthias('')
    if (!assets.some((asset) => asset.asset_id === id)) throw new Error('Unknown asset')
    await Promise.all(
        assets.map((asset) =>
            anthias(`/${asset.asset_id}`, {
                method: 'PATCH',
                body: JSON.stringify({ is_enabled: asset.asset_id === id })
            })
        )
    )
    revalidatePath('/tv')
}

async function edit(formData: FormData) {
    'use server'
    const id = formData.get('id')
    const assets: Asset[] = await anthias('')
    const asset = assets.find((asset) => asset.asset_id === id)
    if (!asset) throw new Error('Unknown asset')
    const name = String(formData.get('name')).trim()
    if (!name) throw new Error('Name is required')
    const changes: Partial<Asset> = { name }
    if (asset.mimetype === 'webpage') {
        const uri = new URL(String(formData.get('uri')))
        if (uri.protocol !== 'http:' && uri.protocol !== 'https:') throw new Error('URL must be http(s)')
        changes.uri = uri.href
    }
    await anthias(`/${asset.asset_id}`, { method: 'PATCH', body: JSON.stringify(changes) })
    revalidatePath('/tv')
}

export default async function Page() {
    let assets: Asset[] = []
    let failed = false
    try {
        assets = await anthias('')
    } catch (error) {
        console.error('Anthias', error)
        failed = true
    }

    return (
        <div className='flex flex-col gap-4'>
            <h1 className='page-title'>TV</h1>
            {failed && <Alert>Could not reach the TV. Reload the page, or tell TekKom if it keeps happening.</Alert>}
            {!failed && !assets.length && <p className='text-login-100'>There is nothing to show on the TV yet.</p>}
            <div className='flex flex-col gap-2 max-w-2xl'>
                {assets.map((asset) => (
                    <AssetCard key={asset.asset_id} asset={asset} show={show} edit={edit} />
                ))}
            </div>
        </div>
    )
}
