export default function Meter({ percent, high }: { percent: number; high: boolean }) {
    return (
        <div aria-hidden className='h-2 overflow-hidden rounded-full bg-login-500'>
            <div className={`h-full ${high ? 'bg-red-400' : 'bg-login'}`} style={{ width: `${percent}%` }} />
        </div>
    )
}
