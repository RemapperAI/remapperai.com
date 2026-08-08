// Components
import { RevealView } from '@/components/reveal_view/reveal_view'

// Messages
import { TMessages } from '@/messages/en'

export type PHowItWorksView = {
    copy: TMessages['how']
}

export function HowItWorksView({ copy }: PHowItWorksView) {
    return (
        <section className='section-shell'>
            <div className='section-inner'>
                <RevealView>
                    <h2 className='section-title'>{copy.title}</h2>

                    <p className='section-lead'>{copy.lead}</p>
                </RevealView>

                <div className='relative mt-14'>
                    <div aria-hidden='true' className='absolute bottom-6 left-1/2 top-6 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-accent/35 to-transparent' />

                    <ol className='relative space-y-0'>
                        {copy.steps.map((step, index) => (
                            <RevealView key={step.title} delay={index * 0.08}>
                                <li className='relative flex flex-col items-center py-8 text-center'>
                                    <span className='relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-[#050507]/90 font-display text-sm tracking-[0.12em] text-accent backdrop-blur-sm'>{String(index + 1).padStart(2, '0')}</span>

                                    <h3 className='mt-5 font-display text-xl font-semibold text-foreground'>{step.title}</h3>

                                    <p className='mt-2 max-w-[32ch] text-base leading-relaxed text-muted'>{step.body}</p>
                                </li>
                            </RevealView>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}
