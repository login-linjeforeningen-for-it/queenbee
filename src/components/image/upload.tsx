import React, { useState } from 'react'
import UploadPopup from './popup'
import { UploadIcon } from 'lucide-react'

type UploadProps = {
    handleFile: (file: File) => void
    showTag?: boolean
}

export default function Upload({ handleFile, showTag }: UploadProps) {
    const [file, setFile] = useState<File | null>(null)
    const inputRef = React.useRef<HTMLInputElement>(null)

    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const selectedFile = e.target.files?.[0]
        if (!selectedFile) return
        setFile(selectedFile)
    }

    function handleClose() {
        setFile(null)
        if (inputRef.current) {
            inputRef.current.value = ''
        }
    }

    return (
        <>
            <label
                className='col-span-full mb-4 flex h-11 w-fit cursor-pointer items-center gap-2 rounded-md bg-login-500 px-4 text-sm font-medium
                    text-login-50 select-none hover:bg-login-400 focus-within:outline-2 focus-within:outline-offset-2
                    focus-within:outline-login'
            >
                <input ref={inputRef} type='file' accept='image/*' onChange={handleFileChange} className='sr-only' />
                <UploadIcon className='size-4.5' />
                Upload image
            </label>
            {file && <UploadPopup onCloseAction={handleClose} file={file} handleFileAction={handleFile} showTag={showTag} />}
        </>
    )
}
