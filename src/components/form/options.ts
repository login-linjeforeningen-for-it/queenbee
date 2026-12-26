import getChannels from '@utils/api/bot/announcements/getChannels'
import getRoles from '@utils/api/bot/announcements/getRoles'
import getImages from '@utils/api/workerbee/images/getImages'
import config from '@config'

export function toOptions<T extends { id: number; name_en: string }>(items: T[] | string) {
    return Array.isArray(items) ? items.map((item) => ({ ...item, label: item.name_en, value: item.id })) : []
}

export async function imageOptions(type: ImagePaths) {
    const images = await getImages(type)
    return Array.isArray(images)
        ? images.map((image) => ({ label: image, value: image, image: `${config.url.cdn}/img/${type}/${image}` }))
        : []
}

export async function discordOptions() {
    const [roles, channels] = await Promise.all([getRoles(), getChannels()])
    return {
        roles: Array.isArray(roles) ? roles.map(({ name, id, color }) => ({ label: name, value: id, color })) : [],
        channels: Array.isArray(channels) ? channels.map(({ name, id }) => ({ label: name, value: id })) : []
    }
}
