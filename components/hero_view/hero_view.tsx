// Next
import Image from 'next/image'

// Components
import { HeroBackgroundView } from '@/components/hero_background_view/hero_background_view'
import { WaitlistFormView } from '@/components/waitlist_form_view/waitlist_form_view'

// Messages
import { TMessages } from '@/messages/en'

export type PHeroView = {
    brand: string
    copy: TMessages['hero']
    waitlist: TMessages['waitlist']
}

export function HeroView({ brand, copy, waitlist }: PHeroView) {
    return (
        <section className='relative flex min-h-[100svh] items-center justify-center px-5 py-20 sm:px-8 sm:py-24'>
            <HeroBackgroundView />

            <div className='relative z-10 flex w-full max-w-2xl flex-col items-center text-center'>
                <div className='hero-rise'>
                    <Image src='/logo.png' alt={brand} width={160} height={160} priority className='h-24 w-24 object-contain sm:h-32 sm:w-32 md:h-40 md:w-40' />
                </div>

                <p className='hero-rise hero-rise-delay-1 mt-5 font-display text-2xl font-semibold tracking-[0.04em] text-foreground sm:text-3xl'>{brand}</p>

                <h1 className='hero-rise hero-rise-delay-2 mt-6 max-w-[18ch] font-display text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-foreground sm:max-w-[22ch] sm:text-4xl md:text-[2.75rem]'>{copy.headline}</h1>

                <p className='hero-rise hero-rise-delay-3 mt-5 max-w-[38ch] text-base leading-relaxed text-muted sm:text-lg'>{copy.support}</p>

                <div className='hero-rise hero-rise-delay-4 mt-10 w-full max-w-xl'>
                    <WaitlistFormView copy={waitlist} storeLine={copy.store} idPrefix='hero-waitlist' />
                </div>

                <div className='hero-rise hero-rise-delay-5 motion-safe-only mt-14'>
                    <div className='scroll-hint flex flex-col items-center gap-2'>
                        <p className='text-xs uppercase tracking-[0.28em] text-muted/70'>{copy.scrollHint}</p>

                        <svg className='h-4 w-4 text-muted/70' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
                            <path d='M12 5v14M5 12l7 7 7-7' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    )
}
