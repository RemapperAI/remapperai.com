// Messages
import { TMessages } from '@/messages/en'

export type PSiteFooterView = {
    copy: TMessages['footer']
}

export function SiteFooterView({ copy }: PSiteFooterView) {
    const year = new Date().getFullYear()
    const copyright = copy.copyright.replace('{year}', String(year))

    return (
        <footer className='border-t border-line px-5 py-8 sm:px-8'>
            <div className='mx-auto max-w-3xl text-center text-sm text-muted'>
                <p>{copyright}</p>
            </div>
        </footer>
    )
}
