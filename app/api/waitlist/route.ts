// Next
import { NextResponse } from 'next/server'

// Resend
import { Resend } from 'resend'

// Lib
import { isRateLimited } from '@/lib/rate_limit'
import { waitlistSchema } from '@/lib/waitlist_schema'

export const runtime = 'nodejs'

function getClientIp(request: Request): string {
    const forwarded = request.headers.get('x-forwarded-for')

    if (forwarded) {
        return forwarded.split(',')[0]?.trim() || 'unknown'
    }

    return request.headers.get('x-real-ip') || 'unknown'
}

function isDuplicateContactError(error: { message?: string; name?: string }): boolean {
    const message = `${error.name ?? ''} ${error.message ?? ''}`.toLowerCase()
    return message.includes('already') || message.includes('exists') || message.includes('duplicate')
}

export async function POST(request: Request) {
    const ip = getClientIp(request)

    if (isRateLimited(ip)) {
        return NextResponse.json({ error: 'rate_limited' }, { status: 429 })
    }

    let body: unknown

    try {
        body = await request.json()
    } catch {
        return NextResponse.json({ error: 'invalid_body' }, { status: 400 })
    }

    const parsed = waitlistSchema.safeParse(body)

    if (!parsed.success) {
        return NextResponse.json({ error: 'invalid_email' }, { status: 400 })
    }

    const { email, website } = parsed.data

    // Honeypot tripped — pretend success
    if (website && website.trim().length > 0) {
        return NextResponse.json({ ok: true })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const apiKey = process.env.RESEND_API_KEY
    const audienceId = process.env.WAITLIST_AUDIENCE_ID
    const notifyTo = process.env.WAITLIST_NOTIFY_TO
    const from = process.env.RESEND_FROM || 'RemapperAI <onboarding@resend.dev>'

    if (!apiKey) {
        if (process.env.NODE_ENV !== 'production') {
            console.info('[waitlist] RESEND_API_KEY missing — accepted locally:', normalizedEmail)
            return NextResponse.json({ ok: true, mode: 'dev' })
        }

        return NextResponse.json({ error: 'misconfigured' }, { status: 503 })
    }

    if (!audienceId && !notifyTo) {
        if (process.env.NODE_ENV !== 'production') {
            console.info('[waitlist] No audience/notify configured — accepted locally:', normalizedEmail)
            return NextResponse.json({ ok: true, mode: 'dev' })
        }

        return NextResponse.json({ error: 'misconfigured' }, { status: 503 })
    }

    const resend = new Resend(apiKey)

    try {
        if (audienceId) {
            const { error } = await resend.contacts.create({
                email: normalizedEmail,
                audienceId,
                unsubscribed: false,
            })

            if (error && !isDuplicateContactError(error)) {
                console.error('[waitlist] contacts.create failed', error)
                return NextResponse.json({ error: 'upstream' }, { status: 502 })
            }
        }

        if (notifyTo) {
            const { error } = await resend.emails.send({
                from,
                to: notifyTo,
                subject: 'RemapperAI waitlist signup',
                text: `New waitlist signup: ${normalizedEmail}`,
            })

            if (error) {
                console.error('[waitlist] notify email failed', error)

                if (!audienceId) {
                    return NextResponse.json({ error: 'upstream' }, { status: 502 })
                }
            }
        }

        return NextResponse.json({ ok: true })
    } catch (error) {
        console.error('[waitlist] unexpected error', error)
        return NextResponse.json({ error: 'upstream' }, { status: 502 })
    }
}
