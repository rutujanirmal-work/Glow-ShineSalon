// Version 3, "Warm Sand" (Glow & Shine, unisex studio).
// Only the navbar and hero load up front; every section below the fold
// downloads its code and renders when the visitor scrolls near it.
import { lazy } from 'react'
import LazySection from '../common/components/LazySection'
import { SECTION_IDS } from '../common/constants/siteInfo'
import HeroPhotobooth from './components/HeroPhotobooth'
import V3Navbar from './components/V3Navbar'

const LookbookWall = lazy(() => import('./components/LookbookWall'))
const BeforeAfterSplit = lazy(() => import('./components/BeforeAfterSplit'))
const StylistBench = lazy(() => import('./components/StylistBench'))
const BookingReceipt = lazy(() => import('./components/BookingReceipt'))
const FloorPlan = lazy(() => import('./components/FloorPlan'))
const WhosComing = lazy(() => import('./components/WhosComing'))
const WhatTouchesYou = lazy(() => import('./components/WhatTouchesYou'))
const FeedbackPile = lazy(() => import('./components/FeedbackPile'))
const VisitMap = lazy(() => import('./components/VisitMap'))

function LandingV3() {
  return (
    <>
      <V3Navbar />
      <main>
        <HeroPhotobooth />
        <LazySection id={SECTION_IDS.services} space="min-h-[1500px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <LookbookWall />
        </LazySection>
        <LazySection id={SECTION_IDS.transformations} space="min-h-[1250px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <BeforeAfterSplit />
        </LazySection>
        <LazySection id={SECTION_IDS.artists} space="min-h-[1050px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <StylistBench />
        </LazySection>
        <LazySection id={SECTION_IDS.booking} space="min-h-[1150px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <BookingReceipt />
        </LazySection>
        <LazySection id={SECTION_IDS.ambience} space="min-h-[900px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <FloorPlan />
        </LazySection>
        <LazySection id={SECTION_IDS.packages} space="min-h-[1300px] lg:min-h-[560px]">
          <WhosComing />
        </LazySection>
        <LazySection id={SECTION_IDS.standards} space="min-h-[1350px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <WhatTouchesYou />
        </LazySection>
        <LazySection id={SECTION_IDS.reviews} space="min-h-[1100px] lg:h-svh lg:min-h-[600px] lg:max-h-[860px]">
          <FeedbackPile />
        </LazySection>
        <LazySection id={SECTION_IDS.visit} space="min-h-[1300px] lg:min-h-[1100px]">
          <VisitMap />
        </LazySection>
      </main>
    </>
  )
}

export default LandingV3
