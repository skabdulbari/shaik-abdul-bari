import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shaik Abdul Bari | Product Manager & Technical Business Analyst',
  description:
    'Shaik Abdul Bari – CSPO-certified Product Professional (Product Analyst, Technical Business Analyst) with 4+ years across the product lifecycle. Hyderabad, India.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b1020',
};

// If JavaScript is turned off, show everything instead of waiting for scroll animations.
const noJsFallback =
  '<style>.reveal,.fade-in{opacity:1!important;transform:none!important}[data-journey] > *{opacity:1!important;transform:none!important}</style>';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript dangerouslySetInnerHTML={{ __html: noJsFallback }} />
        {children}
      </body>
    </html>
  );
}
