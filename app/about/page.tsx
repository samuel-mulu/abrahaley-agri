import { Metadata } from 'next'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import AboutHeroSection from '@/components/sections/about-page/hero'
import WhoWeAreSection from '@/components/sections/about-page/who-we-are'
import StorySection from '@/components/sections/about-page/story'
import MissionVisionSection from '@/components/sections/about-page/mission-vision'
import ValuesSection from '@/components/sections/about-page/values'
import WhyChooseSection from '@/components/sections/about-page/why-choose'
import ImpactSection from '@/components/sections/about-page/impact'
import PeopleSection from '@/components/sections/about-page/people'
import CommunitySection from '@/components/sections/about-page/community'
import CircularEconomySection from '@/components/sections/about-page/circular-economy'
import EthiopiaSection from '@/components/sections/about-page/ethiopia'
import QualitySection from '@/components/sections/about-page/quality'
import GallerySection from '@/components/sections/about-page/gallery'
import CTASection from '@/components/sections/cta'

export const metadata: Metadata = {
  title: 'About Abrahaley Agriculture - Our Story & Mission',
  description: 'Learn about Abrahaley Agriculture, our sustainable farming practices, community impact, and commitment to quality Ethiopian agricultural exports since 2013.',
  keywords: 'Ethiopian agriculture, sustainable farming, fair trade, community development, agricultural exports',
  openGraph: {
    title: 'About Abrahaley Agriculture',
    description: 'Discover our mission, values, and impact in Ethiopian agriculture',
    type: 'website',
  },
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHeroSection />
        <WhoWeAreSection />
        <StorySection />
        <MissionVisionSection />
        <ValuesSection />
        <WhyChooseSection />
        <ImpactSection />
        <PeopleSection />
        <CommunitySection />
        <CircularEconomySection />
        <EthiopiaSection />
        <QualitySection />
        <GallerySection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
