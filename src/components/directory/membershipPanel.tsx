'use client'

import { useState, type ReactNode } from 'react'
import { Alert, Button, ConfirmPopup, Modal, toast } from 'uibee/components'
import {
    AKTIV_GROUP,
    COMMITTEE_GROUPS,
    REMOVE_ONLY_GROUPS,
    ROLE_GROUPS,
    expandRemoval,
    isAddable,
    isRemovable,
    withAktivOnAdd
} from '@utils/api/authentik/orgGroups'
import { addMember, removeMember, type MembershipResult } from '@utils/api/authentik/setMembership'

type MembershipPanelProps = {
    pk: number
    name: string
    groups: string[]
}

type Step = { label: string; ready: boolean; body: ReactNode }

const externalItems = [
    {
        label: '1Password',
        onboard: 'Added the member to the relevant 1Password vaults.',
        offboard: 'Removed the member from every 1Password vault.'
    },
    {
        label: 'Discord role',
        onboard: 'Assigned the member their Discord roles.',
        offboard: 'Removed the member from their Discord roles.'
    },
    {
        label: 'Other non-SSO apps',
        onboard: 'Handled access to any other non-SSO apps the member uses.',
        offboard: 'Revoked access to any other non-SSO apps the member used.'
    }
]

const focusStep = (element: HTMLDivElement | null) => element?.focus()

