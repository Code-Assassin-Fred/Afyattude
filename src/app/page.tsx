import Hero from '@/sections/Hero'
import VideoSection from '@/sections/VideoSection'
import WhyChoose from '@/sections/WhyChoose'
import OurApproach from '@/sections/OurApproach'
import WhyChooseUs from '@/sections/WhyChoose'
import PartnersSection from '@/sections/PatnersSection'
import Strategy from '@/sections/Strategy'

export default function Home() {
  return (
    <div>
      <Hero />
      
      <div className="hidden md:block">
        <Strategy /> 
      </div>

      <VideoSection />
      <WhyChooseUs />
      <OurApproach />
      <PartnersSection />
    </div>
  )
}
