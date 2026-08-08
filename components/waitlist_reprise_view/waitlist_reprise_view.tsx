// Components
import { RevealView } from '@/components/reveal_view/reveal_view'
import { WaitlistFormView } from '@/components/waitlist_form_view/waitlist_form_view'

// Messages
import { TMessages } from '@/messages/en'

export type PWaitlistRepriseView = {
    title: string
    lead: string
    waitlist: TMessages['waitlist']
    storeLine: string
}

export function WaitlistRepriseView({ title, lead, waitlist, storeLine }: PWaitlistRepriseView) {
    return (
        <section className='section-shell'>
            <div className='section-inner flex flex-col items-center text-center'>
                <RevealView>
                    <h2 className='section-title'>{title}</h2>

                    <p className='section-lead'>{lead}</p>
                </RevealView>

                <RevealView delay={0.08} className='mt-10 w-full max-w-xl'>
                    <WaitlistFormView copy={waitlist} storeLine={storeLine} idPrefix='reprise-waitlist' />
                </RevealView>
            </div>
        </section>
    )
}
