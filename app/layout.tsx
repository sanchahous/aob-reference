import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Standup Tracker',
  description: 'AOB reference app — built under benchmark conditions.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
