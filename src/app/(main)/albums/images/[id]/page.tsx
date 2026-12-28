import Album from '@components/album/album'
import { missing } from '@components/form/formPage'
import UploadAlbumImages from '@components/inputs/uploadAlbumImages'
import BackButton from '@components/navigation/back'
import Unavailable from '@components/platform/unavailable'
import getAlbum from '@utils/api/workerbee/albums/getAlbum'
import { notFound } from 'next/navigation'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const album = await getAlbum(Number(id))
    if (typeof album === 'string') {
        if (missing.includes(album)) notFound()
        return <Unavailable result={null} name='this album' />
    }
    if (!album.id) notFound()

    return (
        <div className='flex flex-col gap-4 pb-8'>
            <BackButton pushURL={`/albums/update/${album.id}`} />
            <h1 className='page-title'>{album.name_no}</h1>
            <UploadAlbumImages albumId={album.id} />
            {album.images && <Album id={album.id} defaultImages={album.images} />}
        </div>
    )
}
