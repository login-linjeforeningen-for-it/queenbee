'use client'

import config from '@config'
import deleteAlbumImage from '@utils/api/workerbee/albums/deleteAlbumImage'
import putCoverImage from '@utils/api/workerbee/albums/putCoverImage'
import { Star, Trash2 } from 'lucide-react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Button, ConfirmPopup, Pagination, SearchInput, toast } from 'uibee/components'

const pageSize = 15

function getDisplayName(filename: string) {
    return filename.replace(/^(cover)?img_[^_]*_/, '')
}

export default function Album({ id, defaultImages }: { id: number; defaultImages: string[] }) {
    const searchParams = useSearchParams()
    const [images, setImages] = useState(defaultImages)
    const [pendingDelete, setPendingDelete] = useState<string | null>(null)

    const page = Number(searchParams.get('page')) || 1
    const search = (searchParams.get('q') ?? '').toLowerCase()
    const found = images.filter((image) => image.toLowerCase().includes(search))

    async function confirmDelete() {
        if (!pendingDelete) return
        setPendingDelete(null)
        const response = await deleteAlbumImage(id, pendingDelete).catch(String)
        if (typeof response === 'string') {
            toast.error(`Could not delete the image. ${response.replace(/^Error: /, '')}`)
            return
        }
        setImages((current) => current.filter((image) => image !== pendingDelete))
        toast.success('Image deleted')
    }

    async function setCover(name: string) {
        const response = await putCoverImage(id, name).catch(String)
        if (typeof response === 'string') {
            toast.error(`Could not change the cover. ${response.replace(/^Error: /, '')}`)
            return
        }
        const cover = name.replace(/^img_/, 'coverimg_')
        setImages((current) => [cover, ...current.filter((image) => image !== name).map((image) => image.replace(/^coverimg_/, 'img_'))])
        toast.success('Cover changed')
    }

    return (
        <>
            <SearchInput />
            {found.length ? (
                <ul className='grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5'>
                    {found.slice((page - 1) * pageSize, page * pageSize).map((image) => {
                        const isCover = image.startsWith('coverimg_')
                        const name = getDisplayName(image)
                        return (
                            <li key={image} className='overflow-hidden rounded-lg bg-panel'>
                                <Image
                                    src={`${config.url.cdn}/albums/${id}/${image}`}
                                    width={300}
                                    height={200}
                                    alt={name}
                                    className='aspect-3/2 w-full object-cover'
                                />
                                <p className='truncate px-3 pt-2 text-sm text-login-100'>{name}</p>
                                <div className='flex items-center justify-between gap-2 p-2'>
                                    <Button
                                        variant='secondary'
                                        icon={<Star className={isCover ? 'fill-login text-login' : ''} />}
                                        text='Cover'
                                        label={isCover ? `${name} is the cover` : `Use ${name} as cover`}
                                        onClick={() => setCover(image)}
                                        disabled={isCover}
                                        className='h-11'
                                    />
                                    <Button
                                        variant='secondary'
                                        icon={<Trash2 />}
                                        label={`Delete ${name}`}
                                        onClick={() => setPendingDelete(image)}
                                        className='size-11'
                                    />
                                </div>
                            </li>
                        )
                    })}
                </ul>
            ) : (
                <p className='text-login-100'>{search ? 'No images match your search.' : 'No images yet. Add some above.'}</p>
            )}
            <Pagination totalRows={found.length} pageSize={pageSize} variant='modern' urlState />
            <ConfirmPopup
                isOpen={pendingDelete !== null}
                header={`Delete ${getDisplayName(pendingDelete ?? '')}?`}
                description='This cannot be undone.'
                confirmText='Delete'
                variant='danger'
                onConfirm={confirmDelete}
                onCancel={() => setPendingDelete(null)}
            />
        </>
    )
}
