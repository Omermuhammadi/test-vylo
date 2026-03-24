import type { Metadata } from 'next';
import { TestimonialsBlock } from '@/components/sections/TestimonialsSection';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Vylo Studio Services',
  description: 'Digital solutions built for scale and impact.',
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 flex flex-col w-full bg-[#0A0A0B]">
        {children}
        <TestimonialsBlock />
      </main>
      <Footer />
    </div>
  );
}
