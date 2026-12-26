import getOrgChart from '@utils/api/authentik/getOrgChart'
import OrgUnitPanel from '@components/orgChart/orgUnitPanel'

export const metadata = {
    title: 'Org chart · QueenBee'
}

export default async function Page() {
    const { activeCount, board, committees, fondet, hr } = await getOrgChart()
    const leads = new Map<number, string>()
    for (const { name, leaderPks } of committees) {
        for (const pk of leaderPks) leads.set(pk, [leads.get(pk), name].filter(Boolean).join(', '))
    }

    return (
        <div className='mx-auto flex max-w-360 flex-col gap-4'>
            <div className='mb-2'>
                <h1 className='page-title'>Org chart</h1>
                <p className='mt-1 text-login-200'>{activeCount} active members. A crown marks who leads each group.</p>
            </div>
            <OrgUnitPanel unit={board} title='Board' leads={leads} className='sm:grid-cols-2 xl:grid-cols-4' />
            <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
                {[...committees, fondet, hr].map((unit) => (
                    <OrgUnitPanel key={unit.name} unit={unit} />
                ))}
            </div>
        </div>
    )
}
