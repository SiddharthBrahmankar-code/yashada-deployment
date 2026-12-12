import HeroExperience from '@/components/HeroExperience';
import WhatWeDo from '@/components/WhatWeDo';
import PanelBuilderFinder from '@/components/PanelBuilderFinder';
import PinnedProducts from '@/components/PinnedProducts';
import StatsCounter from '@/components/StatsCounter';
import BrandMarquee from '@/components/BrandMarquee';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';

export default function Home() {
  return (
    <>
      <HeroExperience />
      <WhatWeDo />
      <PanelBuilderFinder />
      <PinnedProducts />
      <StatsCounter />
      <BrandMarquee />
      <Testimonials />
      <CTASection />
    </>
  );
}
