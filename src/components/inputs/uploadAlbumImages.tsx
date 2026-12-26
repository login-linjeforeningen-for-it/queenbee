'use client'

import { Loader, Upload } from 'lucide-react'
import { useState } from 'react'
import { Button, FileInput, toast } from 'uibee/components'
import compressAlbums from '@utils/api/workerbee/albums/compressAlbums'
import getShareURLs from '@utils/api/workerbee/albums/getShareURLs'

async function uploadImage(file: File, { url, headers }: ShareURLResponse) {
    const response = await fetch(url, {
        method: 'PUT',
        headers: Object.entries(headers).map(([key, value]) => [key, Array.isArray(value) ? value[0] : value] as [string, string]),
        body: file
    })
    if (!response.ok) throw new Error(response.statusText)
}

export default function UploadAlbumImages({ albumId }: { albumId: number }) {
    const [files, setFiles] = useState<File[]>([])
    const [isUploading, setIsUploading] = useState(false)

    async function upload() {
        setIsUploading(true)
        try {
            const targets = await getShareURLs(
                albumId,
                files.map(({ name, type }) => ({ filename: name, type }))
            )
            if (typeof targets === 'string') {
                toast.error(targets.replace(/^Error: /, ''))
                return
            }

            const results = await Promise.allSettled(files.map((file, i) => uploadImage(file, targets[i])))
            const failed = files.filter((_, i) => results[i].status === 'rejected').map(({ name }) => name)
            if (failed.length) {
                toast.error(`Could not upload ${failed.join(', ')}`)
                return
            }

            compressAlbums()
            window.location.reload()
        } finally {
            setIsUploading(false)
        }
    }

    return (
        <div className='flex flex-col gap-3 sm:flex-row sm:items-end'>
            <FileInput name='images' label='Add images' accept='image/*' multiple onChange={setFiles} className='flex-1' />
            <Button
                disabled={isUploading || files.length === 0}
                text={isUploading ? 'Uploading…' : `Upload${files.length ? ` ${files.length}` : ''}`}
                icon={isUploading ? <Loader className='animate-spin' /> : <Upload />}
                onClick={upload}
                className='h-11'
            />
        </div>
    )
}
