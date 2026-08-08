// Components
import { RevealView } from '@/components/reveal_view/reveal_view'

// Messages
import { TMessages } from '@/messages/en'

export type PCapabilitiesView = {
    copy: TMessages['capabilities']
}

export function CapabilitiesView({ copy }: PCapabilitiesView) {
    return (
        <section className='section-shell'>
            <div className='section-inner'>
                <RevealView>
                    <h2 className='section-title'>{copy.title}</h2>

                    <p className='section-lead'>{copy.lead}</p>
                </RevealView>

                <ul className='mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2'>
                    {copy.items.map((item, index) => (
                        <RevealView key={item.index} delay={index * 0.06}>
                            <li className='text-center sm:text-left'>
                                <p className='font-display text-xs tracking-[0.28em] text-accent'>{item.index}</p>

                                <h3 className='mt-3 font-display text-xl font-semibold text-foreground'>{item.title}</h3>

                                <p className='mt-2 text-base leading-relaxed text-muted'>{item.body}</p>
                            </li>
                        </RevealView>
                    ))}
                </ul>
            </div>
        </section>
    )
}
