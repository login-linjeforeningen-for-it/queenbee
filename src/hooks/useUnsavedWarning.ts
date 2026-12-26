import { useEffect, useRef, type RefObject } from 'react'

const question = 'Leave without saving? Your changes will be lost.'

function read(form: HTMLFormElement) {
    return JSON.stringify([...new FormData(form)].filter(([key]) => !key.startsWith('$ACTION')))
}

export default function useUnsavedWarning(formRef: RefObject<HTMLFormElement | null>) {
    const initial = useRef<string | null>(null)

    useEffect(() => {
        const form = formRef.current
        if (!form) return

        const remember = () => {
            initial.current ??= read(form)
        }
        const isDirty = () => initial.current !== null && initial.current !== read(form)

        function onLinkClick(e: MouseEvent) {
            const link = (e.target as Element).closest('a')
            if (!link || link.target === '_blank' || link.pathname === location.pathname || !isDirty()) return
            if (!confirm(question)) {
                e.preventDefault()
                e.stopPropagation()
            }
        }

        function onTraverse(e: NavigateEvent) {
            if (e.navigationType !== 'traverse' || !e.cancelable || !isDirty()) return
            if (!confirm(question)) e.preventDefault()
        }

        function onUnload(e: BeforeUnloadEvent) {
            if (isDirty()) e.preventDefault()
        }

        form.addEventListener('pointerdown', remember, true)
        form.addEventListener('focusin', remember)
        document.addEventListener('click', onLinkClick, true)
        window.addEventListener('beforeunload', onUnload)
        window.navigation?.addEventListener('navigate', onTraverse)

        return () => {
            form.removeEventListener('pointerdown', remember, true)
            form.removeEventListener('focusin', remember)
            document.removeEventListener('click', onLinkClick, true)
            window.removeEventListener('beforeunload', onUnload)
            window.navigation?.removeEventListener('navigate', onTraverse)
        }
    }, [formRef])
}
