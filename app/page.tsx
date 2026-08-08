// Components
import { CapabilitiesView } from '@/components/capabilities_view/capabilities_view'
import { HeroView } from '@/components/hero_view/hero_view'
import { HowItWorksView } from '@/components/how_it_works_view/how_it_works_view'
import { MotionProvider } from '@/components/motion_provider/motion_provider'
import { PageAtmosphereView } from '@/components/page_atmosphere_view/page_atmosphere_view'
import { SafetyView } from '@/components/safety_view/safety_view'
import { ScrollSceneView } from '@/components/scroll_scene_view/scroll_scene_view'
import { SiteFooterView } from '@/components/site_footer_view/site_footer_view'
import { WaitlistRepriseView } from '@/components/waitlist_reprise_view/waitlist_reprise_view'

// Messages
import { getMessages } from '@/messages'

export default function HomePage() {
    const messages = getMessages()

    return (
        <MotionProvider>
            <PageAtmosphereView />

            <ScrollSceneView />

            <main className='relative z-10 flex min-h-full flex-col'>
                <HeroView brand={messages.brand} copy={messages.hero} waitlist={messages.waitlist} />

                <CapabilitiesView copy={messages.capabilities} />

                <HowItWorksView copy={messages.how} />

                <SafetyView copy={messages.safety} />

                <WaitlistRepriseView title={messages.reprise.title} lead={messages.reprise.lead} waitlist={messages.waitlist} storeLine={messages.hero.store} />

                <SiteFooterView copy={messages.footer} />
            </main>
        </MotionProvider>
    )
}
