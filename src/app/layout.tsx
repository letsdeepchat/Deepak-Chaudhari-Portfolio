import type { Metadata, Viewport } from 'next';
import { Inter, Source_Serif_4 } from 'next/font/google';
import './portfolio.css';
import profilePhoto from '@/assets/profile.jpg';
import { AnalyticsProvider } from '@/components/analytics-provider';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans' });
const serif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const title = 'Deepak Chaudhari — Backend Developer, API & Quality Engineer';
const description =
  'Deepak Chaudhari: backend developer and API & quality engineer with 4+ years in Python, FastAPI, Node.js, Azure and GenAI. Software Technician at Capgemini, Bengaluru.';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ['Backend Developer', 'Python', 'FastAPI', 'API Testing', 'SDET', 'Integration Engineer', 'Azure', 'GenAI', 'Agentic AI'],
  authors: [{ name: 'Deepak Chaudhari' }],
  openGraph: { type: 'website', title, description, images: [profilePhoto.src] },
  twitter: { card: 'summary', title, description, images: [profilePhoto.src] },
};

export const viewport: Viewport = { themeColor: '#020617' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body>
        <AnalyticsProvider>{children}</AnalyticsProvider>
      </body>
    </html>
  );
}
