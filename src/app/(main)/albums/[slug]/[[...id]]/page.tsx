import FormPage from '@components/form/formPage'
import { createAlbum, updateAlbum } from '@components/form/actions/albums'
import AlbumForm from '@components/form/server/albums'
import getAlbum from '@utils/api/workerbee/albums/getAlbum'

export default function Page({ params }: { params: Promise<{ slug: string; id?: string[] }> }) {
    return (
        <FormPage
            params={params}
            name='album'
            path='albums'
            load={getAlbum}
            create={createAlbum}
            update={updateAlbum}
            customRedirect='images'
        >
            {(type, values) => <AlbumForm type={type} defaultValues={values} />}
        </FormPage>
    )
}
