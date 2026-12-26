import getCertificate from './getCertificate'

export const warnDays = 21
const hosts = [
    'login.no',
    'queenbee.login.no',
    'workerbee.login.no',
    'bot.login.no',
    'forms.login.no',
    'forms-api.login.no',
    'studentbee.login.no',
    'studentbee-api.login.no',
    'wiki.login.no',
    'cdn.login.no',
    'authentik.login.no',
    'vault.login.no',
    'zammad.login.no'
]

export default async function getCertificates() {
    const found = await Promise.all(hosts.map(getCertificate))
    return found
        .map(({ host, expires }) => ({ host, days: expires ? Math.floor((expires.getTime() - Date.now()) / 86400000) : -1 }))
        .sort((a, b) => a.days - b.days)
}
