'use server'

import { getWrapper } from '@utils/apiWrapper'
import listQuery from '@utils/api/listQuery'

export default async function getAnnouncements(params: GetParamsProps = {}): Promise<GetAnnouncementsProps | string> {
    return await getWrapper({
        path: `announcements?${listQuery(params)}&includePlaceholders=true`,
        service: 'bot'
    })
}