function GroupList({
    label,
    groups,
    busy,
    onRemove
}: {
    label: string
    groups: string[]
    busy: boolean
    onRemove: (group: string) => void
}) {
    return (
        <div>
            <h3 className='text-sm text-login-200'>{label}</h3>
            {groups.length === 0 && <p className='flex min-h-11 items-center'>None</p>}
            <ul>
                {groups.map((group) => (
                    <li key={group} className='flex min-h-11 items-center justify-between gap-3'>
                        {group}
                        <button
                            type='button'
                            aria-label={`Remove from ${group}`}
                            disabled={busy}
                            onClick={() => onRemove(group)}
                            className='h-9 rounded-md bg-login-500 px-3 text-sm font-medium hover:bg-login-400 disabled:opacity-50 pointer-coarse:h-11'
                        >
                            Remove
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default function MembershipPanel({ pk, name, groups }: MembershipPanelProps) {
    const [flow, setFlow] = useState<'onboard' | 'offboard' | null>(null)
    const [step, setStep] = useState(0)
    const [ticked, setTicked] = useState<string[]>([])
    const [removing, setRemoving] = useState<string | null>(null)
    const [busy, setBusy] = useState(false)

    const current = groups.filter(isRemovable)
    const selected = ticked.filter(isAddable)

    function start(next: 'onboard' | 'offboard') {
        setTicked([])
        setStep(0)
        setFlow(next)
    }

    async function run(action: Promise<MembershipResult[]>, message: string) {
        setBusy(true)
        try {
            const failed = (await action).filter((result) => !result.ok).map((result) => result.group)
            if (failed.length > 0) {
                toast.error(`Failed for: ${failed.join(', ')}`)
                return
            }
            setFlow(null)
            toast.success(message)
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Membership update failed')
        } finally {
            setBusy(false)
        }
    }

    function removeGroup(group: string) {
        setRemoving(null)
        run(removeMember(pk, [group]), `Removed from ${expandRemoval(current, [group]).join(', ')}`)
    }

    function confirmFlow() {
        if (flow === 'onboard') run(addMember(pk, selected), `Onboarded ${name}`)
        else run(removeMember(pk, current), `Offboarded ${name}`)
    }

    const alsoRemoved = removing ? expandRemoval(current, [removing]).filter((group) => group !== removing) : []
    const removalNotes = [
        alsoRemoved.length > 0 && `This is the last committee, so ${name} is also removed from ${alsoRemoved.join(', ')}.`,
        removing && REMOVE_ONLY_GROUPS.includes(removing) && `${removing} can only be added back in Authentik.`
    ]

    const checkRow = (label: string, text?: string) => (
        <label key={label} className='flex min-h-11 cursor-pointer items-center gap-3 rounded-md bg-panel px-3 py-2 hover:bg-login-600'>
            <input
                type='checkbox'
                checked={ticked.includes(label)}
                onChange={(e) => setTicked(e.target.checked ? [...ticked, label] : ticked.filter((item) => item !== label))}
                className='size-5 shrink-0 accent-login'
            />
            <span className='min-w-0'>
                {label}
                {text && <span className='block text-sm text-login-200'>{text}</span>}
            </span>
        </label>
    )

    const external: Step = {
        label: 'External access',
        ready: externalItems.every((item) => ticked.includes(item.label)),
        body: (
            <div className='flex flex-col gap-2'>
                <p className='mb-1 text-login-100'>QueenBee cannot change these. Do them by hand, then tick each one to continue.</p>
                {externalItems.map((item) => checkRow(item.label, flow ? item[flow] : ''))}
            </div>
        )
    }

    const review = (verb: string, names: string[]) => (
        <div>
            <p className='text-login-200'>
                {name} will be {verb}:
            </p>
            <p>{names.join(', ')}</p>
        </div>
    )

    const steps: Step[] =
        flow === 'onboard'
            ? [
                  {
                      label: 'Groups',
                      ready: selected.length > 0,
                      body: (
                          <>
                              {[['Committees', COMMITTEE_GROUPS] as const, ['Roles', ROLE_GROUPS] as const].map(([label, options]) => (
                                  <fieldset key={label}>
                                      <legend className='mb-2 text-sm text-login-200'>{label}</legend>
                                      <div className='grid grid-cols-2 gap-2'>{options.map((group) => checkRow(group))}</div>
                                  </fieldset>
                              ))}
                              <p className='text-sm text-login-200'>Everyone in a committee is also added to Aktiv.</p>
                          </>
                      )
                  },
                  external,
                  { label: 'Review', ready: true, body: review('added to', withAktivOnAdd(selected)) }
              ]
            : [
                  { label: 'Review', ready: true, body: review('removed from', current) },
                  external,
                  {
                      label: 'Confirm',
                      ready: true,
                      body: (
                          <Alert variant='warning'>
                              Remove {name} from {current.join(', ')}? This does not turn off the account.
                          </Alert>
                      )
                  }
              ]
    const isLast = step === steps.length - 1

    return (
        <section className='panel'>
            <div className='flex flex-wrap items-center justify-between gap-3'>
                <div>
                    <h2 className='section-title'>Membership</h2>
                    <p className='text-login-200'>{current.includes(AKTIV_GROUP) ? 'In the Aktiv group' : 'Not in the Aktiv group'}</p>
                </div>
                {current.length === 0 ? (
                    <Button text='Onboard' className='h-11' disabled={busy} onClick={() => start('onboard')} />
                ) : (
                    <Button
                        text='Offboard'
                        variant='secondary'
                        className='h-11 text-red-400!'
                        disabled={busy}
                        onClick={() => start('offboard')}
                    />
                )}
            </div>

            <div className='mt-5 grid gap-x-10 gap-y-5 md:grid-cols-2'>
                <GroupList
                    label='Committees'
                    groups={COMMITTEE_GROUPS.filter((group) => current.includes(group))}
                    busy={busy}
                    onRemove={setRemoving}
                />
                <GroupList
                    label='Roles'
                    groups={current.filter((group) => group !== AKTIV_GROUP && !COMMITTEE_GROUPS.includes(group))}
                    busy={busy}
                    onRemove={setRemoving}
                />
            </div>

            <ConfirmPopup
                isOpen={removing !== null}
                header={`Remove ${name} from ${removing}?`}
                description={removalNotes.filter(Boolean).join(' ')}
                confirmText='Remove'
                variant='danger'
                onConfirm={() => removing && removeGroup(removing)}
                onCancel={() => setRemoving(null)}
            />

            <Modal
                isOpen={flow !== null}
                onClose={() => setFlow(null)}
                title={`${flow === 'onboard' ? 'Onboard' : 'Offboard'} ${name}`}
                footer={
                    <div className='flex justify-end gap-2'>
                        <Button
                            text={step === 0 ? 'Cancel' : 'Back'}
                            variant='secondary'
                            className='h-11'
                            disabled={busy}
                            onClick={() => (step === 0 ? setFlow(null) : setStep(step - 1))}
                        />
                        <Button
                            text={isLast ? (flow === 'onboard' ? 'Confirm' : 'Offboard') : 'Next'}
                            variant={isLast && flow === 'offboard' ? 'danger' : 'primary'}
                            className='h-11'
                            disabled={busy || !steps[step].ready}
                            onClick={() => (isLast ? confirmFlow() : setStep(step + 1))}
                        />
                    </div>
                }
            >
                <div
                    key={step}
                    ref={focusStep}
                    tabIndex={-1}
                    className='-m-2 flex max-h-[calc(100dvh-13rem)] flex-col gap-4 overflow-y-auto p-2 outline-none!'
                >
                    <p className='text-sm text-login-200'>
                        Step {step + 1} of {steps.length}: {steps[step].label}
                    </p>
                    {steps[step].body}
                </div>
            </Modal>
        </section>
    )
}
