import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reviews | Platinum Rehab',
  description:
    'What our patients say about Platinum Rehab. Real stories from athletes, post-surgical patients, and everyone in between.',
};

export default function ReviewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
