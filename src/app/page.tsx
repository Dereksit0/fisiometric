import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { ValueProp } from '@/components/sections/ValueProp';
import { Services } from '@/components/sections/Services';
import { Pricing } from '@/components/sections/Pricing';
import { Process } from '@/components/sections/Process';
import { VideoSection } from '@/components/sections/VideoSection';
import { Testimonials } from '@/components/sections/Testimonials';
import { Location } from '@/components/sections/Location';
import { CtaFinal } from '@/components/sections/CtaFinal';
import { Footer } from '@/components/sections/Footer';
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ValueProp />
        <Services />
        <Pricing />
        <Process />
        <VideoSection />
        <Testimonials />
        <Location />
        <CtaFinal />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
