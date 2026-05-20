import React from 'react';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Abinash Mohanty — Full Stack & DevOps Engineer',
  description: 'Portfolio of Abinash Mohanty. Building scalable systems, shipping product, automating everything.',
  openGraph: { 
    title: 'Abinash Mohanty — Full Stack & DevOps Engineer', 
    description: 'Portfolio of Abinash Mohanty. Building scalable systems, shipping product, automating everything.', 
    type: 'website', 
    url: 'https://abinash.dev' 
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ overflow: 'hidden', height: '100dvh' }}>
        {children}
      </body>
    </html>
  );
}
