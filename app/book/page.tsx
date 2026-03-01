import { ConversionZone } from '@/components/ConversionZone';

export const metadata = {
  title: 'Book Assessment | Platinum Rehab',
  description: 'Schedule your physiotherapy assessment. Fill in your details or chat with us on WhatsApp.',
};

export default function BookPage() {
  return (
    <main className="pt-24 md:pt-28 pb-20 md:pb-0">
      <ConversionZone />
    </main>
  );
}
