import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'ChatStats — Todo grupo tem seus personagens.',description:'Descubra as pessoas, os ritmos e os emojis das suas conversas do WhatsApp. Estatísticas feitas para voltar pro grupo.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="pt-BR"><body>{children}</body></html>}
