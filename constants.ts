import packageInfo from './package.json'

const { env } = process

const config = {
    platformDemo: env.PLATFORM_DEMO === 'true',
    url: {
        platform: env.PLATFORM_API_URL,
        cdn: env.CDN_URL || 'https://cdn.login.no',
        authentik: env.AUTHENTIK_URL || 'https://authentik.login.no',
        api: env.WORKERBEE_API_URL || 'https://workerbee.login.no/api/v2',
        bot: env.TEKKOM_BOT_API_URL || 'https://bot.login.no/api',
        anthias: env.ANTHIAS_URL || 'http://10.53.90.224',
    },
    anthias: {
        user: env.ANTHIAS_USER,
        password: env.ANTHIAS_PASSWORD,
    },
    authPath: {
        login:    '/api/auth/login',
        callback: '/api/auth/callback',
        token:    '/api/auth/token',
        logout:   '/api/auth/logout',
    },
    authentik: {
        client: {
            id: env.AUTHENTIK_CLIENT_ID,
            secret: env.AUTHENTIK_CLIENT_SECRET,
        },
        url: {
            auth: `${env.AUTHENTIK_URL}/application/o/authorize/`,
            userinfo: `${env.AUTHENTIK_URL}/application/o/userinfo/`,
            token: `${env.AUTHENTIK_URL}/application/o/token/`,
        },
        token: env.AUTHENTIK_API_TOKEN,
    },
    version: packageInfo.version,
}

export default config
