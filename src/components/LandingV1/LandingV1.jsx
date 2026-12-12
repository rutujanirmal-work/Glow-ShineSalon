// Version 1, "Luxury Noir" (Glow & Shine Salon, for her).
// Only the navbar and hero load up front; every section below the fold
// downloads its code and renders when the visitor scrolls near it.
import { lazy } from 'react'
import LazySection from '../common/components/LazySection'
import { SECTION_IDS } from '../common/constants/siteInfo'
import HeroGlowMirror from './components/HeroGlowMirror'
import V1Navbar from './components/V1Navbar'

const ServiceAtelier = lazy(() => import('./components/ServiceAtelier'))
const RevealStudio = lazy(() => import('./components/RevealStudio'))
const ArtistsDeck = lazy(() => import('./components/ArtistsDeck'))
const ReserveChair = lazy(() => import('./components/ReserveChair'))
const StepInside = lazy(() => import('./components/StepInside'))
const InvitationSuite = lazy(() => import('./components/InvitationSuite'))
const CleanPromise = lazy(() => import('./components/CleanPromise'))
const GuestMessages = lazy(() => import('./components/GuestMessages'))
const VisitUs = lazy(() => import('./components/VisitUs'))

function LandingV1() {
  return (
    <>
      <V1Navbar />
      <main>
        <HeroGlowMirror />
        <LazySection id={SECTION_IDS.services} space="min-h-[1500px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <ServiceAtelier />
        </LazySection>
        <LazySection id={SECTION_IDS.transformations} space="min-h-[1180px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <RevealStudio />
        </LazySection>
        <LazySection id={SECTION_IDS.artists} space="min-h-[1540px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <ArtistsDeck />
        </LazySection>
        <LazySection id={SECTION_IDS.booking} space="min-h-[1070px] lg:h-svh lg:min-h-[560px] lg:max-h-[860px]">
          <ReserveChair />
        </LazySection>
        <LazySection id={SECTION_IDS.ambience} space="min-h-[800px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <StepInside />
        </LazySection>
        <LazySection id={SECTION_IDS.packages} space="min-h-[920px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <InvitationSuite />
        </LazySection>
        <LazySection id={SECTION_IDS.standards} space="min-h-[1300px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <CleanPromise />
        </LazySection>
        <LazySection id={SECTION_IDS.reviews} space="min-h-[1360px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <GuestMessages />
        </LazySection>
        <LazySection id={SECTION_IDS.visit} space="min-h-[1300px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <VisitUs />
        </LazySection>
      </main>
    </>
  )
}

export default LandingV1
