import type { Database } from '@utils/api/platform/types'

const maxAge = 26 * 60 * 60 * 1000

export default function hasOldBackup({ lastBackup }: Database) {
    return Date.now() - new Date(lastBackup ?? 0).getTime() > maxAge
}
