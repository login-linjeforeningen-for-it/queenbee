import { useState } from 'react'
import { toast } from 'uibee/components'
import postImage from '@utils/api/workerbee/images/postImage'
import config from '@config'

export default function useImages(type: ImagePaths, defaultImages: Option[], onUpload: (name: string) => void) {
    const [images, setImages] = useState(defaultImages)

    async function upload(file: File) {
        toast.info(`Uploading ${file.name}…`)
        const result = await postImage(type, file).catch((error) => String(error))
        if (typeof result === 'string') {
            toast.error(`Image upload failed: ${result.replace(/^Error: /, '')}`, 8000)
            return
        }

        toast.success(`Uploaded ${result.name}`)
        const uploaded = { label: result.name, value: result.name, image: `${config.url.cdn}/${result.image}` }
        setImages((current) => [...current.filter(({ value }) => value !== result.name), uploaded])
        onUpload(result.name)
    }

    return { images, upload }
}
