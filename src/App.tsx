import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Treatments from '@/components/Treatments';
import WhyHomeopathy from '@/components/WhyHomeopathy';
import Reviews from '@/components/Reviews';
import AppointmentForm from '@/components/AppointmentForm';
import Blog from '@/components/Blog';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import StickyButtons from '@/components/StickyButtons';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Treatments />
        <WhyHomeopathy />
        <Reviews />
        <AppointmentForm />
        <Blog />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StickyButtons />
    </div>
  );
}
