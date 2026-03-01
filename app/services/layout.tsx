import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | Platinum Rehab',
  description:
    'The Platinum Four: Sports Injury, Neurological Rehab, Musculoskeletal care, and Post-Surgical Recovery. Manual therapy and movement-based rehab.',
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
