import PlatformPage from '@components/platform/platformPage'
import config from '@config'

export default function Layout({ children }: { children: React.ReactNode }) {
    if (!config.url.platform) return <PlatformPage title='Not connected yet' text='Set PLATFORM_API_URL to turn this page on.' />
    return children
}
