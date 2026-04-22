import Hero from '@/components/Hero';
import ImpactStats from '@/components/ImpactStats';
import ProgramsGrid from '@/components/ProgramsGrid';
import StoryBlock from '@/components/StoryBlock';
import AreasServed from '@/components/AreasServed';
import CTASection from '@/components/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ImpactStats />
      <ProgramsGrid />
      <StoryBlock />
      <AreasServed />
      <CTASection />
    </>
  );
}
