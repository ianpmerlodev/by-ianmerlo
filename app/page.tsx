import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Works from '@/components/Works';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Pricing from '@/components/Pricing';
import Contact from '@/components/Contact';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import { ServiceProvider } from '@/components/ServiceContext';
import MotionObserver from '@/components/MotionObserver';
import StructuredData from '@/components/StructuredData';
import WhatsAppFab from '@/components/WhatsAppFab';
import SmoothScroll from '@/components/SmoothScroll';
import Effects from '@/components/Effects';

export default function Home() {
  return (
    <ServiceProvider>
      <StructuredData />
      <MotionObserver />
      <SmoothScroll />
      <Effects />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Works />
        <Services />
        <Process />
        <Pricing />
        <Contact />
        <Faq />
      </main>
      <Footer />
      <WhatsAppFab />
    </ServiceProvider>
  );
}
