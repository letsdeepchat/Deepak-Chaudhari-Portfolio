import type { Metadata, Viewport } from 'next';
import { Inter, Source_Serif_4 } from 'next/font/google';
import './portfolio.css';
import { AnalyticsProvider } from '@/components/analytics-provider';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans' });
const serif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const title = 'Deepak Chaudhari — Backend Developer';
const description =
  'Backend developer (3+ years) building scalable APIs, automation systems and AI chatbot integrations with Node.js, FastAPI, Next.js and SQL/NoSQL databases.';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ['Backend Developer', 'Node.js', 'FastAPI', 'Next.js', 'PostgreSQL', 'APIs', 'Automation', 'Chatbots', 'OpenAI'],
  authors: [{ name: 'Deepak Chaudhari' }],
  openGraph: { type: 'website', title, description, images: ['/profile.jpg'] },
  twitter: { card: 'summary', title, description, images: ['/profile.jpg'] },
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
