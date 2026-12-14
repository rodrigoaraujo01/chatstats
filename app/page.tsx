import type { Metadata } from 'next';
import { ChatStatsSite } from './site';

export const metadata: Metadata = {
  title: 'ChatStats — Every group has its own characters.',
  description: 'Discover the people, rhythms, and emoji in your WhatsApp chats. Statistics made to go back to the group.',
};

export default function Page() {
  return <ChatStatsSite locale="en" />;
}
