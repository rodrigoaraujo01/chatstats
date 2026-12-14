import type { Metadata } from 'next';
import { ChatStatsSite } from '../site';

// The Portuguese app opens /br from Settings: this address must keep resolving.
export const metadata: Metadata = {
  title: 'ChatStats — Todo grupo tem seus personagens.',
  description: 'Descubra as pessoas, os ritmos e os emojis das suas conversas do WhatsApp. Estatísticas feitas para voltar pro grupo.',
};

export default function Page() {
  return <ChatStatsSite locale="pt-BR" />;
}
