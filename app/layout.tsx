import type { Metadata } from 'next';
import '../src/index.css';

export const metadata: Metadata = {
  title: 'Dojo Next',
  description: 'Simple Next.js app',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

