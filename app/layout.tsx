import type { Metadata, Viewport } from 'next';
import React from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'HIM Robotics - Intelligent Autonomous Solutions & AI Engineering',
  description:
    'HIM Robotics provides expert technology solutions aiming to improve engineering productivity and reduce product cost.',
  metadataBase: new URL('https://himrobo.com'),
  alternates: {
    canonical: 'https://himrobo.com/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'HIM Robotics - Intelligent Autonomous Solutions',
    description:
      'HIM Robotics provides expert technology solutions aiming to improve engineering productivity and reduce product cost.',
    url: 'https://himrobo.com/',
    siteName: 'HIM Robotics',
    locale: 'en',
    images: [
      {
        url: '/images/share-image.png',
        width: 1200,
        height: 630,
        alt: 'HIM Robotics',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HIM Robotics - Intelligent Autonomous Solutions',
    description:
      'HIM Robotics provides expert technology solutions aiming to improve engineering productivity and reduce product cost.',
    images: ['/images/share-image.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      style={{ '--centra-no2': "'CentraNo2'" } as React.CSSProperties}
      className="bg-grey-50 overflow-x-hidden text-black"
    >
      <head>
        <link
          rel="preload"
          href="/assets/static/media/400.p.17negyqiqjsa1.woff2?dpl=dpl_ZZUrGx3xn2xnWaKg1fF6mqevUSa6"
          as="font"
          crossOrigin=""
          type="font/woff2"
        />
        <link
          rel="preload"
          href="/assets/static/media/500.p.0sfkb64wm-ws8.woff2?dpl=dpl_ZZUrGx3xn2xnWaKg1fF6mqevUSa6"
          as="font"
          crossOrigin=""
          type="font/woff2"
        />
        <link
          rel="preload"
          href="/assets/static/media/700.p.2zot_-u5q74-2.woff2?dpl=dpl_ZZUrGx3xn2xnWaKg1fF6mqevUSa6"
          as="font"
          crossOrigin=""
          type="font/woff2"
        />

        {/* Design System & Framework Chunk Stylesheets */}
        <link
          rel="stylesheet"
          href="/assets/static/chunks/37fpd4kkizi5r.css?dpl=dpl_ZZUrGx3xn2xnWaKg1fF6mqevUSa6"
          data-precedence="next"
        />
        <link
          rel="stylesheet"
          href="/assets/static/chunks/0hniji36b6z_b.css?dpl=dpl_ZZUrGx3xn2xnWaKg1fF6mqevUSa6"
          data-precedence="next"
        />
        <link
          rel="stylesheet"
          href="/assets/static/chunks/057-p1gpu9rzu.css?dpl=dpl_ZZUrGx3xn2xnWaKg1fF6mqevUSa6"
          data-precedence="next"
        />
        <link
          rel="stylesheet"
          href="/assets/static/chunks/16ht_gs_7l3cz.css?dpl=dpl_ZZUrGx3xn2xnWaKg1fF6mqevUSa6"
          data-precedence="next"
        />
        <link
          rel="stylesheet"
          href="/assets/static/chunks/0vqm19b8gm6j9.css?dpl=dpl_ZZUrGx3xn2xnWaKg1fF6mqevUSa6"
          data-precedence="next"
        />
      </head>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
