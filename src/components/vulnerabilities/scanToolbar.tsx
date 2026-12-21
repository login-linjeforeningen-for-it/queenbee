import { Button, SearchInput, Toggle } from 'uibee/components'
import type { GetVulnerabilities } from '@utils/api/internal/vulnerabilities/get'
import type { PageClientProps, VulnerabilityPageState } from './types'
import type useExpandedImages from './useExpandedImages'
import useRunScan from './useRunScan'
import type useScanNotice from './useScanNotice'
import type useSortedImages from './useSortedImages'
import { getScoutUpdateNotice } from './helpers'
import { ExternalLink, LayoutGrid, LoaderCircle, Play, Rows3 } from 'lucide-react'

type Props = Pick<PageClientProps, 'runScanAction'> & {
    data: GetVulnerabilities | null
    isRefreshing: boolean
    notice: ReturnType<typeof useScanNotice>
    refresh: () => Promise<void>
    scanStatus: GetVulnerabilities['scanStatus']
    setPageState: React.Dispatch<React.SetStateAction<VulnerabilityPageState>>
    sorting: ReturnType<typeof useSortedImages>
    expansion: ReturnType<typeof useExpandedImages>
}

export default function ScanToolbar(props: Props) {
    const handleRunScan = useRunScan(props)

    return (
        <div className='flex items-center justify-between gap-3 py-3'>
            <div className='min-w-80 max-w-[28rem]'>
                <SearchInput />
            </div>
            <div className='flex shrink-0 items-center gap-2'>
                <div className='mr-2 hidden text-sm text-login-300 lg:block'>
                    Showing {props.sorting.images.length} of {props.data?.images.length || 0} images
                </div>
                {props.data && getScoutUpdateNotice(props.data.images) && (
                    <div
                        className='flex h-10 max-w-72 items-center gap-1.5 rounded-xl border border-login-100/10
                        bg-login-50/5 px-3 text-xs text-login-300'
                        title={getScoutUpdateNotice(props.data.images) || undefined}
                    >
                        <ExternalLink className='h-3.5 w-3.5 shrink-0 text-login-200' />
                        <span className='truncate'>{getScoutUpdateNotice(props.data.images)}</span>
                    </div>
                )}
                <Toggle
                    value={props.sorting.sortMode}
                    onChange={props.sorting.setSortMode}
                    left={{ value: 'impact', text: 'Impact' }}
                    right={{ value: 'alphabetical', text: 'A-Z' }}
                />
                <Toggle
                    value={props.expansion.areAllExpanded}
                    onChange={(next) => {
                        if (next !== props.expansion.areAllExpanded) {
                            props.expansion.toggleExpandAll()
                        }
                    }}
                    left={{
                        value: false,
                        icon: <Rows3 className='h-4.5 w-4.5' />,
                        label: 'Compact vulnerability list'
                    }}
                    right={{
                        value: true,
                        icon: <LayoutGrid className='h-4.5 w-4.5' />,
                        label: 'Expanded vulnerability cards'
                    }}
                />
                <Button
                    className='mr-0.5 py-4.5'
                    onClick={handleRunScan}
                    disabled={props.scanStatus.isRunning || props.isRefreshing}
                    text={props.scanStatus.isRunning ? 'Scanning…' : 'Run scan'}
                    icon={
                        props.scanStatus.isRunning || props.isRefreshing ? (
                            <LoaderCircle className='h-4 w-4 animate-spin' />
                        ) : (
                            <Play className='h-4 w-4' />
                        )
                    }
                />
            </div>
        </div>
    )
}
