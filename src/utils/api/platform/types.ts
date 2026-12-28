export type Control = { kind: string; id: string; action: string }

export type Monitor = {
    id: string
    name: string
    state: 'up' | 'down'
    uptime: number
    time: number
    history: (number | null)[]
}

export type PlatformAlert = {
    id: string
    title: string
    text: string
    app: string
    severity: 'critical' | 'warning'
    state: 'firing' | 'muted' | 'resolved'
    since: string
}

export type Database = {
    id: string
    name: string
    size: string | null
    connections: number | null
    maxConnections: number | null
    lastBackup: string | null
    lastTest: string | null
    running: boolean
}

export type Traffic = {
    hours: { time: string; requests: number }[]
    apps: { name: string; requests: number; errors: number; time: number }[]
    names: string[]
    missing: { path: string; count: number }[]
}

export type Server = {
    id: string
    name: string
    use: string
    up: boolean
    cpu: number
    memory: number
    disk: number | null
    since: string | null
}

export type PlatformRow = {
    id: string
    title: string
    text: string
    state: 'good' | 'warning' | 'bad' | 'off'
    value?: string
    percent?: number
}

export type LogLine = {
    id: string
    time: string
    app: string
    level: 'error' | 'warning' | 'info'
    text: string
}
