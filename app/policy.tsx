// The privacy policy, in the two languages the app ships in.
//
// The app links to both addresses from Settings and from the purchase screen:
// /privacy-policy in English and /privacidade in Portuguese. They must keep
// resolving, and what they say must stay true of the app — reread this page
// whenever the app starts storing, sending or asking for something new.

type Lang = 'en' | 'pt';

const contact = 'rmaraujo@me.com';

const copy = {
  pt: {
    home: 'ChatStats, início',
    back: 'Voltar ao site',
    other: { href: '/privacy-policy', label: 'Read in English' },
    title: 'Política de privacidade',
    updated: 'Atualizada em 22 de dezembro de 2026.',
    lead: 'O ChatStats lê as conversas que você exporta do WhatsApp e transforma em estatísticas. Tudo acontece no seu iPhone. O app não tem servidor, não pede conta e não coleta nem compartilha dados de quem usa.',
    sections: [
      ['O que o app lê', [
        'Só o arquivo que você mesmo envia: a exportação de uma conversa do WhatsApp, que você compartilha com o ChatStats. O app não acessa o WhatsApp, seus contatos nem nenhuma outra conversa.',
        'O arquivo é aberto e lido no aparelho. Depois da importação, o arquivo e as pastas temporárias são apagados.',
      ]],
      ['O que fica guardado no seu iPhone', [
        'Para cada mensagem: a data e a hora, o nome de quem enviou como aparece na exportação, o tipo de mídia (foto, vídeo, áudio, figurinha, GIF, documento) e contagens — palavras, caracteres, links e os emojis usados.',
        'Um índice de tom para mensagens mais longas, calculado no próprio aparelho pelo recurso de linguagem do iOS. Ele serve à estatística “Boas notícias” e pode ser desligado nos Ajustes do app.',
        'O texto das mensagens não é guardado.',
        'Esses dados ficam só no banco de dados do app, no seu iPhone. O app não sincroniza com o iCloud. Se você usa o backup do iPhone, ele pode incluir os dados do app, como inclui os de qualquer outro.',
      ]],
      ['O que sai do aparelho', [
        'Nada, a menos que você decida. O app não envia dados para servidor nenhum, não tem análise de uso, propaganda, rastreamento nem bibliotecas de terceiros que coletem informação.',
        'Quando você compartilha um card de estatística, a imagem vai para onde você escolher na planilha de compartilhamento do iOS. As imagens mostram só o primeiro nome das pessoas, e um número de telefone aparece como “desconhecido”.',
      ]],
      ['Fotos', [
        'O app só pede permissão para adicionar imagens à sua biblioteca, e só quando você salva um card. Ele não lê suas fotos.',
      ]],
      ['Compras', [
        'A compra que libera todas as estatísticas é feita pela App Store e processada pela Apple. O app recebe apenas a confirmação de que a compra existe — nunca seus dados de pagamento — e guarda essa resposta no aparelho.',
      ]],
      ['Apagar seus dados', [
        'Deslize uma conversa para a esquerda na lista para apagá-la, com todas as pessoas e números dela, ou use Ajustes → Apagar todas as conversas. Apagar o app remove tudo.',
      ]],
      ['Este site', [
        'O site chatstats.app, separado do app, conta visitas com o Cloudflare Web Analytics: página aberta, site de origem, país, navegador e tempo de carregamento. Não usa cookies. Suas conversas nunca passam pelo site.',
      ]],
      ['Mudanças e contato', [
        'Se o app passar a tratar dados de outra forma, esta página muda antes. Dúvidas: ',
      ]],
    ],
  },
  en: {
    home: 'ChatStats, home',
    back: 'Back to the site',
    other: { href: '/privacidade', label: 'Ler em português' },
    title: 'Privacy policy',
    updated: 'Updated 22 December 2026.',
    lead: 'ChatStats reads the WhatsApp chats you export and turns them into statistics. All of it happens on your iPhone. The app has no server, asks for no account, and collects and shares no data about the people who use it.',
    sections: [
      ['What the app reads', [
        'Only the file you send it yourself: a WhatsApp chat export, shared to ChatStats. The app has no access to WhatsApp, to your contacts or to any other chat.',
        'The file is opened and read on the device. Once the import finishes, the file and its temporary folders are deleted.',
      ]],
      ['What is kept on your iPhone', [
        'For each message: the date and time, the sender’s name as the export writes it, the kind of media (photo, video, voice note, sticker, GIF, document) and counts — words, characters, links and the emoji used.',
        'A tone score for longer messages, worked out on the device by iOS’s own language features. It is what the “Good news” stat reads, and it can be turned off in the app’s Settings.',
        'The text of your messages is not kept.',
        'This stays in the app’s database on your iPhone. The app does not sync with iCloud. If you back up your iPhone, the backup may include the app’s data, as it does any app’s.',
      ]],
      ['What leaves the device', [
        'Nothing, unless you decide it should. The app sends no data to any server, and has no analytics, advertising, tracking or third-party libraries that collect information.',
        'When you share a stat card, the image goes wherever you pick in the iOS share sheet. Images show people by first name only, and a phone number is printed as “unknown”.',
      ]],
      ['Photos', [
        'The app only asks for permission to add images to your library, and only when you save a card. It does not read your photos.',
      ]],
      ['Purchases', [
        'The purchase that unlocks every stat is made through the App Store and processed by Apple. The app receives only confirmation that the purchase exists — never your payment details — and keeps that answer on the device.',
      ]],
      ['Deleting your data', [
        'Swipe a chat left in the list to delete it, with all its people and numbers, or use Settings → Delete all chats. Deleting the app removes everything.',
      ]],
      ['This website', [
        'The chatstats.app website, separate from the app, counts visits with Cloudflare Web Analytics: page opened, referring site, country, browser and loading time. It uses no cookies. Your chats never pass through the website.',
      ]],
      ['Changes and contact', [
        'If the app ever starts handling data differently, this page changes first. Questions: ',
      ]],
    ],
  },
} as const;

function Wordmark() {
  return <span className="wordmark">chat<b>stats</b><i /></span>;
}

export default function Policy({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const home = lang === 'pt' ? '/br' : '/';
  return (
    <>
      <header className="nav wrap">
        <a href={home} aria-label={t.home}><Wordmark /></a>
        <a className="nav-cta" href={t.other.href} hrefLang={lang === 'pt' ? 'en' : 'pt-BR'}>{t.other.label}</a>
      </header>
      <main className="policy wrap" lang={lang === 'pt' ? 'pt-BR' : 'en'}>
        <h1>{t.title}</h1>
        <p className="policy-updated">{t.updated}</p>
        <p className="policy-lead">{t.lead}</p>
        {t.sections.map(([heading, paragraphs], i) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((text, j) => (
              <p key={j}>
                {text}
                {i === t.sections.length - 1 && j === paragraphs.length - 1 && <a href={`mailto:${contact}`}>{contact}</a>}
              </p>
            ))}
          </section>
        ))}
      </main>
      <footer className="footer wrap">
        <a href={home} aria-label={t.home}><Wordmark /></a>
        <a href={home}>{t.back}</a>
      </footer>
    </>
  );
}
