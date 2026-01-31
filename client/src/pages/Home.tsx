import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import PartnersSection from '@/components/PartnersSection';
import JoinSection from '@/components/JoinSection';
import ContactFooter from '@/components/ContactFooter';

/**
 * Home Page - Main landing page for Alwan Logistics
 * Design: Modern Energy - Cyberpunk Minimalism with Glassmorphism
 * 
 * Structure:
 * 1. Navigation - Fixed header with logo and menu
 * 2. Hero Section - Main headline with CTA buttons
 * 3. About Section - Company story and values
 * 4. Services Section - Service offerings and partnerships
 * 5. Partners Section - Client logos and trust metrics
 * 6. Join Section - Rider recruitment form
 * 7. Contact & Footer - Contact info and footer navigation
 */

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PartnersSection />
        <JoinSection />
      </main>
      <ContactFooter />
    </div>
  );
}
