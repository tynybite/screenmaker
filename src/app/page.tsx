import dynamic from 'next/dynamic';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/Footer';
import HeroSection from '@/components/landing/HeroSection';

// Lazy load heavy components
// EditorSection wrapper handles ssr: false
import LazyEditorSection from '@/components/LazyEditorSection';

const FeaturesSection = dynamic(() => import('@/components/landing/FeaturesSection'), {
  ssr: true // SEO important content
});

const HowItWorksSection = dynamic(() => import('@/components/landing/HowItWorksSection'), {
  ssr: true
});

const StoresSection = dynamic(() => import('@/components/landing/StoresSection'), {
  ssr: true
});

const CTASection = dynamic(() => import('@/components/landing/CTASection'), {
  ssr: true
});

const FAQSection = dynamic(() => import('@/components/landing/FAQSection'), {
  ssr: true
});

// Main Page (Server Component)
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <HeroSection />
        
        <LazyEditorSection />

        <FeaturesSection />
        <HowItWorksSection />
        <StoresSection />
        <CTASection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
