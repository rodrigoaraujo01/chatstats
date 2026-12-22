import type { Metadata } from 'next';
import { recapSeason } from './season';
import { ChatStatsSite } from './site';

const regular: Metadata = {
  title: 'ChatStats — Every group has its own characters.',
  description: 'Discover the people, rhythms, and emoji in your WhatsApp chats. Statistics made to go back to the group.',
};

const title = 'ChatStats — Your WhatsApp group’s 2026 recap';
const description = 'Your group’s year in a pack of cards: who never stopped talking, the night owl, the podcaster. Made on your iPhone.';
const image = { url: 'https://chatstats.app/recap/en/share.jpg', width: 1200, height: 630 };
const recap: Metadata = {
  title, description,
  openGraph: { title, description, url: 'https://chatstats.app/', siteName: 'ChatStats', locale: 'en_US', type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image.url] },
};

export const metadata: Metadata = recapSeason ? recap : regular;

export default function Page() {
  return <ChatStatsSite locale="en" />;
}
