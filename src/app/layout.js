import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { Providers } from '@/components/Providers';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

// Fonts setup
const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

// Metadata (SEO)
export const metadata = {
  title: '3M Store - Your Smart Tech Partner',
  description:
    'Premium smart tech accessories including smartwatches, earbuds, power banks, and more. 100% original products with fast delivery across Pakistan.',
  keywords: ['smartwatch', 'earbuds', 'power bank', 'mobile accessories', 'Pakistan'],
  authors: [{ name: '3M Store' }],
  creator: '3M Store',

  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prefetch products API for instant loading */}
        <link rel="prefetch" href="/api/products?limit=12" as="fetch" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="/api/products" />
      </head>
      <body
        className={`${geist.variable} ${geistMono.variable} font-sans antialiased bg-background`}
      >
        <Providers>
          {/* Header */}
          <Header />

          {/* Main Content */}
          <main className="min-h-screen flex flex-col">
            {children}
          </main>

          {/* Footer */}
          <Footer />
        </Providers>

        {/* Analytics */}
        <Analytics />
        
        {/* Product Prefetch Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Prefetch products on page load for instant shop page loading
              if (typeof window !== 'undefined') {
                window.addEventListener('load', function() {
                  setTimeout(function() {
                    fetch('/api/products?limit=12', {
                      method: 'GET',
                      cache: 'force-cache',
                      priority: 'low'
                    }).catch(function() {});
                  }, 1000);
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
