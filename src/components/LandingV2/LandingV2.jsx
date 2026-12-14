// Version 2, "Studio White" (Glow & Shine, men's grooming).
// Only the navbar and hero load up front; every section below the fold
// downloads its code and renders when the visitor scrolls near it.
import { lazy } from 'react'
import LazySection from '../common/components/LazySection'
import { SECTION_IDS } from '../common/constants/siteInfo'
import HeroSharpLine from './components/HeroSharpLine'
import V2Navbar from './components/V2Navbar'

const MenuBoard = lazy(() => import('./components/MenuBoard'))
const CutTimeline = lazy(() => import('./components/CutTimeline'))
const BarberRoster = lazy(() => import('./components/BarberRoster'))
const ChairSchedule = lazy(() => import('./components/ChairSchedule'))
const FiveSenses = lazy(() => import('./components/FiveSenses'))
const PunchCards = lazy(() => import('./components/PunchCards'))
const FreshKit = lazy(() => import('./components/FreshKit'))
const MirrorReviews = lazy(() => import('./components/MirrorReviews'))
const VisitStudio = lazy(() => import('./components/VisitStudio'))

function LandingV2() {
  return (
    <>
      <V2Navbar />
      <main>
        <HeroSharpLine />
        <LazySection id={SECTION_IDS.services} space="min-h-[1090px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <MenuBoard />
        </LazySection>
        <LazySection id={SECTION_IDS.transformations} space="min-h-[1200px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <CutTimeline />
        </LazySection>
        <LazySection id={SECTION_IDS.artists} space="min-h-[1280px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <BarberRoster />
        </LazySection>
        <LazySection id={SECTION_IDS.booking} space="min-h-[1450px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <ChairSchedule />
        </LazySection>
        <LazySection id={SECTION_IDS.ambience} space="min-h-[760px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <FiveSenses />
        </LazySection>
        <LazySection id={SECTION_IDS.packages} space="min-h-[1780px] md:min-h-[760px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <PunchCards />
        </LazySection>
        <LazySection id={SECTION_IDS.standards} space="min-h-[820px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <FreshKit />
        </LazySection>
        <LazySection id={SECTION_IDS.reviews} space="min-h-[1120px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <MirrorReviews />
        </LazySection>
      </main>
      <LazySection id={SECTION_IDS.visit} space="min-h-[1320px] lg:min-h-[1000px]">
        <VisitStudio />
      </LazySection>
    </>
  )
}

export default LandingV2
