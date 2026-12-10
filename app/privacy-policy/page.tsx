import type { Metadata } from 'next';
import Policy from '../policy';

export const metadata: Metadata = { title: 'Privacy policy — ChatStats' };

export default function Page() {
  return <Policy lang="en" />;
}
