'use client';

import { ArrowRight, ArrowUpRight, Check, MessageCircle, MoveUpRight, Smartphone } from 'lucide-react';
import { Recap } from './recap';
import { recapSeason } from './season';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export type SiteLocale = 'en' | 'pt-BR';

const appStoreUrl = 'https://apps.apple.com/app/id1460322574';
const hours = [30, 19, 10, 5, 3, 4, 8, 15, 24, 32, 38, 46, 40, 36, 42, 49, 56, 63, 74, 86, 100, 93, 67, 45];

const translations = {
  en: {
    skip: 'Skip to content', homeLabel: 'ChatStats, home', navLabel: 'Main navigation', discoveriesNav: 'Discoveries', howNav: 'How it works', downloadApp: 'Download the app',
    heroOverline: 'YOUR CHATS, IN NUMBERS.', heroTitle: ['Every group', 'has its own', 'characters.'],
    heroText: 'Find out who never stops talking, who only shows up after midnight, and turn your WhatsApp chats into discoveries worth sharing back with the group.',
    appStoreLabel: 'Download ChatStats on the App Store', appStoreAlt: 'Download on the App Store', platform: 'Made for iPhone', chatTypes: 'Groups and one-to-one chats', stageNote: 'the numbers tell all.', reaction: '“called it 😂”',
    tickerLabel: 'People, rhythms, emoji, and stories', ticker: ['WHO TALKS', 'WHEN IT HAPPENS', 'WHAT YOU SEND', 'WHO STARTS IT'],
    introTag: '01 / THE DISCOVERIES', introTitle: ['The numbers reveal', 'the group you already know.'], introText: 'ChatStats reveals the rhythm, personalities, and surprises that were already inside every conversation.',
    tabs: ['The people', 'The rhythm', 'The emoji', 'Just you two'], sampleLabel: 'PREVIEWS WITH ILLUSTRATIVE DATA',
    panels: [
      { id: 'people', no: '01', title: 'Every group has', accent: 'a leading voice.', text: 'See who sends the most messages, who writes a novel in every reply, and how each person takes part.', items: ['Rankings with everyone', 'Messages, words, and much more', 'One period or the whole story'] },
      { id: 'rhythm', no: '02', title: 'You have', accent: 'your own schedule.', text: 'Discover the hours, days, and months when the conversation comes alive, from lunch to after midnight.', items: ['Activity by hour, day, and month', 'Comparisons between periods', 'The day that broke the record'] },
      { id: 'emoji', no: '03', title: 'Some emoji', accent: 'already have an owner.', text: 'Find the chat favorites and the emoji that works like a signature for every participant.', items: ["Each person's emoji", "The chat's favorites", 'Emoji throughout the day'] },
      { id: 'duo', no: '04', title: 'A whole story', accent: 'between two people.', text: 'See who starts the conversation, how long each person takes to reply, and the rhythm only you share.', items: ['Who starts the conversation', 'Median reply time', 'How each person writes'] },
    ],
    downloadChatStats: 'Download ChatStats', shareTag: 'MADE TO GO BACK TO THE GROUP', shareTitle: ['The best topic', 'is all of you.'], shareText: 'Choose a discovery to share and let the next conversation begin.', appStoreButton: 'Download on the App Store',
    conversationLabel: 'Illustrative reaction to a shared card', conversationName: 'The usuals', peopleCount: '4 people', sentEyebrow: 'THE MIC IS HERS', sentText: ['Bia sent', '42% of the messages.'], lucasReply: "didn't need stats for that lol", biaReply: 'someone has to keep this alive 🫠', chatCaption: 'ILLUSTRATIVE CHAT. THE REACTION IS UP TO YOU.',
    howTag: '02 / HOW IT WORKS', howTitle: ['From WhatsApp to', '“look at this.”'],
    steps: [
      { title: 'Export the chat.', text: 'In WhatsApp, open the group or contact info and choose “Export Chat” without media.' },
      { title: 'Open it in ChatStats.', text: 'Send the exported file to the iPhone app, choose the conversation, and explore the statistics.' },
      { title: 'Share the discovery.', text: 'Choose a card, decide what to show, and share it back with the people in the story.' },
    ],
    recapSteps: [
      { title: 'Export the chat.', text: 'In WhatsApp, open the group info and choose “Export Chat” without media. Then pick ChatStats.' },
      { title: 'Open the pack.', text: 'ChatStats deals your group’s 2026 on your iPhone. The first two cards are free.' },
      { title: 'Send it to the group.', text: 'Send the whole recap, or just one card as a picture or a video. It opens inside WhatsApp.' },
    ],
    closingOverline: "YOUR GROUP'S STORY", closingTitle: ["There's plenty", 'more to say.'], download: 'Download', footerLine: 'Your group, from another angle.', backToTop: 'Back to the top', privacy: 'Privacy policy',
  },
  'pt-BR': {
    skip: 'Pular para o conteúdo', homeLabel: 'ChatStats, início', navLabel: 'Navegação principal', discoveriesNav: 'As descobertas', howNav: 'Como funciona', downloadApp: 'Baixar o app',
    heroOverline: 'SUAS CONVERSAS, EM NÚMEROS.', heroTitle: ['Todo grupo', 'tem seus', 'personagens.'],
    heroText: 'Descubra quem não para de falar, quem só aparece de madrugada e transforme suas conversas do WhatsApp em achados que merecem voltar pro grupo.',
    appStoreLabel: 'Baixar o ChatStats na App Store', appStoreAlt: 'Baixar na App Store', platform: 'Feito para iPhone', chatTypes: 'Grupos e conversas a dois', stageNote: 'os números entregam.', reaction: '“eu sabia 😂”',
    tickerLabel: 'Pessoas, ritmos, emojis e histórias', ticker: ['QUEM FALA', 'QUANDO ACONTECE', 'O QUE VOCÊS MANDAM', 'QUEM PUXA ASSUNTO'],
    introTag: '01 / AS DESCOBERTAS', introTitle: ['Os números mostram', 'o grupo que você conhece.'], introText: 'O ChatStats revela o ritmo, a personalidade e as surpresas que já estavam dentro de cada conversa.',
    tabs: ['As pessoas', 'O ritmo', 'Os emojis', 'Só vocês dois'], sampleLabel: 'PRÉVIAS COM DADOS ILUSTRATIVOS',
    panels: [
      { id: 'people', no: '01', title: 'Todo grupo tem', accent: 'uma voz principal.', text: 'Veja o ranking de quem manda mais mensagens, quem escreve um livro a cada resposta e como cada pessoa participa.', items: ['Rankings com todo mundo', 'Mensagens, palavras e muito mais', 'Um período ou toda a história'] },
      { id: 'rhythm', no: '02', title: 'Vocês têm', accent: 'um horário próprio.', text: 'Descubra os horários, os dias e os meses em que a conversa acontece, seja no almoço ou depois da meia-noite.', items: ['Atividade por hora, dia e mês', 'Comparações entre períodos', 'O dia que virou recorde'] },
      { id: 'emoji', no: '03', title: 'Tem emoji que', accent: 'já tem dono.', text: 'Descubra os favoritos da conversa e o emoji que funciona como assinatura de cada participante.', items: ['O emoji de cada pessoa', 'Os favoritos da conversa', 'Emojis ao longo do dia'] },
      { id: 'duo', no: '04', title: 'Uma história inteira', accent: 'de duas pessoas.', text: 'Veja quem puxa assunto, quanto tempo cada pessoa leva para responder e o ritmo que só vocês têm.', items: ['Quem começa a conversa', 'Tempo mediano de resposta', 'O jeito de cada um escrever'] },
    ],
    downloadChatStats: 'Baixar o ChatStats', shareTag: 'FEITO PARA VOLTAR PRO GRUPO', shareTitle: ['O melhor assunto', 'é vocês.'], shareText: 'Escolha uma descoberta para compartilhar e deixar a próxima conversa começar.', appStoreButton: 'Baixar na App Store',
    conversationLabel: 'Exemplo ilustrativo de reação a um card', conversationName: 'Os de sempre', peopleCount: '4 pessoas', sentEyebrow: 'O MICROFONE É DELA', sentText: ['Bia mandou', '42% das mensagens.'], lucasReply: 'nem precisava de estatística kkkkk', biaReply: 'alguém tem que movimentar isso aqui 🫠', chatCaption: 'CONVERSA ILUSTRATIVA. A REAÇÃO É POR SUA CONTA.',
    howTag: '02 / COMO FUNCIONA', howTitle: ['Do WhatsApp pro', '“olha isso aqui”.'],
    steps: [
      { title: 'Exporte a conversa.', text: 'No WhatsApp, abra os dados do grupo ou contato e escolha “Exportar conversa”, sem mídia.' },
      { title: 'Abra no ChatStats.', text: 'Envie o arquivo exportado para o app no iPhone, escolha a conversa e explore as estatísticas.' },
      { title: 'Devolva a descoberta.', text: 'Selecione um card, escolha o que mostrar e compartilhe de volta com quem faz parte da história.' },
    ],
    recapSteps: [
      { title: 'Exporte a conversa.', text: 'No WhatsApp, abra os dados do grupo e escolha “Exportar conversa”, sem mídia. Depois, escolha o ChatStats.' },
      { title: 'Abra o pacote.', text: 'O ChatStats monta o 2026 do grupo no seu iPhone. As duas primeiras cartas são grátis.' },
      { title: 'Mande no grupo.', text: 'Envie a retrospectiva inteira ou só uma carta, em imagem ou vídeo. Ela abre dentro do WhatsApp.' },
    ],
    closingOverline: 'A HISTÓRIA DO SEU GRUPO', closingTitle: ['Ainda tem muito', 'assunto.'], download: 'Baixar', footerLine: 'O seu grupo, por outro ângulo.', backToTop: 'Voltar ao início', privacy: 'Política de privacidade',
  },
} as const;

