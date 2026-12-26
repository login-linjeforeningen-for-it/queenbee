import { connect } from 'node:tls'

export default function getCertificate(host: string) {
    return new Promise<{ host: string; expires?: Date }>((resolve) => {
        const socket = connect({ host, port: 443, servername: host }, () => {
            resolve({ host, expires: new Date(socket.getPeerCertificate().valid_to) })
            socket.end()
        })
        socket.setTimeout(4000, () => {
            resolve({ host })
            socket.destroy()
        })
        socket.on('error', () => resolve({ host }))
    })
}
