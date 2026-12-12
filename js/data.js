/* Dados do mock. Tudo aqui é conferível no Inventário da vitrine de IA (vault). Sem números inventados. */
window.MOCK={
 caps:[
  {n:'01',t:'Roteiro',s:'int',d:'Roteiro, storyboard e direção de cena com agentes de IA. A pessoa aprova o plano antes de qualquer geração.',tools:['Claude','Codex','Gemini','Obsidian'],proof:'Processo com portões de aprovação documentado internamente. Sem peça pública ainda.'},
  {n:'02',t:'Imagem',s:'soon',d:'Quadros-chave, moodboards e cenários gerados para validar o visual antes de gravar ou animar.',tools:['Google Flow','Higgsfield','Gemini','Magnific','Blender'],proof:'Há imagens geradas em arquivo. Exemplos entram aqui quando o dono liberar.'},
  {n:'03',t:'Vídeo generativo',s:'soon',d:'Planos gerados por IA para inserts, aberturas, partículas e cenas impossíveis de gravar.',tools:['Seedance (Higgsfield)','Google Flow (Veo)'],proof:'Existem vídeos de teste gerados em arquivo. Nenhum identificado como já publicado.'},
  {n:'04',t:'Voz e dublagem',s:'soon',d:'Locução, dublagem e versões em outros idiomas com voz sintética de qualidade, sempre com autorização de quem empresta a voz.',tools:['ElevenLabs'],proof:'Existe o reel do Mentors Podcast com voz ElevenLabs (02/12/2026). Aguarda liberação para exibir.'},
  {n:'05',t:'Trilha e som',s:'int',d:'Trilha, efeitos sonoros e limpeza de áudio, com biblioteca própria de referências para edição.',tools:['ElevenLabs Music e SFX','Biblioteca de trilhas'],proof:'Sem peça pública identificada.'},
  {n:'06',t:'Edição e cor',s:'int',d:'Montagem, legendas, zoom e cortes automáticos, motion graphics e cor no DaVinci Resolve com ferramentas próprias.',tools:['DaVinci Resolve','Remotion','BLADE (cor)','Whisper'],proof:'39 vídeos tutoriais do portal foram montados por pipeline automático (uso interno).'},
  {n:'07',t:'Automação',s:'int',d:'Fluxos que eliminam o trabalho repetido: briefing, avisos, e-mails, cobranças e entrega.',tools:['n8n','Resend','Cron do Mentors','Hermes'],proof:'Rodam no portal e na VPS do estúdio. Interno.'},
  {n:'08',t:'Agentes e atendimento',s:'soon',d:'Chatwoot e agentes de IA respondendo no WhatsApp com a voz da marca, e passando para humano quando precisa.',tools:['Chatwoot','Agentes de IA','Claude','Hermes'],proof:'Já é serviço citado no site atual. Case com cliente real só com autorização.'},
  {n:'09',t:'Software',s:'pub',d:'Sites, apps e sistemas sob medida. A produtora programa as próprias ferramentas.',tools:['Next.js','Supabase','Flutter','Tauri','Rust','Kotlin','Firebase','Python','React','TypeScript','GitHub','Antigravity'],proof:'O próprio mentorsstudio.com.br e o portal Mentors OS são feitos pela equipe.'}
 ],
 tag:{pub:'Prova pública',soon:'A liberar',int:'Interno'},
 soft:[
  ['Mentors OS','Portal da equipe e do cliente: tarefas, reservas, financeiro, CRM, entregas e aprovação. Em produção.','pub'],
  ['Hub','Escritório virtual dentro do portal, com clima de Porto Velho e vida própria.','int'],
  ['MAXCAM','Câmera de cinema para Android (Camera2 e OpenGL), versão 2.2.1.','soon'],
  ['Freya','Aplicativo desktop (Tauri, Rust e React) de uso próprio.','int'],
  ['Bifrost','Ilha de atalhos para desktop com mascotes Huginn e Muninn.','int'],
  ['FOCAL','Seleção de fotos com IA para fotógrafos: o app escolhe, você decide.','soon']
 ],
 services:[
  {t:'Crescimento e comercial',d:'Tráfego, Google Meu Negócio, CRM e automação.',x:['Estratégia comercial e tráfego pago','Google Meu Negócio e Analytics','CRM e automação comercial sob medida','Do primeiro clique ao fechamento, com processo claro']},
  {t:'IA e tecnologia',d:'Atendimento no WhatsApp, sites e software sob medida.',x:['Chatwoot, bots e agentes de IA no WhatsApp','Sites de alta conversão e landing pages','Apps e software sob medida para a sua empresa','Integração com o Portal do cliente (Mentors OS)']},
  {t:'Audiovisual e estúdio',d:'Filme, foto e estúdio em Porto Velho.',x:['Filmmaker, videomaker, comerciais e fotografia','Cobertura de eventos e casamentos','Podcasts, cursos e gravações em estúdio','Locação das três salas por R$ 250/hora']},
  {t:'Marca e conteúdo',d:'Identidade visual, posicionamento e direção criativa.',x:['Branding, identidade visual e design','Posicionamento para empresas e pessoa física','Direção criativa para blogueiras e creators']},
  {t:'Vídeo com IA',d:'Do roteiro ao render, com direção humana.',x:['Roteiro e storyboard','Imagens e vídeo generativos','Voz e dublagem','Montagem final com revisão humana']}
 ],
 cases:[
  {id:'yt1',t:'Paulo e Willian, fundadores da Vértice Construtora',c:'Mentors Podcast',k:'podcast',s:'Podcast',img:'assets/yt-kxbL3LNCl20.jpg',url:'https://www.youtube.com/watch?v=kxbL3LNCl20',cta:'Assistir no YouTube',d:'Episódio completo do Mentors Podcast, gravado no nosso estúdio. Fonte: canal público do YouTube e seção de episódios do site atual.'},
  {id:'yt2',t:'A boss vai embora?',c:'Mentors Studio',k:'video',s:'Vídeo de conteúdo',img:'assets/yt-b6qG2bnL2Tg.jpg',url:'https://www.youtube.com/watch?v=b6qG2bnL2Tg',cta:'Assistir no YouTube',d:'Vídeo do canal Mentors Studio. Fonte: canal público do YouTube e seção de episódios do site atual.'},
  {id:'yt3',t:'Bora gravar com o Mentors Studio, vlog 001',c:'Mentors Studio',k:'video',s:'Vlog de bastidor',img:'assets/yt-qWr4vPNIwTw.jpg',url:'https://www.youtube.com/watch?v=qWr4vPNIwTw',cta:'Assistir no YouTube',d:'Vlog de bastidor do estúdio. Fonte: canal público do YouTube e seção de episódios do site atual.'},
  {id:'ig1',t:'Cobertura em campo, publicação no Instagram',c:'Instagram do estúdio',k:'instagram',s:'Foto e conteúdo',img:'assets/cases/ig-01.jpg',url:'https://www.instagram.com/p/DgLXP9cploS/',cta:'Ver no Instagram',d:'Publicação do feed do estúdio, exibida na página /cases do site atual (feed conectado). A legenda original está no Instagram.'},
  {id:'ig2',t:'Publicação no Instagram do estúdio',c:'Instagram do estúdio',k:'instagram',s:'Foto e conteúdo',img:'assets/cases/ig-02.jpg',url:'https://www.instagram.com/p/DgLXL83p9oR/',cta:'Ver no Instagram',d:'Publicação do feed do estúdio, exibida na página /cases do site atual. A legenda original está no Instagram.'},
  {id:'ig3',t:'Publicação com @samarahsmiith',c:'Instagram do estúdio',k:'instagram',s:'Foto e conteúdo',img:'assets/cases/ig-03.jpg',url:'https://www.instagram.com/p/Df2R6dSpNdZ/',cta:'Ver no Instagram',d:'Publicação do feed do estúdio com a videomaker da equipe, exibida em /cases no site atual.'},
  {id:'ig4',t:'Publicação com @samarahsmiith (2)',c:'Instagram do estúdio',k:'instagram',s:'Foto e conteúdo',img:'assets/cases/ig-04.jpg',url:'https://www.instagram.com/p/Df2R0NWpy-q/',cta:'Ver no Instagram',d:'Publicação do feed do estúdio, exibida em /cases no site atual.'},
  {id:'ig5',t:'Publicação com @samarahsmiith (3)',c:'Instagram do estúdio',k:'instagram',s:'Foto e conteúdo',img:'assets/cases/ig-05.jpg',url:'https://www.instagram.com/p/Df2Rux9JK3q/',cta:'Ver no Instagram',d:'Publicação do feed do estúdio, exibida em /cases no site atual.'}
 ],
 team:[['Adriana Ferreira','Sócia fundadora'],['Lucas Ramos','Sócio fundador, comercial'],['Paulo Adriel','Sócio fundador, especialista em IA'],['Gabriel Fonseca','Tráfego pago'],['Levi Fernandes','Branding e design'],['Falyne Nascimento','Financeiro'],['Endrew','Fotógrafo e editor'],['George Henrique','Fotógrafo'],['Guxta Monteiro','Filmmaker e editor'],['Marlom Farias','Filmmaker e editor'],['Samarah Smith','Videomaker e mobile'],['Talita Cesar','Publicitária e videomaker mobile']],
 eps:[
  {t:'Paulo e Willian, fundadores da Vértice Construtora',c:'Mentors Podcast',id:'kxbL3LNCl20'},
  {t:'A boss vai embora?',c:'Mentors Studio',id:'b6qG2bnL2Tg'},
  {t:'Bora gravar com o Mentors Studio, vlog 001',c:'Mentors Studio',id:'qWr4vPNIwTw'}
 ],
 cfgFormats:['Comercial','Reel vertical','Podcast','Evento'],
 cfgAI:['Roteiro','Imagens geradas','Vídeo generativo','Voz e dublagem','Legendas e cortes','Atendimento no WhatsApp'],
 flow:{base:['Briefing','Proposta e referência','Gravação ou geração','Edição e cor','Entrega no portal']}
};