function Wordmark() { return <span className="wordmark">chat<b>stats</b><i /></span>; }

function Card({ kind = 'people', hero = false, locale }: { kind?: string; hero?: boolean; locale: SiteLocale }) {
  const pt = locale === 'pt-BR';
  const metaName = kind === 'duo' ? 'BIA & LUCAS' : pt ? 'OS DE SEMPRE' : 'THE USUALS';
  const date = pt ? '31 DEZ 2025 — 29 AGO 2026' : '31 DEC 2025 — 29 AUG 2026';
  const thousands = (value: string) => pt ? value.replace(',', '.') : value;
  return <article className={`stat-card ${kind} ${hero ? 'hero-card' : ''}`}>
    <div className="card-meta"><span>{metaName}</span><span>{date}</span></div>
    {kind === 'people' ? <><div className="eyebrow">{pt ? 'TOP FALANTES' : 'TOP TALKERS'}</div><h3>{pt ? 'A Bia não para' : "Bia won't stop"}<br />{pt ? 'de ' : ''}<em>{pt ? 'falar.' : 'talking.'}</em></h3><div className="big-stat">42<span>%</span></div><p className="lead-name">Bia · {thousands('4,200')} {pt ? 'mensagens' : 'messages'}</p><div className="rank"><div><i>2</i><span><b>Lucas</b><small><u style={{ width: '67%' }} /></small></span><strong>{thousands('2,800')}</strong></div><div><i>3</i><span><b>Rafa</b><small><u style={{ width: '45%' }} /></small></span><strong>{thousands('1,900')}</strong></div><div><i>4</i><span><b>Ana</b><small><u style={{ width: '26%' }} /></small></span><strong>{thousands('1,100')}</strong></div></div></>
      : kind === 'rhythm' ? <><div className="eyebrow">{pt ? 'HORA DO DIA' : 'HOUR OF DAY'}</div><h3>{pt ? 'O grupo acorda' : 'The group'}<br />{pt ? 'às ' : 'wakes at '}<em>{pt ? '20h.' : '8pm.'}</em></h3><div className="hour-chart" role="img" aria-label={pt ? 'Perfil ilustrativo de mensagens por hora, com pico às 20h' : 'Illustrative message profile by hour, peaking at 8pm'}>{hours.map((height, index) => <span key={index} style={{ height: `${height}%` }} className={index === 20 ? 'peak' : ''} />)}</div><div className="axis"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div></>
      : kind === 'emoji' ? <><div className="eyebrow">{pt ? 'EMOJI ASSINATURA' : 'SIGNATURE EMOJI'}</div><h3>{pt ? 'Tem emoji que' : 'Some emoji'}<br />{pt ? 'já tem ' : ''}<em>{pt ? 'dono.' : 'have an owner.'}</em></h3><div className="emoji-grid"><div><span>🫠</span><b>Bia</b></div><div><span>🤌</span><b>Lucas</b></div><div><span>👀</span><b>Rafa</b></div><div><span>✨</span><b>Ana</b></div></div><p className="shown-count">{pt ? '4 de 6 pessoas' : '4 of 6 people'}</p></>
      : <><div className="eyebrow">{pt ? 'QUEM PUXA ASSUNTO' : 'WHO STARTS'}</div><h3>{pt ? 'Sempre tem' : "There's always"}<br />{pt ? 'um ' : 'a '}<em>“{pt ? 'oi' : 'hi'}”.</em></h3><div className="duo-numbers"><div><span>Bia</span><strong>63<small>%</small></strong></div><div><span>Lucas</span><strong>37<small>%</small></strong></div></div><div className="split"><span /><span /></div></>}
    <div className="card-note">{kind === 'people' ? (pt ? 'Mensagens por pessoa · 10.000 no total.' : 'Messages per person · 10,000 in total.') : kind === 'rhythm' ? (pt ? 'Mensagens por hora do dia · 10.000 no período.' : 'Messages by hour of day · 10,000 in the period.') : kind === 'emoji' ? (pt ? 'O emoji que cada pessoa usa mais que todo mundo.' : 'The emoji each person uses more than everyone else.') : (pt ? 'Inícios de conversa depois de mais de 6h de silêncio.' : 'Conversation starts after more than 6h of silence.')}</div>
    <div className="card-footer"><Wordmark /></div>
  </article>;
}

