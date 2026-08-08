// Next
import { Metadata, Viewport } from 'next'
import { DM_Sans, Syne } from 'next/font/google'

// Styles
import './globals.css'

const syne = Syne({
    variable: '--font-syne',
    subsets: ['latin'],
    display: 'swap',
})

const dmSans = DM_Sans({
    variable: '--font-dm-sans',
    subsets: ['latin'],
    display: 'swap',
})

const SITE_URL = 'https://www.remapperai.com'
const SITE_DESCRIPTION = 'Vehicle diagnostics and tuning, guided by AI. Diagnose, remap, code, and validate from one phone — with safety built in. Coming soon on the App Store and Google Play.'

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: 'RemapperAI',
        template: '%s · RemapperAI',
    },
    description: SITE_DESCRIPTION,
    applicationName: 'RemapperAI',
    alternates: {
        canonical: '/',
    },
    openGraph: {
        type: 'website',
        url: SITE_URL,
        siteName: 'RemapperAI',
        title: 'RemapperAI',
        description: SITE_DESCRIPTION,
        images: [
            {
                url: '/icon-512.png',
                width: 512,
                height: 512,
                alt: 'RemapperAI',
            },
        ],
    },
    twitter: {
        card: 'summary',
        title: 'RemapperAI',
        description: SITE_DESCRIPTION,
        images: ['/icon-512.png'],
    },
    icons: {
        icon: [{ url: '/favicon.png', type: 'image/png' }],
        apple: [{ url: '/icon-512.png' }],
    },
    robots: {
        index: true,
        follow: true,
    },
}

export const viewport: Viewport = {
    themeColor: '#050507',
    width: 'device-width',
    initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang='en' className={`${syne.variable} ${dmSans.variable} h-full antialiased`}>
            <body className='min-h-full bg-background font-sans text-foreground'>{children}</body>
        </html>
    )
}
