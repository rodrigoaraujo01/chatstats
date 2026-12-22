import { metadata as home } from '../br/page';
import { ChatStatsSite } from '../site';

// The Portuguese home page at its own address (not under /br, so /br stays a plain file on GitHub Pages), for the Instagram bio link, so its taps can be counted.
export const metadata = { ...home, alternates: { canonical: 'https://chatstats.app/br' } };

export default function Page() {
  return <ChatStatsSite locale="pt-BR" />;
}
