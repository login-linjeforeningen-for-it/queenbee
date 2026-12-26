import { Alert } from 'uibee/components'

export default function Unavailable({ result, name, tool }: { result: unknown; name: string; tool?: string }) {
    if (result) return null
    if (result === undefined) return <p className='text-login-200'>Not connected yet: {name}.</p>
    return (
        <Alert>
            Could not load {name}. {tool ? `Look in ${tool} instead.` : 'Try again in a few minutes.'}
        </Alert>
    )
}
