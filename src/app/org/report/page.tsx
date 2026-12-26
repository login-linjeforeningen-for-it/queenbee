import getMemberReport from '@utils/api/authentik/getMemberReport'
import Report from '@components/report/report'

export const metadata = {
    title: 'Member report · QueenBee'
}

export default async function Page() {
    return <Report report={await getMemberReport()} />
}
