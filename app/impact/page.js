import PageHeader from '@/components/PageHeader';
import Gallery from '@/components/Gallery';
import ImpactStats from '@/components/ImpactStats';
import CTASection from '@/components/CTASection';

export const metadata = {
  title: 'Impact & Gallery',
  description:
    'Real moments from our work in Harare — the families, children and communities whose lives are being restored.',
};

export default function ImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Impact"
        title="Real faces. Real change. Real hope."
        subtitle="Every photograph tells a story that began with someone saying — we see you."
      />
      <div className="mt-6">
        <ImpactStats />
      </div>
      <Gallery />
      <CTASection />
    </>
  );
}
