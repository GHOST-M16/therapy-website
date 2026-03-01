import { WhyUs } from '@/components/WhyUs';

export const metadata = {
  title: 'Why Us | Platinum Rehab',
  description:
    'Evidence-based practice, state-of-the-art equipment, and expert manual therapists. Why patients choose Platinum Rehab.',
};

export default function WhyUsPage() {
  return (
    <main className="pt-24 md:pt-28 pb-20 md:pb-0">
      <WhyUs />
    </main>
  );
}
