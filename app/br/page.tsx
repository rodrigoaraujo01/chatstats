import type { Metadata } from 'next';
import { recapSeason } from '../season';
import { ChatStatsSite } from '../site';

// The Portuguese app opens /br from Settings: this address must keep resolving.
const regular: Metadata = {
  title: 'ChatStats — Todo grupo tem seus personagens.',
  description: 'Descubra as pessoas, os ritmos e os emojis das suas conversas do WhatsApp. Estatísticas feitas para voltar pro grupo.',
};

const title = 'ChatStats — Retrospectiva 2026 do seu grupo do WhatsApp';
const description = 'O ano do seu grupo em um pacote de cartas: quem não parou de falar, a coruja da noite, o podcaster. Feito no seu iPhone.';
const image = { url: 'https://chatstats.app/recap/pt/share.jpg', width: 1200, height: 630 };
const recap: Metadata = {
  title, description,
  openGraph: { title, description, url: 'https://chatstats.app/br', siteName: 'ChatStats', locale: 'pt_BR', type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image.url] },
};

export const metadata: Metadata = recapSeason ? recap : regular;

export default function Page() {
  return <ChatStatsSite locale="pt-BR" />;
}
