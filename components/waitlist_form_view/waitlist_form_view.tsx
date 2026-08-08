'use client'

// React
import { ChangeEvent, FormEvent, useCallback, useState } from 'react'

// Motion
import { m, useReducedMotion } from 'motion/react'

// Messages
import { TMessages } from '@/messages/en'

export type PWaitlistFormView = {
    copy: TMessages['waitlist']
    storeLine: string
    className?: string
    idPrefix?: string
}

// prettier-ignore
type TFormStatus =
    | 'idle'
    | 'loading'
    | 'success'
    | 'error'

export function WaitlistFormView({ copy, storeLine, className = '', idPrefix = 'waitlist' }: PWaitlistFormView) {
    const [email, setEmail] = useState('')
    const [honeypot, setHoneypot] = useState('')
    const [status, setStatus] = useState<TFormStatus>('idle')
    const [message, setMessage] = useState<string>()
    const reduceMotion = useReducedMotion()

    const handleEmailChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
        setEmail(event.currentTarget.value)
    }, [])

    const handleHoneypotChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
        setHoneypot(event.currentTarget.value)
    }, [])

    const handleSubmit = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault()

            if (status === 'loading' || status === 'success') {
                return
            }

            setStatus('loading')
            setMessage(undefined)

            try {
                const response = await fetch('/api/waitlist.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email,
                        website: honeypot,
                    }),
                })

                const data = (await response.json().catch(() => null)) as { error?: string } | null

                if (!response.ok) {
                    const nextMessage = data?.error === 'invalid_email' ? copy.invalidEmail : copy.error
                    setStatus('error')
                    setMessage(nextMessage)
                    return
                }

                setStatus('success')
                setMessage(copy.success)
                setEmail('')
            } catch {
                setStatus('error')
                setMessage(copy.error)
            }
        },
        [copy.error, copy.invalidEmail, copy.success, email, honeypot, status],
    )

    const isSuccess = status === 'success'

    return (
        <div className={className}>
            {isSuccess ? (
                <m.p className='font-display text-lg text-accent sm:text-xl' initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} role='status'>
                    {copy.success}
                </m.p>
            ) : (
                <form onSubmit={handleSubmit} className='flex w-full flex-col gap-3 sm:flex-row sm:items-stretch' noValidate>
                    <label className='sr-only' htmlFor={`${idPrefix}-email`}>
                        Email
                    </label>

                    <input id={`${idPrefix}-email`} name='email' type='email' autoComplete='email' inputMode='email' required value={email} onChange={handleEmailChange} placeholder={copy.placeholder} disabled={status === 'loading'} className='min-h-12 w-full flex-1 border-b border-line bg-transparent px-1 py-3 text-base text-foreground outline-none transition-[border-color] placeholder:text-muted/70 focus:border-accent disabled:opacity-60 sm:min-w-[240px]' />

                    <input name='website' type='text' tabIndex={-1} autoComplete='off' value={honeypot} onChange={handleHoneypotChange} className='hidden' aria-hidden='true' />

                    <button type='submit' disabled={status === 'loading'} className='min-h-12 shrink-0 bg-accent px-6 text-sm font-semibold tracking-wide text-[#041018] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70 sm:px-8'>
                        {status === 'loading' ? copy.submitting : copy.submit}
                    </button>
                </form>
            )}

            {message && status === 'error' && (
                <p className='mt-3 text-sm text-red-400' role='alert'>
                    {message}
                </p>
            )}

            <p className='mt-4 text-sm text-muted'>{storeLine}</p>
        </div>
    )
}
