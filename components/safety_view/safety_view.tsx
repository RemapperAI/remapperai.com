// Components
import { RevealView } from '@/components/reveal_view/reveal_view'

// Messages
import { TMessages } from '@/messages/en'

export type PSafetyView = {
    copy: TMessages['safety']
}

export function SafetyView({ copy }: PSafetyView) {
    return (
        <section className='section-shell'>
            <div className='section-inner'>
                <RevealView>
                    <div className='mx-auto max-w-xl border-y border-line py-12 text-center'>
                        <h2 className='section-title'>{copy.title}</h2>

                        <p className='section-lead'>{copy.body}</p>
                    </div>
                </RevealView>
            </div>
        </section>
    )
}
