import CompanyIntroSection from '../components/home/CompanyIntroSection';
import ContactCtaSection from '../components/home/ContactCtaSection';
import DualAudienceSection from '../components/home/DualAudienceSection';
import HeroSection from '../components/home/HeroSection';
import IndustriesOverviewSection from '../components/home/IndustriesOverviewSection';
import InsightsPreviewSection from '../components/home/InsightsPreviewSection';
import RecruitmentProcessSection from '../components/home/RecruitmentProcessSection';
import ServicesOverviewSection from '../components/home/ServicesOverviewSection';
import WhyChooseSection from '../components/home/WhyChooseSection';
import usePageMetadata from '../hooks/usePageMetadata';

/**
 * Corporate landing page assembling the Hero and 8 ordered content sections.
 */
export default function HomePage() {
  usePageMetadata({
    description:
      'Lunar Orbit Consultancy connects US enterprises with specialized IT consulting, contract staffing, and direct-hire technology talent.',
  });

  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <ServicesOverviewSection />
      <IndustriesOverviewSection />
      <WhyChooseSection />
      <RecruitmentProcessSection />
      <DualAudienceSection />
      <InsightsPreviewSection />
      <ContactCtaSection />
    </>
  );
}
