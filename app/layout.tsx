import type { Metadata } from 'next';
import { Counter } from './counter';
import './globals.css';

export const metadata: Metadata = { title: 'ChatStats', icons: { icon: '/favicon.svg' } };

// Portuguese pages set lang="pt-BR" on their own content.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<Counter /></body></html>;
}
