import type { Metadata } from 'next';
import Policy from '../policy';

export const metadata: Metadata = { title: 'Política de privacidade — ChatStats' };

export default function Page() {
  return <Policy lang="pt" />;
}
