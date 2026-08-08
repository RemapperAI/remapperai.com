export const en = {
    brand: 'RemapperAI',
    hero: {
        headline: 'Vehicle diagnostics and tuning, guided by AI',
        support: 'Diagnose, remap, code, and validate from one phone — with safety built in.',
        store: 'Coming soon on the App Store and Google Play',
        scrollHint: 'Scroll',
    },
    waitlist: {
        placeholder: 'you@email.com',
        submit: 'Notify me',
        submitting: 'Joining…',
        success: 'You’re on the list.',
        error: 'Something went wrong. Please try again.',
        invalidEmail: 'Enter a valid email address.',
    },
    capabilities: {
        title: 'Everything in one chat',
        lead: 'Four jobs. One conversation.',
        items: [
            {
                index: '01',
                title: 'Diagnostics',
                body: 'Read faults. Clear when you’re ready.',
            },
            {
                index: '02',
                title: 'Chip tuning',
                body: 'Read maps, edit with AI help, flash with confirmation.',
            },
            {
                index: '03',
                title: 'Variant coding',
                body: 'Ask for a change. Review the deltas. Apply safely.',
            },
            {
                index: '04',
                title: 'Live-data validation',
                body: 'After a flash, prove the tune on the road.',
            },
        ],
    },
    how: {
        title: 'Chat first. Tools second.',
        lead: 'A simple loop from question to confirmed write.',
        steps: [
            {
                title: 'Ask in plain language',
                body: 'Describe what you need — scan, remap, code, or validate.',
            },
            {
                title: 'RemapperAI runs the tools',
                body: 'Domain tools do the work. Progress stays visible in chat.',
            },
            {
                title: 'You confirm before writes',
                body: 'Nothing irreversible happens without an explicit yes.',
            },
        ],
    },
    safety: {
        title: 'Built for irreversible moments.',
        body: 'Stock backup, explicit confirmation, and a rollback path when it matters.',
    },
    reprise: {
        title: 'Get launch access.',
        lead: 'Join the waitlist and be first when RemapperAI ships.',
    },
    footer: {
        copyright: '© {year} RemapperAI. All rights reserved.',
    },
} as const

export type TMessages = typeof en
