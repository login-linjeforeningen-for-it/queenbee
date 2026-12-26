import { promises as dns } from 'node:dns'

const domain = 'login.no'

async function getText(host: string, start: string) {
    const records = await dns.resolveTxt(host).catch(() => [])
    return records.map((parts) => parts.join('')).find((record) => record.startsWith(start))
}

export default async function getDnsChecks() {
    const [spf, dkim, dmarc, caa, contact] = await Promise.all([
        getText(domain, 'v=spf1'),
        getText(`google._domainkey.${domain}`, 'v=DKIM1'),
        getText(`_dmarc.${domain}`, 'v=DMARC1'),
        dns.resolveCaa(domain).catch(() => []),
        fetch(`https://${domain}/.well-known/security.txt`, { cache: 'no-store', signal: AbortSignal.timeout(4000) })
            .then((response) => response.ok)
            .catch(() => false)
    ])
    const policy = dmarc?.match(/\bp=(\w+)/)?.[1]

    return [
        {
            name: 'SPF',
            fine: !!spf,
            text: spf ? 'Says which servers can send email as login.no.' : 'Anyone can claim to send email from our servers.'
        },
        { name: 'DKIM', fine: !!dkim, text: dkim ? 'Email from Google is signed.' : 'No signature for email from Google.' },
        {
            name: 'DMARC',
            fine: policy === 'reject' || policy === 'quarantine',
            text:
                policy === 'reject'
                    ? 'Fake email from login.no is rejected.'
                    : policy === 'quarantine'
                      ? 'Fake email from login.no goes to spam.'
                      : 'Fake email from login.no is let through.'
        },
        {
            name: 'CAA',
            fine: caa.length > 0,
            text: caa.length ? 'Only chosen companies can make certificates for us.' : 'Any company can make a certificate for login.no.'
        },
        {
            name: 'security.txt',
            fine: contact,
            text: contact ? 'People can see where to report security holes.' : 'Nothing tells people where to report security holes.'
        }
    ]
}
