import { Hero } from '@/components/marketing/Hero'
import { Features } from '@/components/marketing/Features'
import { LiveDemo } from '@/components/marketing/LiveDemo'
import { StatsBar } from '@/components/marketing/StatsBar'
import { Pricing } from '@/components/marketing/Pricing'

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Features />
      <LiveDemo />
      <StatsBar />
      <Pricing />
    </>
  )
}
