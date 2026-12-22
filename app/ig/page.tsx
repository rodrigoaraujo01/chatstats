import { metadata as home } from '../page';
import { ChatStatsSite } from '../site';

// The English home page at its own address, for the Instagram bio link, so its taps can be counted.
export const metadata = { ...home, alternates: { canonical: 'https://chatstats.app/' } };

export default function Page() {
  return <ChatStatsSite locale="en" />;
}
