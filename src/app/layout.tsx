import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Suspense } from 'react';
import { Loading } from '@/components/ui/loading';
import { FirebaseProvider } from '@/firebase/provider';

export const metadata: Metadata = {
  title: 'Paysousa Consultant Hub',
  description: 'Strategic Insight. Operational Expertise. Compliance-Driven Execution.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Inter:wght@400;5-0;600;700&family=SF+Pro+Display:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <Suspense fallback={<Loading />}>
          <FirebaseProvider>
            {children}
          </FirebaseProvider>
        </Suspense>
        <Toaster />
      </body>
    </html>
  );
}