export function ChatStatsSite({ locale }: { locale: SiteLocale }) {
  const t = translations[locale];
  const pt = locale === 'pt-BR';
  const discoveriesId = pt ? 'descobertas' : 'discoveries';
  const howId = pt ? 'como-funciona' : 'how-it-works';
  const homeHref = pt ? '/br' : '/';
  const store = <a className="app-store-link" href={appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label={t.appStoreLabel}><img src="/downloadAppStore.svg" width="200" height="67" alt={t.appStoreAlt} /></a>;
  const HeroTitle = recapSeason ? 'h2' : 'h1';
  const steps = recapSeason ? t.recapSteps : t.steps;
  const header = <header className="nav wrap"><a href={homeHref} aria-label={t.homeLabel}><Wordmark /></a><nav aria-label={t.navLabel}><a href={`#${discoveriesId}`}>{t.discoveriesNav}</a><a href={`#${howId}`}>{t.howNav}</a></nav><div className="nav-actions"><div className="language-switch" aria-label={pt ? 'Selecionar idioma' : 'Select language'}><a href="/" lang="en" aria-current={pt ? undefined : 'page'}>EN</a><span>/</span><a href="/br" lang="pt-BR" aria-current={pt ? 'page' : undefined}>PT</a></div><a className="nav-cta" href={appStoreUrl} target="_blank" rel="noopener noreferrer">{t.downloadApp} <ArrowUpRight size={17} /></a></div></header>;
  return <div lang={locale}>
    <a className="skip" href="#main">{t.skip}</a>
    {!recapSeason && header}
    <main id="main">
      {recapSeason && <div className="night">{header}<Recap locale={locale} store={store} /></div>}
      <section className="hero wrap"><div className="hero-copy"><div className="overline"><span className="live-dot" /> {t.heroOverline}</div><HeroTitle className="hero-title">{t.heroTitle[0]}<br />{t.heroTitle[1]}<br /><em>{t.heroTitle[2]}</em></HeroTitle><p>{t.heroText}</p>{store}<div className="platform"><Smartphone size={15} /> {t.platform} <span>·</span> {t.chatTypes}</div></div><div className="card-stage"><div className="back-card"><Card kind="rhythm" hero locale={locale} /></div><div className="front-card"><Card hero locale={locale} /></div><span className="stage-note">{t.stageNote} <MoveUpRight size={24} /></span><div className="reaction">{t.reaction}</div></div></section>
      <div className="ticker" aria-label={t.tickerLabel}><div>{t.ticker.map((item, index) => <span className="ticker-item" key={item}><span>{item}</span>{index < t.ticker.length - 1 && <i>✳</i>}</span>)}</div></div>
      <section className="intro wrap" id={discoveriesId}><div className="section-tag">{t.introTag}</div><div className="intro-grid"><h2>{t.introTitle[0]}<br /><em>{t.introTitle[1]}</em></h2><p>{t.introText}</p></div></section>
      <section className="explorer wrap" id="explore"><Tabs defaultValue="people"><div className="explorer-top"><TabsList className="category-tabs">{['people', 'rhythm', 'emoji', 'duo'].map((value, index) => <TabsTrigger value={value} key={value}>{t.tabs[index]}</TabsTrigger>)}</TabsList><span className="sample-label">{t.sampleLabel}</span></div>{t.panels.map(panel => <TabsContent value={panel.id} key={panel.id}><div className={`explore-panel panel-${panel.id}`}><div className="explore-copy"><span className="panel-number">/{panel.no}</span><h2>{panel.title}<br /><em>{panel.accent}</em></h2><p>{panel.text}</p><ul>{panel.items.map(item => <li key={item}><Check size={16} />{item}</li>)}</ul><a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="text-link">{t.downloadChatStats} <ArrowRight size={19} /></a></div><div className="explore-card"><Card kind={panel.id} locale={locale} /></div></div></TabsContent>)}</Tabs></section>
      <section className="share-section"><div className="wrap share-grid"><div><div className="section-tag">{t.shareTag}</div><h2>{t.shareTitle[0]}<br /><em>{t.shareTitle[1]}</em></h2><p>{t.shareText}</p><a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="button cream">{t.appStoreButton} <ArrowUpRight size={20} /></a></div><div className="conversation" aria-label={t.conversationLabel}><div className="chat-context"><MessageCircle size={18} /><span>{t.conversationName}</span><span>{t.peopleCount}</span></div><div className="sent-card"><span>{t.sentEyebrow}</span><strong>{t.sentText[0]}<br />{t.sentText[1]}</strong><Wordmark /></div><div className="bubble"><b>Lucas</b><p>{t.lucasReply}</p><span>20:41</span></div><div className="bubble reply"><b>Bia</b><p>{t.biaReply}</p><span>20:42</span></div><span className="chat-caption">{t.chatCaption}</span></div></div></section>
      <section className="how wrap" id={howId}><div className="section-tag">{t.howTag}</div><h2>{t.howTitle[0]}<br /><em>{t.howTitle[1]}</em></h2><div className="steps">{steps.map((step, index) => <article key={step.title}><span>0{index + 1} <ArrowUpRight /></span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>
      <section className="closing wrap"><div><span className="overline">{t.closingOverline}</span><h2>{t.closingTitle[0]}<br /><em>{t.closingTitle[1]}</em></h2></div><a className="round-link download-round" href={appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label={t.appStoreLabel}><Smartphone /><span>{t.download}</span></a></section>
    </main>
    <footer className="footer wrap"><a href={homeHref} aria-label={t.backToTop}><Wordmark /></a><span>{t.footerLine}</span><a href={pt ? '/privacidade' : '/privacy-policy'}>{t.privacy}</a><a href={`#${howId}`}>{t.howNav} <ArrowUpRight size={15} /></a></footer>
  </div>;
}
