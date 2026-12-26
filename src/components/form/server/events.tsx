import EventFields from '../client/eventFields'
import { discordOptions, imageOptions, toOptions } from '../options'
import getAudiences from '@utils/api/workerbee/events/getAudiences'
import getCategories from '@utils/api/workerbee/events/getCategories'
import getTimeTypes from '@utils/api/workerbee/events/getTimeTypes'
import getAllLocations from '@utils/api/workerbee/locations/getAllLocations'
import getAllOrganizations from '@utils/api/workerbee/organizations/getAllOrganizations'
import getAllRules from '@utils/api/workerbee/rules/getAllRules'

const timeTypeLabels: Record<string, string> = {
    default: 'Start and end time',
    no_end: 'No end time',
    whole_day: 'Whole day',
    tbd: 'Time not decided'
}

export default async function EventForm({ defaultValues, type }: { defaultValues?: GetEventProps; type: 'create' | 'update' }) {
    const [images, categories, organizations, rules, locations, audiences, timeTypes, discord] = await Promise.all([
        imageOptions('events'),
        getCategories(),
        getAllOrganizations(),
        getAllRules(),
        getAllLocations(),
        getAudiences(),
        getTimeTypes(),
        discordOptions()
    ])

    return (
        <EventFields
            {...discord}
            defaultValues={defaultValues}
            defaultImages={images}
            categories={toOptions(typeof categories === 'string' ? categories : categories.categories)}
            organizations={toOptions(organizations)}
            rules={toOptions(rules)}
            locations={toOptions(locations).map((location) => ({ ...location, label: `${location.name_en} | ${location.type}` }))}
            audiences={toOptions(typeof audiences === 'string' ? audiences : audiences.audiences)}
            timeTypes={Array.isArray(timeTypes) ? timeTypes.map((value) => ({ label: timeTypeLabels[value] ?? value, value })) : []}
            type={type}
        />
    )
}
