/* >>> js/data.js */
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

;
/* >>> assets/logos/logos.js */
window.MENTORS_LOGOS={
 "aviso": "Substitua qualquer arquivo mantendo o nome, ou edite este manifesto. Logos da marca vieram de C:/Users/paulo/Downloads/Logo Mentors (banco do dono).",
 "marca": [
  {
   "id": "mentors-studio-horizontal-claro",
   "nome": "Mentors Studio horizontal claro",
   "arquivo": "mentors-studio-horizontal-claro-400.png",
   "uso": "cabecalho (fundo preto), rodape"
  },
  {
   "id": "mentors-studio-horizontal-escuro",
   "nome": "Mentors Studio horizontal escuro",
   "arquivo": "mentors-studio-horizontal-escuro-400.png",
   "uso": "fundo papel/amarelo"
  },
  {
   "id": "mentors-studio-horizontal-amarelo",
   "nome": "Mentors Studio horizontal amarelo",
   "arquivo": "mentors-studio-horizontal-amarelo-400.png",
   "uso": "rodape, fundo preto"
  },
  {
   "id": "mentors-studio-vertical-amarelo",
   "nome": "Mentors Studio vertical amarelo",
   "arquivo": "mentors-studio-vertical-amarelo-1200.png",
   "uso": "hero (grande, com motion)"
  },
  {
   "id": "mentors-studio-vertical-claro",
   "nome": "Mentors Studio vertical claro",
   "arquivo": "mentors-studio-vertical-claro-400.png",
   "uso": "centro da orbita de ferramentas"
  },
  {
   "id": "mentors-studio-vertical-escuro",
   "nome": "Mentors Studio vertical escuro",
   "arquivo": "mentors-studio-vertical-escuro-400.png",
   "uso": "secao amarela (versao escura)"
  },
  {
   "id": "mentors-podcast-1-amarelo",
   "nome": "Mentors Podcast amarelo",
   "arquivo": "mentors-podcast-1-amarelo-400.png",
   "uso": "podcast: selo sobre fundo preto"
  },
  {
   "id": "mentors-podcast-2-escuro",
   "nome": "Mentors Podcast escuro",
   "arquivo": "mentors-podcast-2-escuro-400.png",
   "uso": "podcast em fundo papel/amarelo"
  },
  {
   "id": "mentors-podcast-3-claro",
   "nome": "Mentors Podcast claro",
   "arquivo": "mentors-podcast-3-claro-1200.png",
   "uso": "podcast: elemento gigante do fundo animado"
  }
 ],
 "ferramentas": [
  {
   "id": "claude",
   "nome": "Claude",
   "categoria": "IA de texto e código",
   "arquivo": "ferramentas/claude.svg",
   "tipo": "logo-real",
   "fonte": "lobe-icons (lobehub/lobe-icons)",
   "licenca": "MIT (código); marca é da Anthropic",
   "aliases": [
    "claude"
   ]
  },
  {
   "id": "codex",
   "nome": "Codex",
   "categoria": "IA de código",
   "arquivo": "ferramentas/codex.svg",
   "tipo": "logo-real",
   "fonte": "lobe-icons",
   "licenca": "MIT; marca é da OpenAI",
   "aliases": [
    "codex"
   ]
  },
  {
   "id": "gemini",
   "nome": "Gemini",
   "categoria": "IA multimodal",
   "arquivo": "ferramentas/gemini.svg",
   "tipo": "logo-real",
   "fonte": "lobe-icons",
   "licenca": "MIT; marca é do Google",
   "aliases": [
    "gemini"
   ]
  },
  {
   "id": "elevenlabs",
   "nome": "ElevenLabs",
   "categoria": "Voz e áudio",
   "arquivo": "ferramentas/elevenlabs.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons",
   "licenca": "CC0; marca é da ElevenLabs",
   "aliases": [
    "elevenlabs"
   ]
  },
  {
   "id": "remotion",
   "nome": "Remotion",
   "categoria": "Vídeo programático",
   "arquivo": "ferramentas/remotion.svg",
   "tipo": "logo-real",
   "fonte": "svgl (pheralb/svgl)",
   "licenca": "MIT; marca é da Remotion",
   "aliases": [
    "remotion"
   ]
  },
  {
   "id": "davinci",
   "nome": "DaVinci Resolve",
   "categoria": "Edição e cor",
   "arquivo": "ferramentas/davinci.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons",
   "licenca": "CC0; marca é da Blackmagic Design",
   "aliases": [
    "davinci"
   ]
  },
  {
   "id": "blender",
   "nome": "Blender",
   "categoria": "3D",
   "arquivo": "ferramentas/blender.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons",
   "licenca": "CC0; marca é da Blender Foundation",
   "aliases": [
    "blender"
   ]
  },
  {
   "id": "n8n",
   "nome": "n8n",
   "categoria": "Automação",
   "arquivo": "ferramentas/n8n.svg",
   "tipo": "logo-real",
   "fonte": "lobe-icons",
   "licenca": "MIT; marca é da n8n",
   "aliases": [
    "n8n"
   ]
  },
  {
   "id": "chatwoot",
   "nome": "Chatwoot",
   "categoria": "Atendimento",
   "arquivo": "ferramentas/chatwoot.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons",
   "licenca": "CC0; marca é da Chatwoot",
   "aliases": [
    "chatwoot"
   ]
  },
  {
   "id": "resend",
   "nome": "Resend",
   "categoria": "E-mail",
   "arquivo": "ferramentas/resend.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons",
   "licenca": "CC0; marca é da Resend",
   "aliases": [
    "resend"
   ]
  },
  {
   "id": "supabase",
   "nome": "Supabase",
   "categoria": "Banco de dados",
   "arquivo": "ferramentas/supabase.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons",
   "licenca": "CC0; marca é da Supabase",
   "aliases": [
    "supabase"
   ]
  },
  {
   "id": "nextjs",
   "nome": "Next.js",
   "categoria": "Software",
   "arquivo": "ferramentas/nextjs.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons",
   "licenca": "CC0; marca é da Vercel",
   "aliases": [
    "next.js"
   ]
  },
  {
   "id": "flutter",
   "nome": "Flutter",
   "categoria": "Software",
   "arquivo": "ferramentas/flutter.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons",
   "licenca": "CC0; marca é do Google",
   "aliases": [
    "flutter"
   ]
  },
  {
   "id": "tauri",
   "nome": "Tauri",
   "categoria": "Software",
   "arquivo": "ferramentas/tauri.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons",
   "licenca": "CC0; marca é da Tauri",
   "aliases": [
    "tauri"
   ]
  },
  {
   "id": "google-flow",
   "nome": "Google Flow",
   "categoria": "Vídeo generativo (Google)",
   "arquivo": "ferramentas/google-flow.png",
   "tipo": "logo-real",
   "fonte": "ícone oficial gstatic.com/aitestkitchen/website/flow (labs.google/flow)",
   "licenca": "marca é do Google",
   "aliases": [
    "google flow"
   ]
  },
  {
   "id": "higgsfield",
   "nome": "Higgsfield",
   "categoria": "Imagem e vídeo generativo",
   "arquivo": "ferramentas/higgsfield.png",
   "tipo": "logo-real",
   "fonte": "apple-touch-icon oficial higgsfield.ai/apple-icon.png",
   "licenca": "marca é da Higgsfield",
   "aliases": [
    "higgsfield"
   ]
  },
  {
   "id": "seedance",
   "nome": "Seedance",
   "categoria": "Vídeo generativo (ByteDance Seed)",
   "arquivo": "ferramentas/seedance.svg",
   "tipo": "logo-real",
   "fonte": "@lobehub/icons-static-svg 1.107.0 (marca ByteDance Seed, idêntica ao favicon oficial seed.bytedance.com/seedance)",
   "licenca": "MIT (código); marca é da ByteDance",
   "aliases": [
    "seedance"
   ]
  },
  {
   "id": "veo",
   "nome": "Veo",
   "categoria": "Vídeo generativo (Google DeepMind)",
   "arquivo": "ferramentas/veo.svg",
   "tipo": "logo-real",
   "fonte": "ícone oficial storage.googleapis.com/gdm-deepmind-com-prod-public/icons (página deepmind.google/models/veo; Veo não tem logomarca própria, só o nome em texto)",
   "licenca": "marca é do Google DeepMind",
   "aliases": [
    "veo"
   ]
  },
  {
   "id": "whisper",
   "nome": "Whisper",
   "categoria": "Transcrição (OpenAI)",
   "arquivo": "ferramentas/whisper.svg",
   "tipo": "logo-real",
   "fonte": "@lobehub/icons-static-svg 1.107.0 (marca OpenAI; Whisper é modelo da OpenAI e não tem logomarca própria)",
   "licenca": "MIT (código); marca é da OpenAI",
   "aliases": [
    "whisper"
   ]
  },
  {
   "id": "hermes",
   "nome": "Hermes",
   "categoria": "Agentes (Nous Research)",
   "arquivo": "ferramentas/hermes.svg",
   "tipo": "logo-real",
   "fonte": "@lobehub/icons-static-svg 1.107.0 (Hermes Agent)",
   "licenca": "MIT (código); marca é da Nous Research",
   "aliases": [
    "hermes"
   ]
  },
  {
   "id": "obsidian",
   "nome": "Obsidian",
   "categoria": "Notas e conhecimento",
   "arquivo": "ferramentas/obsidian.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons 16.40.0",
   "licenca": "CC0; marca é da Obsidian (Dynalist Inc.)",
   "aliases": [
    "obsidian"
   ]
  },
  {
   "id": "antigravity",
   "nome": "Antigravity",
   "categoria": "IDE com agentes (Google)",
   "arquivo": "ferramentas/antigravity.svg",
   "tipo": "logo-real",
   "fonte": "@lobehub/icons-static-svg 1.107.0",
   "licenca": "MIT (código); marca é do Google",
   "aliases": [
    "antigravity"
   ]
  },
  {
   "id": "magnific",
   "nome": "Magnific",
   "categoria": "Ampliação e refino de imagem",
   "arquivo": "ferramentas/magnific.svg",
   "tipo": "logo-real",
   "fonte": "favicon oficial media.magnific.com/magnific-favicons (magnific.com); quadrado preto com M branco, invertido por CSS no fundo escuro",
   "licenca": "marca é da Magnific (Freepik)",
   "aliases": [
    "magnific"
   ],
   "inverter": true
  },
  {
   "id": "rust",
   "nome": "Rust",
   "categoria": "Software",
   "arquivo": "ferramentas/rust.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons 16.40.0",
   "licenca": "CC0; marca é da Rust Foundation",
   "aliases": [
    "rust"
   ]
  },
  {
   "id": "kotlin",
   "nome": "Kotlin",
   "categoria": "Software",
   "arquivo": "ferramentas/kotlin.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons 16.40.0",
   "licenca": "CC0; marca é da JetBrains",
   "aliases": [
    "kotlin"
   ]
  },
  {
   "id": "firebase",
   "nome": "Firebase",
   "categoria": "Software",
   "arquivo": "ferramentas/firebase.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons 16.40.0",
   "licenca": "CC0; marca é do Google",
   "aliases": [
    "firebase"
   ]
  },
  {
   "id": "python",
   "nome": "Python",
   "categoria": "Software",
   "arquivo": "ferramentas/python.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons 16.40.0",
   "licenca": "CC0; marca é da Python Software Foundation",
   "aliases": [
    "python"
   ]
  },
  {
   "id": "react",
   "nome": "React",
   "categoria": "Software",
   "arquivo": "ferramentas/react.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons 16.40.0",
   "licenca": "CC0; marca é da Meta",
   "aliases": [
    "react"
   ]
  },
  {
   "id": "typescript",
   "nome": "TypeScript",
   "categoria": "Software",
   "arquivo": "ferramentas/typescript.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons 16.40.0",
   "licenca": "CC0; marca é da Microsoft",
   "aliases": [
    "typescript"
   ]
  },
  {
   "id": "github",
   "nome": "GitHub",
   "categoria": "Código e versionamento",
   "arquivo": "ferramentas/github.svg",
   "tipo": "logo-real",
   "fonte": "simple-icons 16.40.0",
   "licenca": "CC0; marca é da GitHub (Microsoft)",
   "aliases": [
    "github"
   ]
  }
 ]
};
;
/* >>> data-clientes/clientes.js */
window.CLIENTES=[{"slug":"black-white-studium","nome":"Black White Studium","segmento":null,"tipo_cliente":"empresa","cidade":null,"logo":true,"logo_arquivo":"assets/clientes/black-white-studium/logo.webp","fotos":[{"arquivo":"assets/clientes/black-white-studium/foto-1.webp","thumb":"assets/clientes/black-white-studium/foto-1-thumb.webp"},{"arquivo":"assets/clientes/black-white-studium/foto-2.webp","thumb":"assets/clientes/black-white-studium/foto-2-thumb.webp"},{"arquivo":"assets/clientes/black-white-studium/foto-3.webp","thumb":"assets/clientes/black-white-studium/foto-3-thumb.webp"},{"arquivo":"assets/clientes/black-white-studium/foto-4.webp","thumb":"assets/clientes/black-white-studium/foto-4-thumb.webp"}],"canais":[],"servicos":["Contrato fixo (escopo não detalhado no portal)"],"desde":null,"desde_obs":"data de início não registrada no portal (cadastro importado em 15/10/2026)","autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"fonte":"Portal Mentors OS (studio_clients/studio_projects, SELECT somente leitura, 11/12/2026)","observacoes":"Só há o projeto 'Contrato Fixo'; canais e escopo não estão no portal. Capa do cadastro é só logo miniatura, descartada.","consentimento_cliente":"nao_registrado","categoria":"empresa","logo_status":"ok","avatar":null,"instagram":{"handle":"@blackwhitestudium","url":"https://www.instagram.com/blackwhitestudium/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. instagram.com/blackwhitestudium: bio \"BW Hair Precision- PVH\", Porto Velho-RO, Av. 7 de setembro, 1937, tel 3224-7808; mesmo endereço da ficha do Black White Studium (santoguia/cylex, Nossa Sra. das Graças). Bate nome, segmento e endereço.","outros":[]},"ordem":1,"visivel":true,"fonte_drive":"A/Black White; portal (logo)","instagram_status":"confirmado","imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/black-white-studium/principal-1x1.webp","thumb":"assets/clientes/black-white-studium/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/black-white-studium/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"logo BW Hair Precision (portal)","descricao_verificada":"logo aberta e conferida"}},{"slug":"phd-concursos","nome":"PHD Concursos","segmento":"Preparatório para concursos públicos","tipo_cliente":"empresa","cidade":null,"logo":true,"logo_arquivo":"assets/clientes/phd-concursos/logo.webp","fotos":[{"arquivo":"assets/clientes/phd-concursos/foto-1.webp","thumb":"assets/clientes/phd-concursos/foto-1-thumb.webp"},{"arquivo":"assets/clientes/phd-concursos/foto-2.webp","thumb":"assets/clientes/phd-concursos/foto-2-thumb.webp"},{"arquivo":"assets/clientes/phd-concursos/foto-3.webp","thumb":"assets/clientes/phd-concursos/foto-3-thumb.webp"},{"arquivo":"assets/clientes/phd-concursos/foto-4.webp","thumb":"assets/clientes/phd-concursos/foto-4-thumb.webp"}],"canais":[{"tipo":"youtube","handle_ou_url_publica":"(canal público não identificado com certeza)","o_que_a_gente_faz":"Projeto 'YouTube' no portal (roteiro, edição, miniatura e publicação conforme o escopo do projeto)","status":"gestão provada pelo portal; identificador público a confirmar com o dono"},{"tipo":"meta_business","handle_ou_url_publica":"Facebook: facebook.com/phdconcursospublicos","o_que_a_gente_faz":"Projeto 'Tráfego' no portal (gestão de tráfego pago; plataforma de anúncio não registrada no portal)","status":"gestão provada pelo portal; identificador público a confirmar com o dono"},{"tipo":"instagram","handle_ou_url_publica":"@phdconcursospublicos (identificado por busca pública)","o_que_a_gente_faz":"Projetos de conteúdo no portal (reels, post, carrossel, card, corte)","status":"gestão provada pelo portal; identificador público a confirmar com o dono"}],"servicos":["Gestão de tráfego pago","Conteúdo para redes (reels, post, carrossel, card, corte)","Vídeo para YouTube","Estratégia","Contrato fixo"],"desde":null,"desde_obs":"data de início não registrada no portal (cadastro importado em 15/10/2026)","autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"fonte":"Portal Mentors OS (studio_clients/studio_projects, SELECT somente leitura, 11/12/2026)","observacoes":"Projetos no portal: Tráfego, YouTube, Reels, Post, Carrossel, Card, Corte, Estratégia, Contrato Fixo, Avulso. Fotos do Drive (evento e aula).","consentimento_cliente":"nao_registrado","categoria":"empresa","logo_status":"ok","avatar":null,"instagram":{"handle":"@phdconcursospublicos","url":"https://www.instagram.com/phdconcursospublicos/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. phdconcursos.com.br (home e /contato) linka instagram.com/phdconcursospublicos; Facebook do mesmo nome citado pelo portal.","outros":[]},"ordem":2,"visivel":true,"fonte_drive":"A/PHD Concursos; B/PHD Concursos (só contrato/documentos, não baixado)","instagram_status":"confirmado","imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/phd-concursos/principal-1x1.webp","thumb":"assets/clientes/phd-concursos/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/phd-concursos/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"logo PHD Concursos (portal)","descricao_verificada":"logo aberta e conferida"}},{"slug":"zampi-auto-pecas","nome":"Zampi Auto Peças","categoria":"empresa","tipo_cliente":"empresa","segmento":"Autopeças","cidade":null,"logo":true,"logo_arquivo":"assets/clientes/zampi-auto-pecas/logo.webp","logo_status":"ok","avatar":null,"fotos":[{"arquivo":"assets/clientes/zampi-auto-pecas/foto-1.webp","thumb":"assets/clientes/zampi-auto-pecas/foto-1-thumb.webp"},{"arquivo":"assets/clientes/zampi-auto-pecas/foto-2.webp","thumb":"assets/clientes/zampi-auto-pecas/foto-2-thumb.webp"},{"arquivo":"assets/clientes/zampi-auto-pecas/foto-3.webp","thumb":"assets/clientes/zampi-auto-pecas/foto-3-thumb.webp"},{"arquivo":"assets/clientes/zampi-auto-pecas/foto-4.webp","thumb":"assets/clientes/zampi-auto-pecas/foto-4-thumb.webp"}],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@zampiautopecas","url":"https://www.instagram.com/zampiautopecas/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":3,"visivel":true,"fonte_drive":"A/Zampi Auto Peças; B/Zampi Auto Peças (só contrato, não baixado)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/zampi-auto-pecas/principal-1x1.webp","thumb":"assets/clientes/zampi-auto-pecas/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/zampi-auto-pecas/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"A/Zampi Auto Peças/Logo/Amarelo/01.png","descricao_verificada":"logo aberta e conferida"}},{"slug":"posto-papagaio","nome":"Posto Papagaio","categoria":"empresa","tipo_cliente":"empresa","segmento":"Posto de combustível e conveniência","cidade":null,"logo":true,"logo_arquivo":"assets/clientes/posto-papagaio/logo.webp","logo_status":"ok","avatar":null,"fotos":[{"arquivo":"assets/clientes/posto-papagaio/foto-1.webp","thumb":"assets/clientes/posto-papagaio/foto-1-thumb.webp"},{"arquivo":"assets/clientes/posto-papagaio/foto-2.webp","thumb":"assets/clientes/posto-papagaio/foto-2-thumb.webp"},{"arquivo":"assets/clientes/posto-papagaio/foto-3.webp","thumb":"assets/clientes/posto-papagaio/foto-3-thumb.webp"},{"arquivo":"assets/clientes/posto-papagaio/foto-4.webp","thumb":"assets/clientes/posto-papagaio/foto-4-thumb.webp"}],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@autopostopapagaiosolimoes","url":"https://www.instagram.com/autopostopapagaiosolimoes/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[{"handle":"@shellcafeconveniencia_24h","url":"https://www.instagram.com/shellcafeconveniencia_24h/"}]},"ordem":4,"visivel":true,"fonte_drive":"A/Posto Papagaio; B/Posto Papagaio, B/Posto Papagaio Conveniência (só contratos, não baixados); logo: APP - POSTOS SOLIMOES/marca","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/posto-papagaio/principal-1x1.webp","thumb":"assets/clientes/posto-papagaio/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/posto-papagaio/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"APP - POSTOS SOLIMOES/marca/logo-papagaio-solimoes-original.jpg","descricao_verificada":"logo aberta e conferida"}},{"slug":"posto-solimoes","nome":"Posto Solimões","categoria":"empresa","tipo_cliente":"empresa","segmento":"Posto de combustível","cidade":null,"logo":true,"logo_arquivo":"assets/clientes/posto-solimoes/logo.webp","logo_status":"ok","avatar":null,"fotos":[],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@autopostosolimoes","url":"https://www.instagram.com/autopostosolimoes/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":5,"visivel":true,"fonte_drive":"B/Posto Solimões (só contrato, não baixado); logo: APP - POSTOS SOLIMOES/marca","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/posto-solimoes/principal-1x1.webp","thumb":"assets/clientes/posto-solimoes/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/posto-solimoes/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"APP - POSTOS SOLIMOES/marca/logo-solimoes-original.jpg","descricao_verificada":"logo aberta e conferida"}},{"slug":"slim-fit","nome":"Slim Fit","segmento":"Refeições congeladas saudáveis","tipo_cliente":"empresa","cidade":null,"logo":true,"logo_arquivo":"assets/clientes/slim-fit/logo.webp","fotos":[],"canais":[{"tipo":"youtube","handle_ou_url_publica":"(canal não identificado)","o_que_a_gente_faz":"Projeto 'YouTube' no portal (roteiro, edição, miniatura e publicação conforme o escopo do projeto)","status":"gestão provada pelo portal; identificador público a confirmar com o dono"},{"tipo":"instagram","handle_ou_url_publica":"@slimfit.marmitas (identificado por busca pública)","o_que_a_gente_faz":"Projetos de conteúdo no portal (reels, post, carrossel, card, corte)","status":"gestão provada pelo portal; identificador público a confirmar com o dono"}],"servicos":["Conteúdo para redes (reels, card, carrossel, corte)","Vídeo para YouTube","Foto e captação","Contrato fixo"],"desde":null,"desde_obs":"data de início não registrada no portal (cadastro importado em 15/10/2026)","autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"fonte":"Portal Mentors OS (studio_clients/studio_projects, SELECT somente leitura, 11/12/2026)","observacoes":"Projetos no portal: YouTube, Reels, Card, Carrossel, Corte, Foto, Captação, Contrato Fixo, Avulso. A capa do cadastro é foto de banco de imagens (folha), descartada.","consentimento_cliente":"nao_registrado","categoria":"empresa","logo_status":"ok","avatar":null,"instagram":{"handle":"@slimfit.marmitas","url":"https://www.instagram.com/slimfit.marmitas/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. portovelho.congeladosslimfit.com.br (site oficial, loja Porto Velho) linka instagram.com/slimfit.marmitas; bio \"SLIM FIT marmita saudável congelada PVH e Ariquemes\".","outros":[]},"ordem":6,"visivel":true,"fonte_drive":"portal (logo); A/Bruna e Márcio/02 - Slim Fit (só capas de conteúdo, não usadas)","instagram_status":"confirmado","imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/slim-fit/principal-1x1.webp","thumb":"assets/clientes/slim-fit/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/slim-fit/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"logo Slim Fit (portal)","descricao_verificada":"logo aberta e conferida"}},{"slug":"aqui-entre-nos","nome":"Aqui Entre Nós","categoria":"projeto","tipo_cliente":"projeto","segmento":"Projeto de acolhimento e bem-estar","cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/aqui-entre-nos/avatar-1x1.webp","fotos":[{"arquivo":"assets/clientes/aqui-entre-nos/foto-1.webp","thumb":"assets/clientes/aqui-entre-nos/foto-1-thumb.webp"},{"arquivo":"assets/clientes/aqui-entre-nos/foto-2.webp","thumb":"assets/clientes/aqui-entre-nos/foto-2-thumb.webp"},{"arquivo":"assets/clientes/aqui-entre-nos/foto-3.webp","thumb":"assets/clientes/aqui-entre-nos/foto-3-thumb.webp"},{"arquivo":"assets/clientes/aqui-entre-nos/foto-4.webp","thumb":"assets/clientes/aqui-entre-nos/foto-4-thumb.webp"}],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@aquientrenos.psi","url":"https://www.instagram.com/aquientrenos.psi/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":7,"visivel":true,"fonte_drive":"A/Aqui Entre Nós; portal (arte do ícone como avatar)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/aqui-entre-nos/avatar-1x1.webp","thumb":"assets/clientes/aqui-entre-nos/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/aquientrenos.psi/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"}},{"slug":"brasil-digital","nome":"Brasil Digital","categoria":"empresa","tipo_cliente":"empresa","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/brasil-digital/avatar-1x1.webp","fotos":[],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@brasildigitaltelecom","url":"https://www.instagram.com/brasildigitaltelecom/","status":"confirmado","evidencia":"Dono confirmou em 2026-12-11 que o cliente e a Brasil Digital e que @brasildigitaltelecom esta correto.","o_que_falta":"Dono confirmar se o cliente é a Brasil Digital Telecom."},"ordem":8,"visivel":true,"fonte_drive":"B/Brasil Digital (só contrato, não baixado)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/brasil-digital/avatar-1x1.webp","thumb":"assets/clientes/brasil-digital/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/brasildigitaltelecom/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"conexao-360","nome":"Conexão 360","categoria":"projeto","tipo_cliente":"projeto","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/conexao-360/avatar-1x1.webp","fotos":[],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@conexaoempresarial360","url":"https://www.instagram.com/conexaoempresarial360/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":9,"visivel":true,"fonte_drive":"B/Conexão 360 (só contrato, não baixado)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/conexao-360/avatar-1x1.webp","thumb":"assets/clientes/conexao-360/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/conexaoempresarial360/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"plenitude","nome":"Plenitude","categoria":"projeto","tipo_cliente":"projeto","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/plenitude/avatar-1x1.webp","fotos":[],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@plenitude.educacao","url":"https://www.instagram.com/plenitude.educacao/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":10,"visivel":true,"fonte_drive":"B/Plenitude (apostila e aula, não baixadas)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/plenitude/avatar-1x1.webp","thumb":"assets/clientes/plenitude/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/plenitude.educacao/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"associacao","nome":"Associação Cultural, Educacional e de Promoção Social do Bairro Flamboyant","categoria":"instituicao","tipo_cliente":"instituicao","segmento":null,"cidade":null,"logo":true,"logo_arquivo":"assets/clientes/associacao/logo.webp","logo_status":"ok","avatar":null,"fotos":[],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":null,"url":null,"status":"nao_encontrado","evidencia":"Busca web (<nome> Porto Velho instagram / Rondônia) sem perfil ligado ao cliente por site oficial, ficha ou material do Drive.","o_que_falta":"Dono informar o @ (ou \"sem instagram\")."},"ordem":11,"visivel":true,"fonte_drive":"A/Associação (nome completo a confirmar com o dono)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"nao_encontrado","imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/associacao/principal-1x1.webp","thumb":"assets/clientes/associacao/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/associacao/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750; fundo branco #FFFFFF","origem":"LOGO - ASCEF.pdf enviado pelo dono (versão colorida, lado esquerdo do PDF)","descricao_verificada":"Logo ASCEF em letras arredondadas azul-petróleo, marrom, laranja-escuro, laranja e laranja-claro com folha branca no F; texto 'Associação Cultural, Educacional e de Promoção Social do Bairro Flamboyant'."},"sigla":"ASCEF","nota_instagram":"dono enviou logo; sem instagram por enquanto"},{"slug":"bruna-londono","nome":"Bruna e Márcio (M100K)","segmento":"Mentoria para marmitarias","tipo_cliente":"pessoa","cidade":null,"logo":true,"logo_arquivo":"assets/clientes/bruna-londono/logo.webp","fotos":[{"arquivo":"assets/clientes/bruna-londono/foto-1.webp","thumb":"assets/clientes/bruna-londono/foto-1-thumb.webp"},{"arquivo":"assets/clientes/bruna-londono/foto-2.webp","thumb":"assets/clientes/bruna-londono/foto-2-thumb.webp"}],"canais":[{"tipo":"youtube","handle_ou_url_publica":"youtube.com/@Bruna.londono (identificado por busca pública)","o_que_a_gente_faz":"Projeto 'YouTube' no portal (roteiro, edição, miniatura e publicação conforme o escopo do projeto)","status":"gestão provada pelo portal; identificador público a confirmar com o dono"},{"tipo":"meta_business","handle_ou_url_publica":"(não identificado)","o_que_a_gente_faz":"Projeto 'Tráfego' no portal (gestão de tráfego pago; plataforma de anúncio não registrada no portal)","status":"gestão provada pelo portal; identificador público a confirmar com o dono"},{"tipo":"instagram","handle_ou_url_publica":"@bruna.londono (identificado por busca pública)","o_que_a_gente_faz":"Projetos de conteúdo no portal (reels, post, carrossel, card, corte)","status":"gestão provada pelo portal; identificador público a confirmar com o dono"}],"servicos":["Gestão de tráfego pago","Conteúdo para redes (reels, post, carrossel, card, corte)","Vídeo para YouTube","Estratégia","Contrato fixo","Cobrança mensal"],"desde":null,"desde_obs":"data de início não registrada no portal (cadastro importado em 15/10/2026)","autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"fonte":"Portal Mentors OS (studio_clients/studio_projects, SELECT somente leitura, 11/12/2026)","observacoes":"Logo oficial M100K da pasta Identidade do Drive. Duas peças de conteúdo como fotos (sem fotos pessoais/família, descartadas).","consentimento_cliente":"nao_registrado","categoria":"profissional","logo_status":"ok","avatar":null,"instagram":{"handle":"@bruna.londono","url":"https://www.instagram.com/bruna.londono/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","outros":[{"handle":"@marciolondono","url":"https://www.instagram.com/marciolondono/"},{"handle":"@imersaom100k","url":"https://www.instagram.com/imersaom100k/"}]},"ordem":14,"visivel":true,"fonte_drive":"A/Bruna e Márcio/01 - Bruna Londono/03 - Identidade M100K (logo); B/Bruna e Márcio (só contrato, não baixado)","instagram_status":"confirmado","imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/bruna-londono/principal-1x1.webp","thumb":"assets/clientes/bruna-londono/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/bruna-londono/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"A/Bruna e Márcio/01 - Bruna Londono/03 - Identidade M100K/LOGOS M100K (Oficial)/","descricao_verificada":"logo aberta e conferida"}},{"slug":"larissa-pires","nome":"Larissa Pires","categoria":"profissional","tipo_cliente":"pessoa","segmento":null,"cidade":null,"logo":true,"logo_arquivo":"assets/clientes/larissa-pires/logo.webp","logo_status":"ok","avatar":"assets/clientes/larissa-pires/avatar.webp","fotos":[{"arquivo":"assets/clientes/larissa-pires/foto-1.webp","thumb":"assets/clientes/larissa-pires/foto-1-thumb.webp"},{"arquivo":"assets/clientes/larissa-pires/foto-2.webp","thumb":"assets/clientes/larissa-pires/foto-2-thumb.webp"},{"arquivo":"assets/clientes/larissa-pires/foto-3.webp","thumb":"assets/clientes/larissa-pires/foto-3-thumb.webp"}],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@alarissapires","url":"https://www.instagram.com/alarissapires/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[{"handle":"@triunfofemininooficial","url":"https://www.instagram.com/triunfofemininooficial/"}]},"ordem":15,"visivel":true,"fonte_drive":"A/Larissa Pires/Identidade (logo Triunfo Feminino, foto de perfil); fotos: Curso/1 - Originais/Sony/JPG","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/larissa-pires/principal-1x1.webp","thumb":"assets/clientes/larissa-pires/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/larissa-pires/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"A/Larissa Pires/Identidade/Logo - Triunfo Feminino Cast/","descricao_verificada":"logo aberta e conferida"}},{"slug":"mauricio-amaral","nome":"Maurício Amaral","categoria":"profissional","tipo_cliente":"pessoa","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/mauricio-amaral/avatar-1x1.webp","fotos":[{"arquivo":"assets/clientes/mauricio-amaral/foto-1.webp","thumb":"assets/clientes/mauricio-amaral/foto-1-thumb.webp"},{"arquivo":"assets/clientes/mauricio-amaral/foto-2.webp","thumb":"assets/clientes/mauricio-amaral/foto-2-thumb.webp"},{"arquivo":"assets/clientes/mauricio-amaral/foto-3.webp","thumb":"assets/clientes/mauricio-amaral/foto-3-thumb.webp"}],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@mauricioamaral","url":"https://www.instagram.com/mauricioamaral/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":16,"visivel":true,"fonte_drive":"A/Mauricio Amaral (criativos e fotos)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/mauricio-amaral/avatar-1x1.webp","thumb":"assets/clientes/mauricio-amaral/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/mauricioamaral/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"}},{"slug":"patricia-pimenta","nome":"Patrícia Pimenta","categoria":"profissional","tipo_cliente":"pessoa","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/patricia-pimenta/avatar-1x1.webp","fotos":[{"arquivo":"assets/clientes/patricia-pimenta/foto-1.webp","thumb":"assets/clientes/patricia-pimenta/foto-1-thumb.webp"},{"arquivo":"assets/clientes/patricia-pimenta/foto-2.webp","thumb":"assets/clientes/patricia-pimenta/foto-2-thumb.webp"},{"arquivo":"assets/clientes/patricia-pimenta/foto-3.webp","thumb":"assets/clientes/patricia-pimenta/foto-3-thumb.webp"},{"arquivo":"assets/clientes/patricia-pimenta/foto-4.webp","thumb":"assets/clientes/patricia-pimenta/foto-4-thumb.webp"}],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@patriciapimenta_ma","url":"https://www.instagram.com/patriciapimenta_ma/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":17,"visivel":true,"fonte_drive":"A/Patrícia Pimenta (Pimenta Cast); B/Patricia Pimenta (só contrato/NF, não baixado)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/patricia-pimenta/avatar-1x1.webp","thumb":"assets/clientes/patricia-pimenta/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/patriciapimenta_ma/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"}},{"slug":"ligia-nazareno","nome":"Lígia Nazareno","categoria":"profissional","tipo_cliente":"pessoa","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/ligia-nazareno/avatar-1x1.webp","fotos":[{"arquivo":"assets/clientes/ligia-nazareno/foto-1.webp","thumb":"assets/clientes/ligia-nazareno/foto-1-thumb.webp"},{"arquivo":"assets/clientes/ligia-nazareno/foto-2.webp","thumb":"assets/clientes/ligia-nazareno/foto-2-thumb.webp"},{"arquivo":"assets/clientes/ligia-nazareno/foto-3.webp","thumb":"assets/clientes/ligia-nazareno/foto-3-thumb.webp"},{"arquivo":"assets/clientes/ligia-nazareno/foto-4.webp","thumb":"assets/clientes/ligia-nazareno/foto-4-thumb.webp"}],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@ligianazareno_","url":"https://www.instagram.com/ligianazareno_/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":18,"visivel":true,"fonte_drive":"A/Lígia Nazareno/01 - Foto","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/ligia-nazareno/avatar-1x1.webp","thumb":"assets/clientes/ligia-nazareno/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/ligianazareno_/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"}},{"slug":"aiko","nome":"Aiko","categoria":"profissional","tipo_cliente":"pessoa","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/aiko/avatar-1x1.webp","fotos":[],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@aikocontabilidade","url":"https://www.instagram.com/aikocontabilidade/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":19,"visivel":true,"fonte_drive":"A/Aiko (só vídeos e 2 HEIC, nenhuma imagem utilizável)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/aiko/avatar-1x1.webp","thumb":"assets/clientes/aiko/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/aikocontabilidade/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"}},{"slug":"ailton-piedade","nome":"Ailton Piedade","categoria":"profissional","tipo_cliente":"pessoa","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/ailton-piedade/avatar-1x1.webp","fotos":[],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@ctapremium_oficina","url":"https://www.instagram.com/ctapremium_oficina/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[{"handle":"@ailton_cta","url":"https://www.instagram.com/ailton_cta/"}]},"ordem":20,"visivel":true,"fonte_drive":"B/Ailton Piedade (só contrato/comprovantes, não baixados)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/ailton-piedade/avatar-1x1.webp","thumb":"assets/clientes/ailton-piedade/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/ctapremium_oficina/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"manu-alves","nome":"Manu Alves","categoria":"profissional","tipo_cliente":"pessoa","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/manu-alves/avatar-1x1.webp","fotos":[],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@manualves01","url":"https://www.instagram.com/manualves01/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":21,"visivel":true,"fonte_drive":"B/Manu Alves (só contrato, não baixado)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/manu-alves/avatar-1x1.webp","thumb":"assets/clientes/manu-alves/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/manualves01/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"herika-fontenele","nome":"Hérika Fontenele","categoria":"comunicacao politica","tipo_cliente":"pessoa","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/herika-fontenele/avatar-1x1.webp","fotos":[{"arquivo":"assets/clientes/herika-fontenele/foto-1.webp","thumb":"assets/clientes/herika-fontenele/foto-1-thumb.webp","descricao":"Hérika de óculos e camisa azul, sorrindo; arte de campanha 'Saúde é direito, saúde é dignidade!' (22122, PL).","origem":"Drive A/Hérika Fontenele/01 - Vídeo/01 - Editado/01/01 Capa.jpg"},{"arquivo":"assets/clientes/herika-fontenele/foto-2.webp","thumb":"assets/clientes/herika-fontenele/foto-2-thumb.webp","descricao":"Hérika de óculos e camisa azul em perfil; arte 'Saúde é coisa séria!' (22122).","origem":"Drive A/Hérika Fontenele/01 - Vídeo/01 - Editado/02/02 Capa.jpg"},{"arquivo":"assets/clientes/herika-fontenele/foto-3.webp","thumb":"assets/clientes/herika-fontenele/foto-3-thumb.webp","descricao":"Hérika de óculos escuros e camisa branca fazendo sinal de paz com as duas mãos; arte 'Contagem regressiva!' (22122).","origem":"Drive A/Hérika Fontenele/01 - Vídeo/01 - Editado/03/03 Capa.jpg"},{"arquivo":"assets/clientes/herika-fontenele/foto-4.webp","thumb":"assets/clientes/herika-fontenele/foto-4-thumb.webp","descricao":"Hérika de camisa branca com adesivo da campanha em rua de terra; capa de vídeo 22122.","origem":"Drive A/Hérika Fontenele/01 - Vídeo/01 - Editado/05/05 Capa.jpg"},{"arquivo":"assets/clientes/herika-fontenele/foto-5.webp","thumb":"assets/clientes/herika-fontenele/foto-5-thumb.webp","descricao":"Hérika de óculos e camisa branca com adesivo, em rua com muro de tijolos; capa de vídeo 22122.","origem":"Drive A/Hérika Fontenele/01 - Vídeo/01 - Editado/07/07 Capa.jpg"}],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@herika_fontenele","url":"https://www.instagram.com/herika_fontenele/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":22,"visivel":true,"fonte_drive":"A/Hérika Fontenele/01 - Vídeo/01 - Editado (capas 01,02,03,05,07); B/Herika Fontenele só contratos e NFs (nada usado); perfil: Instagram público","observacoes":"Cliente de comunicação política da Mentors; dono decidiu em 11/12/2026 que campanha, foto de perfil e trabalhos podem aparecer. 5 capas de vídeo/artes de campanha (adultos, sem documentos). Descartadas: capa com multidão (possíveis menores), capa com cartaz de outro candidato, capa com terceiros de costas.","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/herika-fontenele/avatar-1x1.webp","thumb":"assets/clientes/herika-fontenele/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/herika_fontenele/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido: mulher adulta de roupa branca sentada em banco de praça, sem menor/documento"},"card_tipografico":false,"faltam_imagens":false},{"slug":"mentors-podcast","nome":"Mentors Podcast","segmento":"Podcast do próprio estúdio","tipo_cliente":"marca_propria","cidade":null,"logo":true,"logo_arquivo":"assets/clientes/mentors-podcast/logo.webp","fotos":[{"arquivo":"assets/clientes/mentors-podcast/foto-1.webp","thumb":"assets/clientes/mentors-podcast/foto-1-thumb.webp"}],"canais":[{"tipo":"youtube","handle_ou_url_publica":"youtube.com/@mentorspodcast","o_que_a_gente_faz":"Canal próprio do estúdio (roteiro, gravação no estúdio, edição, miniatura, publicação)","status":"publico_confirmado_no_site_atual"}],"servicos":["Produção do próprio podcast"],"desde":null,"desde_obs":"data de início não registrada no portal (cadastro importado em 15/10/2026)","autorizacao_uso":"marca_propria","pode_aparecer_no_mock":true,"fonte":"Portal Mentors OS (studio_clients/studio_projects, SELECT somente leitura, 11/12/2026)","observacoes":"Marca da própria Mentors; os 3 vídeos do site atual estão em mentors-podcast/yt no mock.","consentimento_cliente":"nao_registrado","categoria":"projeto","logo_status":"ok","avatar":null,"instagram":{"handle":"@mentorspdc","url":"https://www.instagram.com/mentorspdc/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. mentorsstudio.com.br (site oficial do próprio estúdio) linka instagram.com/mentorspdc ao lado de @mentorsstudio, na seção do podcast.","outros":[]},"ordem":12,"visivel":true,"fonte_drive":"portal (logo e foto já existentes); B/Mentors Podcast (contratos e termos, não baixados)","instagram_status":"confirmado","imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/mentors-podcast/principal-1x1.webp","thumb":"assets/clientes/mentors-podcast/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/mentors-podcast/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"logo Mentors (portal)","descricao_verificada":"logo aberta e conferida"}},{"slug":"desembaracando-a-conversa","nome":"Desembaraçando a Conversa","categoria":"projeto","tipo_cliente":"projeto","segmento":null,"cidade":null,"logo":false,"logo_arquivo":null,"logo_status":"ausente","avatar":"assets/clientes/desembaracando-a-conversa/avatar-1x1.webp","fotos":[],"canais":[],"servicos":[],"desde":null,"desde_obs":null,"autorizacao_uso":"dono_autorizou_2026-12-11","pode_aparecer_no_mock":true,"consentimento_cliente":"nao_registrado","instagram":{"handle":"@desembaracandoaconversa","url":"https://www.instagram.com/desembaracandoaconversa/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"ordem":13,"visivel":true,"fonte_drive":"B/Desembaraçando a Conversa (só contrato, não baixado)","observacoes":"","fonte":"Pastas do Drive do dono (A e B) e/ou portal Mentors OS, 11/12/2026","instagram_status":"confirmado","imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/desembaracando-a-conversa/avatar-1x1.webp","thumb":"assets/clientes/desembaracando-a-conversa/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/desembaracandoaconversa/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true}];
;
/* >>> data-clientes/clientes-confianca.js */
window.CLIENTES_CONFIANCA=[{"slug":"black-white-studium","nome":"Black White Studium","categoria":"empresa","segmento":null,"logo":"assets/clientes/black-white-studium/logo.webp","avatar":null,"logo_status":"ok","instagram_status":"confirmado","ordem":1,"visivel":true,"n_fotos":4,"instagram":{"handle":"@blackwhitestudium","url":"https://www.instagram.com/blackwhitestudium/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. instagram.com/blackwhitestudium: bio \"BW Hair Precision- PVH\", Porto Velho-RO, Av. 7 de setembro, 1937, tel 3224-7808; mesmo endereço da ficha do Black White Studium (santoguia/cylex, Nossa Sra. das Graças). Bate nome, segmento e endereço.","outros":[]},"imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/black-white-studium/principal-1x1.webp","thumb":"assets/clientes/black-white-studium/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/black-white-studium/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"logo BW Hair Precision (portal)","descricao_verificada":"logo aberta e conferida"}},{"slug":"phd-concursos","nome":"PHD Concursos","categoria":"empresa","segmento":"Preparatório para concursos públicos","logo":"assets/clientes/phd-concursos/logo.webp","avatar":null,"logo_status":"ok","instagram_status":"confirmado","ordem":2,"visivel":true,"n_fotos":4,"instagram":{"handle":"@phdconcursospublicos","url":"https://www.instagram.com/phdconcursospublicos/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. phdconcursos.com.br (home e /contato) linka instagram.com/phdconcursospublicos; Facebook do mesmo nome citado pelo portal.","outros":[]},"imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/phd-concursos/principal-1x1.webp","thumb":"assets/clientes/phd-concursos/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/phd-concursos/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"logo PHD Concursos (portal)","descricao_verificada":"logo aberta e conferida"}},{"slug":"zampi-auto-pecas","nome":"Zampi Auto Peças","categoria":"empresa","segmento":"Autopeças","logo":"assets/clientes/zampi-auto-pecas/logo.webp","avatar":null,"logo_status":"ok","instagram_status":"confirmado","ordem":3,"visivel":true,"n_fotos":4,"instagram":{"handle":"@zampiautopecas","url":"https://www.instagram.com/zampiautopecas/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/zampi-auto-pecas/principal-1x1.webp","thumb":"assets/clientes/zampi-auto-pecas/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/zampi-auto-pecas/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"A/Zampi Auto Peças/Logo/Amarelo/01.png","descricao_verificada":"logo aberta e conferida"}},{"slug":"posto-papagaio","nome":"Posto Papagaio","categoria":"empresa","segmento":"Posto de combustível e conveniência","logo":"assets/clientes/posto-papagaio/logo.webp","avatar":null,"logo_status":"ok","instagram_status":"confirmado","ordem":4,"visivel":true,"n_fotos":4,"instagram":{"handle":"@autopostopapagaiosolimoes","url":"https://www.instagram.com/autopostopapagaiosolimoes/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[{"handle":"@shellcafeconveniencia_24h","url":"https://www.instagram.com/shellcafeconveniencia_24h/"}]},"imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/posto-papagaio/principal-1x1.webp","thumb":"assets/clientes/posto-papagaio/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/posto-papagaio/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"APP - POSTOS SOLIMOES/marca/logo-papagaio-solimoes-original.jpg","descricao_verificada":"logo aberta e conferida"}},{"slug":"posto-solimoes","nome":"Posto Solimões","categoria":"empresa","segmento":"Posto de combustível","logo":"assets/clientes/posto-solimoes/logo.webp","avatar":null,"logo_status":"ok","instagram_status":"confirmado","ordem":5,"visivel":true,"n_fotos":0,"instagram":{"handle":"@autopostosolimoes","url":"https://www.instagram.com/autopostosolimoes/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/posto-solimoes/principal-1x1.webp","thumb":"assets/clientes/posto-solimoes/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/posto-solimoes/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"APP - POSTOS SOLIMOES/marca/logo-solimoes-original.jpg","descricao_verificada":"logo aberta e conferida"}},{"slug":"slim-fit","nome":"Slim Fit","categoria":"empresa","segmento":"Refeições congeladas saudáveis","logo":"assets/clientes/slim-fit/logo.webp","avatar":null,"logo_status":"ok","instagram_status":"confirmado","ordem":6,"visivel":true,"n_fotos":0,"instagram":{"handle":"@slimfit.marmitas","url":"https://www.instagram.com/slimfit.marmitas/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. portovelho.congeladosslimfit.com.br (site oficial, loja Porto Velho) linka instagram.com/slimfit.marmitas; bio \"SLIM FIT marmita saudável congelada PVH e Ariquemes\".","outros":[]},"imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/slim-fit/principal-1x1.webp","thumb":"assets/clientes/slim-fit/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/slim-fit/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"logo Slim Fit (portal)","descricao_verificada":"logo aberta e conferida"}},{"slug":"aqui-entre-nos","nome":"Aqui Entre Nós","categoria":"projeto","segmento":"Projeto de acolhimento e bem-estar","logo":null,"avatar":"assets/clientes/aqui-entre-nos/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":7,"visivel":true,"n_fotos":4,"instagram":{"handle":"@aquientrenos.psi","url":"https://www.instagram.com/aquientrenos.psi/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/aqui-entre-nos/avatar-1x1.webp","thumb":"assets/clientes/aqui-entre-nos/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/aquientrenos.psi/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"}},{"slug":"brasil-digital","nome":"Brasil Digital","categoria":"empresa","segmento":null,"logo":null,"avatar":"assets/clientes/brasil-digital/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":8,"visivel":true,"n_fotos":0,"instagram":{"handle":"@brasildigitaltelecom","url":"https://www.instagram.com/brasildigitaltelecom/","status":"confirmado","evidencia":"Dono confirmou em 2026-12-11 que o cliente e a Brasil Digital e que @brasildigitaltelecom esta correto.","o_que_falta":"Dono confirmar se o cliente é a Brasil Digital Telecom."},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/brasil-digital/avatar-1x1.webp","thumb":"assets/clientes/brasil-digital/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/brasildigitaltelecom/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"conexao-360","nome":"Conexão 360","categoria":"projeto","segmento":null,"logo":null,"avatar":"assets/clientes/conexao-360/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":9,"visivel":true,"n_fotos":0,"instagram":{"handle":"@conexaoempresarial360","url":"https://www.instagram.com/conexaoempresarial360/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/conexao-360/avatar-1x1.webp","thumb":"assets/clientes/conexao-360/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/conexaoempresarial360/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"plenitude","nome":"Plenitude","categoria":"projeto","segmento":null,"logo":null,"avatar":"assets/clientes/plenitude/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":10,"visivel":true,"n_fotos":0,"instagram":{"handle":"@plenitude.educacao","url":"https://www.instagram.com/plenitude.educacao/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/plenitude/avatar-1x1.webp","thumb":"assets/clientes/plenitude/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/plenitude.educacao/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"associacao","nome":"Associação Cultural, Educacional e de Promoção Social do Bairro Flamboyant","categoria":"instituicao","segmento":null,"logo":"assets/clientes/associacao/logo.webp","avatar":null,"logo_status":"ok","instagram_status":"nao_encontrado","ordem":11,"visivel":true,"n_fotos":0,"instagram":{"handle":null,"url":null,"status":"nao_encontrado","evidencia":"Busca web (<nome> Porto Velho instagram / Rondônia) sem perfil ligado ao cliente por site oficial, ficha ou material do Drive.","o_que_falta":"Dono informar o @ (ou \"sem instagram\")."},"imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/associacao/principal-1x1.webp","thumb":"assets/clientes/associacao/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/associacao/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750; fundo branco #FFFFFF","origem":"LOGO - ASCEF.pdf enviado pelo dono (versão colorida, lado esquerdo do PDF)","descricao_verificada":"Logo ASCEF em letras arredondadas azul-petróleo, marrom, laranja-escuro, laranja e laranja-claro com folha branca no F; texto 'Associação Cultural, Educacional e de Promoção Social do Bairro Flamboyant'."},"sigla":"ASCEF","nota_instagram":"dono enviou logo; sem instagram por enquanto"},{"slug":"mentors-podcast","nome":"Mentors Podcast","categoria":"projeto","segmento":"Podcast do próprio estúdio","logo":"assets/clientes/mentors-podcast/logo.webp","avatar":null,"logo_status":"ok","instagram_status":"confirmado","ordem":12,"visivel":true,"n_fotos":1,"instagram":{"handle":"@mentorspdc","url":"https://www.instagram.com/mentorspdc/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. mentorsstudio.com.br (site oficial do próprio estúdio) linka instagram.com/mentorspdc ao lado de @mentorsstudio, na seção do podcast.","outros":[]},"imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/mentors-podcast/principal-1x1.webp","thumb":"assets/clientes/mentors-podcast/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/mentors-podcast/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"logo Mentors (portal)","descricao_verificada":"logo aberta e conferida"}},{"slug":"desembaracando-a-conversa","nome":"Desembaraçando a Conversa","categoria":"projeto","segmento":null,"logo":null,"avatar":"assets/clientes/desembaracando-a-conversa/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":13,"visivel":true,"n_fotos":0,"instagram":{"handle":"@desembaracandoaconversa","url":"https://www.instagram.com/desembaracandoaconversa/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/desembaracando-a-conversa/avatar-1x1.webp","thumb":"assets/clientes/desembaracando-a-conversa/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/desembaracandoaconversa/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"bruna-londono","nome":"Bruna e Márcio (M100K)","categoria":"profissional","segmento":"Mentoria para marmitarias","logo":"assets/clientes/bruna-londono/logo.webp","avatar":null,"logo_status":"ok","instagram_status":"confirmado","ordem":14,"visivel":true,"n_fotos":2,"instagram":{"handle":"@bruna.londono","url":"https://www.instagram.com/bruna.londono/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","outros":[{"handle":"@marciolondono","url":"https://www.instagram.com/marciolondono/"},{"handle":"@imersaom100k","url":"https://www.instagram.com/imersaom100k/"}]},"imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/bruna-londono/principal-1x1.webp","thumb":"assets/clientes/bruna-londono/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/bruna-londono/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"A/Bruna e Márcio/01 - Bruna Londono/03 - Identidade M100K/LOGOS M100K (Oficial)/","descricao_verificada":"logo aberta e conferida"}},{"slug":"larissa-pires","nome":"Larissa Pires","categoria":"profissional","segmento":null,"logo":"assets/clientes/larissa-pires/logo.webp","avatar":"assets/clientes/larissa-pires/avatar.webp","logo_status":"ok","instagram_status":"confirmado","ordem":15,"visivel":true,"n_fotos":3,"instagram":{"handle":"@alarissapires","url":"https://www.instagram.com/alarissapires/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[{"handle":"@triunfofemininooficial","url":"https://www.instagram.com/triunfofemininooficial/"}]},"imagem_principal":{"tipo":"logo","arquivo":"assets/clientes/larissa-pires/principal-1x1.webp","thumb":"assets/clientes/larissa-pires/principal-1x1-thumb.webp","retrato_4x5":"assets/clientes/larissa-pires/principal-4x5.webp","proporcoes":"1x1 600x600; 4x5 600x750","origem":"A/Larissa Pires/Identidade/Logo - Triunfo Feminino Cast/","descricao_verificada":"logo aberta e conferida"}},{"slug":"mauricio-amaral","nome":"Maurício Amaral","categoria":"profissional","segmento":null,"logo":null,"avatar":"assets/clientes/mauricio-amaral/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":16,"visivel":true,"n_fotos":3,"instagram":{"handle":"@mauricioamaral","url":"https://www.instagram.com/mauricioamaral/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/mauricio-amaral/avatar-1x1.webp","thumb":"assets/clientes/mauricio-amaral/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/mauricioamaral/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"}},{"slug":"patricia-pimenta","nome":"Patrícia Pimenta","categoria":"profissional","segmento":null,"logo":null,"avatar":"assets/clientes/patricia-pimenta/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":17,"visivel":true,"n_fotos":4,"instagram":{"handle":"@patriciapimenta_ma","url":"https://www.instagram.com/patriciapimenta_ma/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/patricia-pimenta/avatar-1x1.webp","thumb":"assets/clientes/patricia-pimenta/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/patriciapimenta_ma/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"}},{"slug":"ligia-nazareno","nome":"Lígia Nazareno","categoria":"profissional","segmento":null,"logo":null,"avatar":"assets/clientes/ligia-nazareno/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":18,"visivel":true,"n_fotos":4,"instagram":{"handle":"@ligianazareno_","url":"https://www.instagram.com/ligianazareno_/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/ligia-nazareno/avatar-1x1.webp","thumb":"assets/clientes/ligia-nazareno/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/ligianazareno_/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"}},{"slug":"aiko","nome":"Aiko","categoria":"profissional","segmento":null,"logo":null,"avatar":"assets/clientes/aiko/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":19,"visivel":true,"n_fotos":0,"instagram":{"handle":"@aikocontabilidade","url":"https://www.instagram.com/aikocontabilidade/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/aiko/avatar-1x1.webp","thumb":"assets/clientes/aiko/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/aikocontabilidade/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"}},{"slug":"ailton-piedade","nome":"Ailton Piedade","categoria":"profissional","segmento":null,"logo":null,"avatar":"assets/clientes/ailton-piedade/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":20,"visivel":true,"n_fotos":0,"instagram":{"handle":"@ctapremium_oficina","url":"https://www.instagram.com/ctapremium_oficina/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[{"handle":"@ailton_cta","url":"https://www.instagram.com/ailton_cta/"}]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/ailton-piedade/avatar-1x1.webp","thumb":"assets/clientes/ailton-piedade/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/ctapremium_oficina/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"manu-alves","nome":"Manu Alves","categoria":"profissional","segmento":null,"logo":null,"avatar":"assets/clientes/manu-alves/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":21,"visivel":true,"n_fotos":0,"instagram":{"handle":"@manualves01","url":"https://www.instagram.com/manualves01/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/manu-alves/avatar-1x1.webp","thumb":"assets/clientes/manu-alves/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/manualves01/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido (adulto(s), sem menor/documento)"},"card_tipografico":true,"faltam_imagens":true},{"slug":"herika-fontenele","nome":"Hérika Fontenele","categoria":"comunicacao politica","segmento":null,"logo":null,"avatar":"assets/clientes/herika-fontenele/avatar-1x1.webp","logo_status":"ausente","instagram_status":"confirmado","ordem":22,"visivel":true,"n_fotos":5,"instagram":{"handle":"@herika_fontenele","url":"https://www.instagram.com/herika_fontenele/","status":"confirmado","evidencia":"Informado pelo dono em 2026-12-11. ","o_que_falta":"Dono informar o @ (ou \"sem instagram\").","outros":[]},"imagem_principal":{"tipo":"avatar_instagram","arquivo":"assets/clientes/herika-fontenele/avatar-1x1.webp","thumb":"assets/clientes/herika-fontenele/avatar-1x1-thumb.webp","proporcoes":"1x1 600x600 (fonte 150x150, maior resolução pública)","origem":"https://www.instagram.com/herika_fontenele/ (og:image, anônimo, 11/12/2026)","descricao_verificada":"avatar aberto e conferido: mulher adulta de roupa branca sentada em banco de praça, sem menor/documento"},"card_tipografico":false,"faltam_imagens":false}];
;
/* >>> data-clientes/servicos-canais.js */
window.CANAIS={
 "gerado_em": "2026-12-11",
 "aviso": "Números exibidos no mock = clientes autorizados listados aqui. Nenhum canal tem conta conectada (studio_social_accounts = 0 linhas). Identificadores públicos vêm de busca pública e precisam de confirmação do dono. Nada aqui é resultado, valor ou contrato.",
 "abas": {
  "youtube": {
   "titulo": "YouTube",
   "prioridade": 1,
   "o_que_fazemos": [
    "Roteiro e pauta",
    "Gravação no estúdio de Porto Velho (própria do Mentors Studio; o estúdio e o podcast são públicos no site atual)",
    "Edição de vídeo",
    "Miniatura (thumbnail)",
    "Título, descrição e SEO",
    "Publicação",
    "Cortes para Shorts/Reels",
    "Análise de desempenho"
   ],
   "comprovado_por": "Projetos 'YouTube' no portal para Bruna Londono, PHD Concursos, Slim Fit; produção do canal próprio Mentors Podcast. As etapas exatas (roteiro, SEO, analytics) são o catálogo do estúdio e o escopo de cada projeto; o portal não detalha etapa por cliente.",
   "entregaveis": [
    "Vídeo editado",
    "Miniatura",
    "Texto de publicação (título/descrição)",
    "Cortes curtos"
   ],
   "acesso": "No código do portal (lib/social-providers.ts, tabela studio_social_accounts) a conexão de redes é por OAuth na conta do próprio cliente e o banco só tem coluna de token criptografado, nunca de senha. Hoje há 0 contas conectadas em produção e o OAuth de cada rede só liga quando o app de desenvolvedor estiver configurado. 'Acesso delegado, nunca pedimos senha' é consistente com o código, mas a política escrita e o procedimento de acesso para Meta Business e Google Meu Negócio NÃO estão no código: o dono precisa confirmar antes de afirmar no site.",
   "clientes": [
    "bruna-londono",
    "mentors-podcast",
    "phd-concursos",
    "slim-fit"
   ],
   "canais_publicos": [
    {
     "nome": "Mentors Podcast",
     "url": "https://www.youtube.com/@mentorspodcast"
    },
    {
     "nome": "Bruna Londono (identificado por busca, confirmar)",
     "url": "https://www.youtube.com/@Bruna.londono"
    }
   ],
   "videos_exemplo": [
    {
     "titulo": "Paulo e Willian, fundadores da Vértice Construtora",
     "canal": "Mentors Podcast",
     "url": "https://www.youtube.com/watch?v=kxbL3LNCl20",
     "miniatura": "assets/yt-kxbL3LNCl20.jpg"
    },
    {
     "titulo": "A boss vai embora?",
     "canal": "Mentors Studio",
     "url": "https://www.youtube.com/watch?v=b6qG2bnL2Tg",
     "miniatura": "assets/yt-b6qG2bnL2Tg.jpg"
    },
    {
     "titulo": "Bora gravar com o Mentors Studio, vlog 001",
     "canal": "Mentors Studio",
     "url": "https://www.youtube.com/watch?v=qWr4vPNIwTw",
     "miniatura": "assets/yt-qWr4vPNIwTw.jpg"
    }
   ],
   "obs": "Esses 3 vídeos são os que o site atual já usa (Mentors Podcast/Mentors Studio). Não há vídeos públicos de clientes confirmados ainda."
  },
  "instagram": {
   "titulo": "Instagram",
   "prioridade": 2,
   "o_que_fazemos": [
    "Reels",
    "Posts, carrosséis e cards",
    "Cortes de vídeo para reels",
    "Fotografia e captação",
    "Estratégia de conteúdo"
   ],
   "comprovado_por": "Projetos de conteúdo (reels/post/carrossel/card/corte) no portal para Bruna Londono, PHD Concursos, Slim Fit. O portal não registra a plataforma de publicação; Instagram é inferência a confirmar. Publicação/agendamento: campo mlabs_profile_id existe em studio_clients (integração MLabs), não conferi uso.",
   "entregaveis": [
    "Reels editados",
    "Artes (post, carrossel, card)",
    "Calendário e estratégia"
   ],
   "acesso": "No código do portal (lib/social-providers.ts, tabela studio_social_accounts) a conexão de redes é por OAuth na conta do próprio cliente e o banco só tem coluna de token criptografado, nunca de senha. Hoje há 0 contas conectadas em produção e o OAuth de cada rede só liga quando o app de desenvolvedor estiver configurado. 'Acesso delegado, nunca pedimos senha' é consistente com o código, mas a política escrita e o procedimento de acesso para Meta Business e Google Meu Negócio NÃO estão no código: o dono precisa confirmar antes de afirmar no site.",
   "clientes": [
    "bruna-londono",
    "phd-concursos",
    "slim-fit"
   ],
   "canais_publicos": [
    {
     "nome": "@mentorsstudio",
     "url": "https://www.instagram.com/mentorsstudio"
    }
   ],
   "obs": "Instagram do próprio estúdio (feed no site atual via Behold) é público. Os handles dos clientes saíram de busca pública, não do portal (campo instagram vazio)."
  },
  "meta_business": {
   "titulo": "Meta Business (Facebook e Instagram Ads)",
   "prioridade": 3,
   "o_que_fazemos": [
    "Gestão de tráfego pago (campanhas)",
    "Estrutura de conta de anúncios e Gerenciador de Negócios",
    "Públicos e criativos",
    "Relatórios de campanha"
   ],
   "comprovado_por": "Projeto 'Tráfego' no portal para Bruna Londono e PHD Concursos. O portal NÃO diz que a plataforma é Meta; o site atual cita 'Tráfego Pago' sem nomear a rede. 'Meta Business' é a premissa do pedido do dono e precisa de confirmação.",
   "entregaveis": [
    "Campanhas configuradas",
    "Relatório (confirmar formato)"
   ],
   "acesso": "No código do portal (lib/social-providers.ts, tabela studio_social_accounts) a conexão de redes é por OAuth na conta do próprio cliente e o banco só tem coluna de token criptografado, nunca de senha. Hoje há 0 contas conectadas em produção e o OAuth de cada rede só liga quando o app de desenvolvedor estiver configurado. 'Acesso delegado, nunca pedimos senha' é consistente com o código, mas a política escrita e o procedimento de acesso para Meta Business e Google Meu Negócio NÃO estão no código: o dono precisa confirmar antes de afirmar no site.",
   "clientes": [
    "bruna-londono",
    "phd-concursos"
   ],
   "obs": "Não exibir resultados, verba nem números de campanha."
  },
  "google_meu_negocio": {
   "titulo": "Google Meu Negócio",
   "prioridade": 4,
   "o_que_fazemos": [
    "Criação e otimização da ficha",
    "Fotos e postagens",
    "Resposta a avaliações",
    "Acompanhamento de métricas da ficha"
   ],
   "comprovado_por": "Só o texto do site atual (card 'Crescimento & Comercial': 'Google Meu Negócio e Analytics'). NENHUM cliente, projeto ou campo no portal/banco/vaults comprova gestão de ficha. Os itens acima são o escopo anunciado, não prova.",
   "entregaveis": [],
   "acesso": "No código do portal (lib/social-providers.ts, tabela studio_social_accounts) a conexão de redes é por OAuth na conta do próprio cliente e o banco só tem coluna de token criptografado, nunca de senha. Hoje há 0 contas conectadas em produção e o OAuth de cada rede só liga quando o app de desenvolvedor estiver configurado. 'Acesso delegado, nunca pedimos senha' é consistente com o código, mas a política escrita e o procedimento de acesso para Meta Business e Google Meu Negócio NÃO estão no código: o dono precisa confirmar antes de afirmar no site.",
   "clientes": [],
   "obs": "Aba deve sair com 0 clientes ou ser publicada só como serviço oferecido até o dono confirmar fichas reais (nome + URL pública da ficha)."
  }
 }
};
;
/* >>> assets/cases/ig.js */
window.IG_EX=[{"href": "https://www.instagram.com/p/DgLXP9cploS/", "alt": "📸", "file": "assets/cases/ig-01.jpg", "w": 567, "h": 700}, {"href": "https://www.instagram.com/p/DgLXL83p9oR/", "alt": "📸", "file": "assets/cases/ig-02.jpg", "w": 567, "h": 700}, {"href": "https://www.instagram.com/p/Df2R6dSpNdZ/", "alt": "@samarahsmiith 📸", "file": "assets/cases/ig-03.jpg", "w": 525, "h": 700}, {"href": "https://www.instagram.com/p/Df2R0NWpy-q/", "alt": "@samarahsmiith 📸", "file": "assets/cases/ig-04.jpg", "w": 525, "h": 700}, {"href": "https://www.instagram.com/p/Df2Rux9JK3q/", "alt": "@samarahsmiith 📸", "file": "assets/cases/ig-05.jpg", "w": 525, "h": 700}];

;
/* >>> js/chuva.js */
/* Rev7: fundo estilo CHUVA (canvas 2D). 3 camadas em parallax (riscas finas) + chuva de palavras em Mono + respingos sutis.
   Uso: Chuva.mount(elemento, {densidade:1, palavras:true, respingos:true}). Cada instância pausa fora da tela (IntersectionObserver) e com aba oculta.
   reduced-motion: um quadro estático. DPR máx 1.5, 30 fps alvo (<=60). */
(function(){
'use strict';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var PAL=['GRAVAR','IA','ROTEIRO','AÇÃO'];
var REG=[]; // para testes: window.__chuva
function mount(host,o){
  o=o||{};var dens=o.densidade==null?1:o.densidade,words=o.palavras!==false,spl=o.respingos!==false;
  var COR=o.cor||'255,210,0';var cv=document.createElement('canvas');cv.className='chuva-cv';cv.setAttribute('aria-hidden','true');
  host.insertBefore(cv,host.firstChild);host.classList.add('chuva-host');
  var ctx=cv.getContext('2d'),w=0,h=0,dpr=Math.min(window.devicePixelRatio||1,1.5);
  var L=[{v:.28,a:.16,len:[10,26],wd:1,n:1},{v:.55,a:.26,len:[16,40],wd:1,n:.6},{v:1.0,a:.38,len:[26,64],wd:1.4,n:.3}]; // camadas: longe, meio, perto
  var drops=[],cols=[],splash=[],raf=0,vis=true,last=0,st={fps:0,frames:0,t0:0};
  function rnd(a,b){return a+Math.random()*(b-a)}
  function build(){
    drops=[];cols=[];splash=[];
    var area=w*h/1e5; // por 100k px²
    L.forEach(function(l,li){var n=Math.round(area*26*l.n*dens);for(var i=0;i<n;i++)drops.push({l:li,x:rnd(0,w),y:rnd(-h,h),len:rnd(l.len[0],l.len[1])})});
    if(words){var nc=Math.max(3,Math.round(w/150*dens));for(var c=0;c<nc;c++)cols.push({x:(c+.5)*(w/nc)+rnd(-20,20),y:rnd(-h,h),v:rnd(.5,1.1),t:PAL[Math.floor(Math.random()*PAL.length)],a:rnd(.10,.2)})}
  }
  function size(){var r=host.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);build();draw(0)}
  function draw(dt){
    ctx.clearRect(0,0,w,h);
    ctx.lineCap='round';
    for(var i=0;i<drops.length;i++){var d=drops[i],l=L[d.l];
      d.y+=l.v*dt*.5;
      if(d.y-d.len>h){d.y=-d.len;d.x=rnd(0,w);if(spl&&d.l===2&&splash.length<24&&Math.random()<.25)splash.push({x:d.x,y:h-rnd(2,10),r:1,a:.3})}
      ctx.strokeStyle='rgba('+COR+','+l.a+')';ctx.lineWidth=l.wd;ctx.beginPath();ctx.moveTo(d.x,d.y-d.len);ctx.lineTo(d.x,d.y);ctx.stroke()}
    ctx.font='500 13px "JetBrains Mono",ui-monospace,monospace';ctx.textAlign='center';
    for(var c=0;c<cols.length;c++){var k=cols[c];k.y+=k.v*dt*.06;
      var chars=k.t.split('');
      for(var j=0;j<chars.length;j++){var yy=k.y+j*16;if(yy<-16||yy>h+16)continue;ctx.fillStyle='rgba('+COR+','+(k.a*(j===chars.length-1?1.6:1)).toFixed(3)+')';ctx.fillText(chars[j],k.x,yy)}
      if(k.y>h+16*chars.length){k.y=-16*chars.length-rnd(0,h*.5);k.t=PAL[Math.floor(Math.random()*PAL.length)]}}
    for(var s=splash.length-1;s>=0;s--){var p=splash[s];p.r+=dt*.012;p.a-=dt*.0004;if(p.a<=0){splash.splice(s,1);continue}
      ctx.strokeStyle='rgba('+COR+','+p.a.toFixed(3)+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(p.x,p.y,p.r*3,p.r,0,0,6.283);ctx.stroke()}
  }
  function loop(ts){raf=requestAnimationFrame(loop);if(ts-last<33)return;var dt=Math.min(64,ts-last);last=ts;draw(dt);st.frames++;if(!st.t0)st.t0=ts;st.fps=st.frames/((ts-st.t0)/1000||1)}
  function run(){if(reduce||raf||!vis||document.hidden)return;last=performance.now();raf=requestAnimationFrame(loop)}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0}}
  size();
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,120)});
  if('ResizeObserver' in window)new ResizeObserver(function(){clearTimeout(rt);rt=setTimeout(size,120)}).observe(host);
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)run();else stop()}).observe(host);
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else run()});
  if(!reduce)run();
  var api={cv:cv,stats:st,running:function(){return !!raf},reduce:reduce};REG.push(api);window.__chuva=REG;return api;
}
window.Chuva={mount:mount};
document.querySelectorAll('[data-chuva]').forEach(function(el){mount(el,{densidade:parseFloat(el.dataset.chuva)||1,palavras:el.dataset.palavras!=='0',cor:el.dataset.cor})});
})();

;
/* >>> js/extras.js */
/* Mock Z revisão 2: logos (manifesto), marquee, órbita, palco do pipeline, carrossel, fundo animado do podcast, logo viva do hero. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- manifesto de logos (assets/logos/logos.json; logos.js é o espelho para file://) ---------- */
var L=window.MENTORS_LOGOS||{marca:[],ferramentas:[]};
var BASE='assets/logos/';
function applyManifest(m){L=m;window.MENTORS_LOGOS=m;document.dispatchEvent(new Event('logos-updated'))}
/* logos.js (espelho do logos.json) já é carregado por <script>; sem segundo download */
function matches(tool){
  var t=String(tool).toLowerCase(),out=[];
  L.ferramentas.forEach(function(f){if(f.aliases.some(function(a){return t.indexOf(a)>-1}))out.push(f)});
  return out;
}
function tile(f){
  if(f.arquivo)return '<span class="lg" data-id="'+f.id+'"><span class="lg-i"><img src="'+BASE+f.arquivo+'"'+(f.inverter?' class="inv"':'')+' alt="" width="48" height="48" loading="lazy" decoding="async"></span><b>'+esc(f.nome)+'</b></span>';
  return '<span class="lg ph" data-id="'+f.id+'"><span class="lg-i"><span class="phn">'+esc(f.nome)+'</span></span><b>logo pendente</b></span>';
}
function chip(t){
  var m=matches(t)[0];
  var ic=m&&m.arquivo?'<img src="'+BASE+m.arquivo+'"'+(m.inverter?' class="inv"':'')+' alt="" width="18" height="18" loading="lazy" decoding="async">':'';
  return '<li class="'+(ic?'wi':'')+'">'+ic+esc(t)+'</li>';
}
window.MS={matches:matches,tile:tile,chip:chip,stage:function(c){
  var seen={},arr=[];
  c.tools.forEach(function(t){matches(t).forEach(function(f){if(!seen[f.id]){seen[f.id]=1;arr.push(f)}})});
  if(!arr.length)return '<div class="stage" aria-hidden="true"><span class="lg int"><span class="lg-i"><img src="'+BASE+'mentors/mentors-studio-amarelo-320.webp" alt="" width="40" height="29" loading="lazy" decoding="async"></span><b>Processo interno</b></span></div>';
  return '<div class="stage" aria-hidden="true"><i class="wire"></i><i class="spark"></i>'+arr.map(function(f,i){return tile(f).replace('class="lg','style="--d:'+(i*.35)+'s" class="lg')}).join('')+'</div>';
}};

/* ---------- logo do Mentors: cabeçalho/rodapé/hero ficam no HTML; aqui só motion ---------- */
function heroLogo(){
  var w=$('#heroLogo');if(!w||reduce)return;
  var early=document.documentElement.classList.contains('r-home')&&!document.documentElement.classList.contains('routed');
  if(window.gsap&&!early)gsap.from(w.querySelector('img'),{clipPath:'inset(0 0 100% 0)',duration:1.2,ease:'expo.out',delay:.25});
  var img=w.querySelector('img');
  var fine=window.matchMedia('(pointer:fine)').matches;
  if(!fine)return;
  var hero=$('.hero');
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;w.style.setProperty('--tx',(x*-14).toFixed(1)+'px');w.style.setProperty('--ty',(y*-10).toFixed(1)+'px')});
}

/* ---------- marquee ---------- */
function marquee(){
  var box=$('#logoMarquee');if(!box)return;
  var real=L.ferramentas.filter(function(f){return f.arquivo}),ph=L.ferramentas.filter(function(f){return !f.arquivo});
  var all=real.concat(ph);
  var a=all.filter(function(_,i){return i%2===0}),b=all.filter(function(_,i){return i%2===1});
  function row(list,rev){
    var one=list.map(function(f,i){return tile(f).replace('class="lg','style="--d:'+((i*.7)%5).toFixed(1)+'s" class="lg')}).join('');
    return '<div class="mq-row'+(rev?' rev':'')+'"><ul class="mq-track"><li class="mq-set">'+one+'</li><li class="mq-set mq-dup" aria-hidden="true">'+one+'</li></ul></div>';
  }
  box.innerHTML=row(a,false)+row(b,true);
  watchVisible(box,function(on){box.classList.toggle('paused',!on)});
}
/* ---------- órbita (vitrine) ---------- */
function orbit(){
  var o=$('#orbit');if(!o)return;
  var real=L.ferramentas.filter(function(f){return f.arquivo}).slice(0,12);
  var inner=real.slice(0,5),outer=real.slice(5);
  function ring(list,r,cls){return '<div class="ring '+cls+'" style="--r:'+r+'">'+list.map(function(f,i){var a=360/list.length*i;return '<div class="pos" style="--a:'+a+'deg"><div class="cnt"><div class="unspin">'+tile(f)+'</div></div></div>'}).join('')+'</div>'}
  o.innerHTML='<div class="core"><img src="'+BASE+'mentors/mentors-studio-amarelo-320.webp" alt="Mentors Studio" width="400" height="212" loading="lazy" decoding="async"></div>'+ring(inner,'var(--r1)','r1')+ring(outer,'var(--r2)','r2');
  watchVisible(o,function(on){o.classList.toggle('paused',!on)});
  function fit(){var w=o.clientWidth;if(w)o.style.setProperty('--s',w+'px')}
  fit();if(window.ResizeObserver)new ResizeObserver(fit).observe(o);else window.addEventListener('resize',fit);
}
function watchVisible(node,cb){
  if(!('IntersectionObserver' in window)){cb(true);return}
  new IntersectionObserver(function(es){cb(es[0].isIntersecting)},{rootMargin:'80px'}).observe(node);
}

/* ---------- carrossel ---------- */
var PHOTOS=[
 ['assets/sala1-01-1600.avif','Estúdio com letreiro neon Mentors, cortina preta, parede amarela com quadros e mesa de som','Estúdio · visão geral'],
 ['assets/estudio/sala1-02-960.avif','Estúdio visto do fundo: cadeiras de entrevista, softbox no teto e mesa de apoio','Estúdio · cenário de entrevista'],
 ['assets/estudio/sala1-03-960.avif','Detalhe do letreiro neon amarelo Mentors e microfone em haste','Estúdio · neon e microfone'],
 ['assets/estudio/sala1-04-960.avif','Poltrona de couro, mesa lateral de madeira e microfone no estúdio','Estúdio · poltronas'],
 ['assets/sala2-02-960.avif','Estúdio com sofá claro, poltrona e microfone em haste diante de cortina vinho','Estúdio · sofá e microfone'],
 ['assets/estudio/sala2-01-960.avif','Estúdio com estante de livros, poltrona, sofá e cortina azul','Estúdio · estante e sofá'],
 ['assets/estudio/sala2-04-960.avif','Estúdio: poltronas claras, estante e painel quadriculado','Estúdio · poltronas claras']
];
function carousel(root){
  if(!root)return;var n=PHOTOS.length,i=0,timer=null,playing=!reduce,hover=false,vis=true,dragging=false;
  root.innerHTML='<div class="car-stage">'+PHOTOS.map(function(p,k){return '<figure class="car-s" role="group" aria-roledescription="slide" aria-label="'+(k+1)+' de '+n+'"><img data-cs="'+p[0]+'" alt="'+esc(p[1])+'" draggable="false" width="960" height="540" decoding="async"><figcaption class="cap mono">'+esc(p[2])+'</figcaption></figure>'}).join('')+'</div>'+
  '<div class="car-ui"><div class="car-btns"><button type="button" class="cb" data-d="-1" aria-label="Foto anterior"><span aria-hidden="true">&larr;</span></button><button type="button" class="cb" data-d="1" aria-label="Próxima foto"><span aria-hidden="true">&rarr;</span></button><button type="button" class="cb pp" aria-pressed="'+(!playing)+'" aria-label="'+(playing?'Pausar':'Reproduzir')+' troca automática"><span aria-hidden="true">'+(playing?'II':'&#9654;')+'</span></button></div>'+
  '<div class="car-dots" role="group" aria-label="Escolher foto">'+PHOTOS.map(function(p,k){return '<button type="button" class="dot" data-i="'+k+'" aria-label="Foto '+(k+1)+' de '+n+'"><i></i></button>'}).join('')+'</div><p class="car-n mono" aria-live="off"></p></div>';
  root.setAttribute('role','region');root.setAttribute('aria-roledescription','carrossel');root.setAttribute('aria-label','Fotos do estúdio');root.tabIndex=0;
  var slides=$$('.car-s',root),dots=$$('.dot',root),num=$('.car-n',root),pp=$('.pp',root),stage=$('.car-stage',root);
  if(!near)new IntersectionObserver(function(es,io){if(es[0].isIntersecting){near=true;io.disconnect();feed()}},{rootMargin:'400px 0px'}).observe(root);
  var near=!('IntersectionObserver' in window);
  function feed(){if(!near)return;slides.forEach(function(s,k){var rel=(k-i+n)%n;if(rel<3||rel===n-1){var im=s.querySelector('img[data-cs]');if(im){im.src=im.getAttribute('data-cs');im.removeAttribute('data-cs')}}})}
  function render(){
    feed();
    slides.forEach(function(s,k){var rel=(k-i+n)%n;s.dataset.rel=rel===0?'0':rel===1?'1':rel===2?'2':rel===n-1?'out':'h';s.setAttribute('aria-hidden',rel!==0);s.style.transform='';s.style.transition=''});
    dots.forEach(function(d,k){d.setAttribute('aria-current',k===i?'true':'false')});
    num.textContent=String(i+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
  }
  function go(d,abs){i=abs!==undefined?abs:(i+d+n)%n;render();restart()}
  function restart(){clearInterval(timer);if(playing&&!hover&&vis&&!document.hidden)timer=setInterval(function(){i=(i+1)%n;render()},4800)}
  function setPlay(p){playing=p;pp.setAttribute('aria-pressed',!p);pp.setAttribute('aria-label',(p?'Pausar':'Reproduzir')+' troca automática');pp.firstChild.innerHTML=p?'II':'&#9654;';root.setAttribute('aria-live',p?'off':'polite');restart()}
  $$('.cb[data-d]',root).forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.d)})});
  dots.forEach(function(d){d.addEventListener('click',function(){go(0,+d.dataset.i)})});
  pp.addEventListener('click',function(){setPlay(!playing)});
  root.addEventListener('keydown',function(e){var k=e.key;if(e.target.closest('.car-ui')&&(k!=='ArrowLeft'&&k!=='ArrowRight'))return;if(k==='ArrowRight'){go(1)}else if(k==='ArrowLeft'){go(-1)}else if(k==='Home'){go(0,0)}else if(k==='End'){go(0,n-1)}else return;e.preventDefault()});
  root.addEventListener('mouseenter',function(){hover=true;restart()});root.addEventListener('mouseleave',function(){hover=false;restart()});
  root.addEventListener('focusin',function(){hover=true;restart()});root.addEventListener('focusout',function(){hover=false;restart()});
  document.addEventListener('visibilitychange',restart);
  watchVisible(root,function(on){vis=on;restart()});
  /* arrastar / deslizar */
  var sx=0,front=null;
  stage.addEventListener('pointerdown',function(e){if(e.button>0)return;dragging=true;sx=e.clientX;front=slides.filter(function(s){return s.dataset.rel==='0'})[0];stage.setPointerCapture(e.pointerId);front.style.transition='none'});
  stage.addEventListener('pointermove',function(e){if(!dragging)return;var dx=e.clientX-sx;front.style.transform='translateX('+dx+'px) rotate('+(dx/40)+'deg)'});
  function end(e){if(!dragging)return;dragging=false;var dx=e.clientX-sx;front.style.transition='';front.style.transform='';if(dx<-50)go(1);else if(dx>50)go(-1);else render()}
  stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
  render();restart();
}

/* ---------- fundo animado do podcast ---------- */
var MIC='<svg class="d-mic" viewBox="-80 -130 160 260" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><rect x="-30" y="-110" width="60" height="110" rx="30"/><path d="M-50 -20v14a50 50 0 0 0 100 0v-14M0 44v50M-34 96h68M-14 -80h28M-14 -60h28M-14 -40h28"/></svg>';
var HP='<svg class="d-hp" viewBox="-80 -60 160 130" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M-62 22v-22a62 62 0 0 1 124 0v22"/><rect x="-74" y="10" width="26" height="46" rx="12"/><rect x="48" y="10" width="26" height="46" rx="12"/></svg>';
function podBg(sec){
  if(!sec||sec.querySelector('.pod-bg'))return;
  sec.classList.add('has-bg');
  var bg=document.createElement('div');bg.className='pod-bg';bg.setAttribute('aria-hidden','true');
  bg.innerHTML='<img class="d-logo" src="'+BASE+'mentors-podcast-3-claro-1200.png" alt="" width="1200" height="1785" loading="lazy"><canvas></canvas>'+MIC+HP;
  sec.insertBefore(bg,sec.firstChild);
  var cv=$('canvas',bg),ctx=cv.getContext('2d'),w=0,h=0,dpr=Math.min(window.devicePixelRatio||1,1.5),raf=0,on=false,last=0,rings=[],parts=[],notes=[],t0=performance.now(),nextRing=0;
  var glyph=['\u266A','\u266B','\u266A'];
  function size(){var r=bg.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(!on)frame(performance.now(),true)}
  for(var k=0;k<34;k++)parts.push({x:Math.random(),y:Math.random(),v:.02+Math.random()*.05,r:1+Math.random()*2,p:Math.random()*6});
  for(k=0;k<6;k++)notes.push({x:Math.random(),y:Math.random(),v:.025+Math.random()*.03,s:18+Math.random()*18,g:glyph[k%3],p:Math.random()*6});
  function env(t){/* "voz" simulada: envelope que sobe e desce */return .35+.65*Math.abs(Math.sin(t*.0013)*Math.sin(t*.00071+1.3))}
  function frame(ts,stat){
    var t=stat?9000:ts-t0,e=stat?.7:env(t);
    ctx.clearRect(0,0,w,h);
    /* equalizador no rodapé */
    var n=Math.max(18,Math.floor(w/26)),bw=w/n;
    for(var i=0;i<n;i++){var a=Math.abs(Math.sin(t*.003+i*.55))*.6+Math.abs(Math.sin(t*.0017+i*1.3))*.4;var bh=(.08+a*e*.34)*h;ctx.fillStyle='rgba(255,210,0,'+(.06+a*.08).toFixed(3)+')';ctx.fillRect(i*bw+2,h-bh,bw-5,bh)}
    /* forma de onda */
    ctx.beginPath();var cy=h*.5;ctx.lineWidth=2;ctx.strokeStyle='rgba(255,210,0,'+(.10+.10*e).toFixed(3)+')';
    for(var x=0;x<=w;x+=6){var u=x/w,amp=Math.sin(u*Math.PI)*(h*.09)*e;var y=cy+Math.sin(x*.035+t*.006)*amp*Math.sin(x*.011-t*.002)+Math.sin(x*.09+t*.004)*amp*.3;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}
    ctx.stroke();
    /* ondas concêntricas do microfone */
    var mx=w*(w<700?.82:.8),my=h*.38;
    if(!stat&&t>nextRing){rings.push(t);nextRing=t+1100}
    var rl=stat?[t-300,t-900,t-1500]:rings=rings.filter(function(s){return t-s<3200&&t>=s});
    rl.forEach(function(s){var p=(t-s)/3200,r=30+p*Math.min(w,900)*.5;ctx.beginPath();ctx.arc(mx,my,r,0,6.2832);ctx.lineWidth=2;ctx.strokeStyle='rgba(255,210,0,'+((1-p)*.28).toFixed(3)+')';ctx.stroke()});
    /* partículas */
    parts.forEach(function(p){var y=((p.y-(stat?0:t*p.v*.001))%1+1)%1;ctx.fillStyle='rgba(255,210,0,'+(.10+.12*Math.abs(Math.sin(t*.002+p.p))).toFixed(3)+')';ctx.beginPath();ctx.arc(p.x*w+Math.sin(t*.001+p.p)*8,y*h,p.r,0,6.2832);ctx.fill()});
    /* notas */
    ctx.textBaseline='middle';
    notes.forEach(function(p){var y=((p.y-(stat?0:t*p.v*.001))%1+1)%1;ctx.font=p.s+'px "Segoe UI Symbol","Noto Sans Symbols2",sans-serif';ctx.fillStyle='rgba(255,210,0,'+(.16+.12*Math.sin(t*.002+p.p)).toFixed(3)+')';ctx.fillText(p.g,p.x*w+Math.sin(t*.0012+p.p)*14,y*h)});
  }
  function loop(ts){raf=requestAnimationFrame(loop);if(ts-last<33)return;last=ts;frame(ts)}
  function set(v){if(reduce)return;if(v&&!on&&!document.hidden){on=true;last=0;raf=requestAnimationFrame(loop)}else if(!v&&on){on=false;cancelAnimationFrame(raf)}}
  size();window.addEventListener('resize',size);
  watchVisible(sec,function(v){bg.classList.toggle('paused',!v);if(v)size();set(v)});
  document.addEventListener('visibilitychange',function(){if(document.hidden)set(false);else if(!bg.classList.contains('paused'))set(true)});
  bg._stats=function(){return{on:on}};
  window.__podBgs=(window.__podBgs||[]).concat([bg]);
}

function refreshAll(){marquee();orbit();$$('.pipe-panel').forEach(function(p){/* painel refeito na próxima seleção */})}
function init(){
  heroLogo();marquee();orbit();
  $$('[data-car]').forEach(carousel);
  $$('[data-podbg]').forEach(podBg);
}
init();
})();

;
/* >>> js/app.js */
(function(){
'use strict';
var M=window.MOCK,$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(h){var t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tag(s){return '<span class="tag '+s+'">'+M.tag[s]+'</span>'}

/* ---------- conteúdo gerado ---------- */
function buildPipe(root){
  var list='<ul class="pipe-list" role="tablist" aria-label="Etapas com IA">'+M.caps.map(function(c,i){
   return '<li role="presentation"><button role="tab" id="pt'+root.id+i+'" aria-selected="'+(i===0)+'" aria-controls="pp'+root.id+'" tabindex="'+(i?-1:0)+'" data-i="'+i+'"><span class="n">'+c.n+'</span><span class="t">'+c.t+'</span><span aria-hidden="true" class="mono">&rarr;</span></button></li>'}).join('')+'</ul>';
  root.innerHTML=list+'<div class="pipe-panel" role="tabpanel" id="pp'+root.id+'" tabindex="0"></div>';
  var panel=$('.pipe-panel',root);
  function show(i){
    var c=M.caps[i];
    panel.setAttribute('aria-labelledby','pt'+root.id+i);
    panel.innerHTML='<span class="corner">'+tag(c.s)+'</span><p class="mono mute">Etapa '+c.n+' de 09</p><h3>'+c.t+'</h3>'+window.MS.stage(c)+'<p>'+c.d+'</p><ul class="tools" aria-label="Ferramentas">'+c.tools.map(window.MS.chip).join('')+'</ul><p class="proof"><b>Prova:</b> '+c.proof+'</p>';
    if(window.gsap&&!reduce)gsap.fromTo(panel.children,{opacity:0,y:14},{opacity:1,y:0,duration:.45,stagger:.05,ease:'expo.out'});
  }
  var btns=$$('button',root);
  btns.forEach(function(b,i){
    b.addEventListener('click',function(){sel(i)});
    b.addEventListener('keydown',function(e){
      var k=e.key,n=i;
      if(k==='ArrowDown'||k==='ArrowRight')n=(i+1)%btns.length;else if(k==='ArrowUp'||k==='ArrowLeft')n=(i-1+btns.length)%btns.length;else if(k==='Home')n=0;else if(k==='End')n=btns.length-1;else return;
      e.preventDefault();sel(n);btns[n].focus();
    });
  });
  function sel(i){btns.forEach(function(b,j){b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});show(i)}
  show(0);
}
function services(root,n){ if(!root)return;
  var arr=M.services.slice(0,n||99);
  root.innerHTML=arr.map(function(s,i){
   var id=(root.id||'s')+i;
   return '<li><button class="row" aria-expanded="false" aria-controls="d'+id+'"><span class="mono">0'+(i+1)+'</span><span class="t">'+s.t+'</span><span class="d">'+s.d+'</span><span class="ar" aria-hidden="true">+</span></button><div class="detail" id="d'+id+'" role="region"><ul>'+s.x.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><a class="btn" href="#/contato">Orçar '+s.t.toLowerCase()+'</a></div></li>'}).join('');
  $$('.row',root).forEach(function(b){b.addEventListener('click',function(){
    var open=b.getAttribute('aria-expanded')==='true';
    $$('.row',root).forEach(function(o){o.setAttribute('aria-expanded','false');$('#'+o.getAttribute('aria-controls')).classList.remove('on')});
    if(!open){b.setAttribute('aria-expanded','true');$('#'+b.getAttribute('aria-controls')).classList.add('on')}
  })});
}
function casesList(root,filter,limit){
  var arr=M.cases.filter(function(c){return !filter||filter==='todos'||c.k===filter}).slice(0,limit||99);
  root.innerHTML=arr.length?arr.map(function(c,i){
    var inner='<span class="c">'+String(i+1).padStart(2,'0')+'</span><span class="t">'+esc(c.t)+'</span><span class="y2"><span class="c">'+esc(c.c)+'</span><br><span class="c" style="opacity:.75">'+esc(c.s)+'</span></span><span class="c">'+(c.pub?'Público':'Reservado')+'</span>';
    var a=c.pub?'<a class="row credit" href="'+c.url+'" target="_blank" rel="noopener noreferrer" data-img="'+c.img+'" aria-label="'+esc(c.t)+', '+esc(c.c)+', abre o vídeo no YouTube">'+inner+'</a>':'<div class="row credit res" tabindex="0" data-img="'+c.img+'" style="cursor:default" aria-label="'+esc(c.t)+', '+esc(c.res)+'">'+inner+'</div>';
    return '<li>'+a+'</li>'}).join(''):'<li class="row credit"><span></span><span class="t">Nenhum case nesse filtro ainda</span></li>';
  bindPeek(root);
}
var peek=$('#peek'),peekImg=$('img',peek);
function bindPeek(root){
  $$('.credit',root).forEach(function(r){
    r.addEventListener('mouseenter',function(){peekImg.src=r.dataset.img;peek.classList.add('on')});
    r.addEventListener('mousemove',function(e){peek.style.left=(e.clientX+190)+'px';peek.style.top=(e.clientY)+'px'});
    r.addEventListener('mouseleave',function(){peek.classList.remove('on')});
    r.addEventListener('focus',function(){peekImg.src=r.dataset.img;peek.style.left='70%';peek.style.top='50%';peek.classList.add('on')});
    r.addEventListener('blur',function(){peek.classList.remove('on')});
  });
}
function eps(root){
  root.innerHTML=M.eps.map(function(e){return '<a class="ep" href="https://www.youtube.com/watch?v='+e.id+'" target="_blank" rel="noopener noreferrer"><div class="media" style="aspect-ratio:16/9"><img src="assets/yt-'+e.id+'.jpg" alt="Miniatura: '+esc(e.t)+'" loading="lazy"><span class="cap mono">YouTube</span></div><h3>'+esc(e.t)+'</h3><span class="mono mute">'+e.c+'</span></a>'}).join('');
}
function matrix(){
  $('#matrix').innerHTML=M.caps.map(function(c){return '<div class="cap-row"><span class="n">'+c.n+'</span><h3>'+c.t+'</h3><div><p>'+c.d+'</p><ul class="tools">'+c.tools.map(window.MS.chip).join('')+'</ul><p style="font-size:14px;margin-top:8px" class="mute"><b>Prova:</b> '+c.proof+'</p></div><div class="tag-col">'+tag(c.s)+'</div></div>'}).join('');
  if($('#soft'))$('#soft').innerHTML=M.soft.map(function(s){return '<div>'+tag(s[2])+'<h3>'+s[0]+'</h3><p class="mute">'+s[1]+'</p></div>'}).join('');
}
function roster(){if(!$('#roster'))return;$('#roster').innerHTML=M.team.map(function(p){return '<li><b>'+p[0]+'</b><span class="mute">'+p[1]+'</span></li>'}).join('')}
function reel(){
  var imgs=[1,2,3,4,5,6].map(function(n){return 'assets/estudio/reel-'+n+'.webp'});
  var one=imgs.map(function(s,i){return '<div class="frame"><img src="'+s+'" alt="" width="320" height="200" loading="lazy" decoding="async"><span class="mono">FR '+String(i*24+1).padStart(3,'0')+'</span></div>'}).join('');
  $('#reelTrack').innerHTML=one+one;
}
function igSlots(){
  $('#igSlots').innerHTML=[1,2,3].map(function(i){return '<div class="media" style="aspect-ratio:1/1;display:grid;place-items:center;border:1px dashed #555"><span class="mono mute" style="text-align:center;padding:16px">Placeholder<br>post '+i+' do feed real</span></div>'}).join('');
}
function filters(){
  var f=[['todos','Todos'],['podcast','Podcast'],['filme','Filme'],['evento','Evento'],['ia','IA']];
  var box=$('#caseFilters');
  box.innerHTML=f.map(function(x,i){return '<button class="chip" data-f="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>'}).join('');
  $$('.chip',box).forEach(function(b){b.addEventListener('click',function(){
    $$('.chip',box).forEach(function(o){o.setAttribute('aria-pressed',o===b)});
    casesList($('#allCases'),b.dataset.f);
  })});
}
/* configurador */
function cfg(){
  var F=$('#cfgFormat'),A=$('#cfgAI');
  F.innerHTML=M.cfgFormats.map(function(f,i){return '<label class="opt"><input type="radio" name="fmt" value="'+f+'"'+(i===0?' checked':'')+'><span>'+f+'</span></label>'}).join('');
  A.innerHTML=M.cfgAI.map(function(f,i){return '<label class="opt"><input type="checkbox" value="'+f+'"'+(i<2?' checked':'')+'><span>'+f+'</span></label>'}).join('');
  var steps=$('#cfgSteps'),go=$('#cfgGo');
  function render(){
    var fmt=$('input[name=fmt]:checked',F).value,ai=$$('input:checked',A).map(function(i){return i.value});
    var s=[['Briefing de '+fmt.toLowerCase(),0],['Proposta e referência',ai.indexOf('Roteiro')>-1],['Imagens geradas para aprovar',ai.indexOf('Imagens geradas')>-1],['Planos de vídeo generativo',ai.indexOf('Vídeo generativo')>-1],['Gravação no estúdio ou externa',0],['Voz e dublagem',ai.indexOf('Voz e dublagem')>-1],['Edição, cor e trilha',0],['Legendas e cortes automáticos',ai.indexOf('Legendas e cortes')>-1],['Entrega no portal com aprovação',0],['Atendimento no WhatsApp após o lançamento',ai.indexOf('Atendimento no WhatsApp')>-1]];
    var hasGen=ai.indexOf('Imagens geradas')>-1||ai.indexOf('Vídeo generativo')>-1;
    steps.innerHTML=s.map(function(x){var isAI=x[1]===true;var labelOnly=(x[0]==='Gravação no estúdio ou externa'&&hasGen&&ai.length>1);
      var optional=/^(Imagens|Planos|Voz|Legendas|Atendimento)/.test(x[0]);
      if(optional&&!isAI)return '';
      return '<li class="'+(isAI?'ai':'')+'">'+x[0]+'</li>'}).join('');
    go.setAttribute('href','#/contato?fluxo='+encodeURIComponent(fmt+': '+ai.join(', ')));
    window.__fluxo=fmt+' com IA em: '+(ai.join(', ')||'nenhuma etapa');
  }
  $$('input',F).concat($$('input',A)).forEach(function(i){i.addEventListener('change',render)});
  render();
}
/* reserva */
function booking(){
  var slots=$('#slots'),h=['09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00'];
  slots.innerHTML=h.map(function(t,i){return '<label><input type="radio" name="slot" value="'+t+'"'+(i===1?' checked':'')+(i===3?' disabled':'')+'><span>'+t+'</span></label>'}).join('');
  var d=new Date();d.setDate(d.getDate()+3);$('#bDia').value=d.toISOString().slice(0,10);
  var PRECO_HORA=250,PRECO_EP=500;
  function tot(){var pod=$('#bModo').value==='podcast';$('#bHWrap').hidden=pod;$('#bEpWrap').hidden=!pod;
    var v=pod?PRECO_EP*parseInt($('#bEp').value,10):PRECO_HORA*parseInt($('#bH').value,10);
    $('#bTot').textContent='R$ '+v.toLocaleString('pt-BR')}
  ['#bH','#bModo','#bEp','#bFmt'].forEach(function(q){$(q).addEventListener('change',tot)});tot();
  $('#book').addEventListener('submit',function(e){e.preventDefault();$('#bOk').classList.add('on')});
}
/* formulário */
function quote(){
  var f=$('#quote');
  function check(inp,valid){var w=inp.closest('.f');w.classList.toggle('err',!valid);inp.setAttribute('aria-invalid',!valid);var m=$('.msg',w);if(m){m.id=inp.id+'E';if(!valid)inp.setAttribute('aria-describedby',m.id);else inp.removeAttribute('aria-describedby')}return valid}
  var rules={qNome:function(v){return v.trim().length>1},qWa:function(v){return v.replace(/\D/g,'').length>=10},qMsg:function(v){return v.trim().length>5}};
  Object.keys(rules).forEach(function(id){var i=$('#'+id);i.addEventListener('blur',function(){check(i,rules[id](i.value))});i.addEventListener('input',function(){if(i.closest('.f').classList.contains('err'))check(i,rules[id](i.value))})});
  f.addEventListener('submit',function(e){e.preventDefault();var ok=true,first=null;
    Object.keys(rules).forEach(function(id){var i=$('#'+id);var v=check(i,rules[id](i.value));if(!v){ok=false;first=first||i}});
    if(first)first.focus();
    $('#qOk').classList.toggle('on',ok);
    if(ok&&window.__fluxo)$('#qOk').textContent='Recebido (exemplo). Fluxo escolhido: '+window.__fluxo+'. Nada foi enviado: este é um mock.';
  });
}

/* ---------- hero: canvas e timecode ---------- */
function hero(){
  /* rev7: fundo animado antigo removido; o fundo agora é js/chuva.js */
  var tcs=$$('.tc'),s0=performance.now();
  function pad(n){return String(n).padStart(2,'0')}
  function tick(){var e=(performance.now()-s0),f=Math.floor(e/1000*24)%24,s=Math.floor(e/1000)%60,m=Math.floor(e/60000)%60;var v='00:'+pad(m)+':'+pad(s)+':'+pad(f);tcs.forEach(function(x){x.textContent=v})}
  if(reduce){tcs.forEach(function(x){x.textContent='00:00:12:00'})}else setInterval(tick,41);
}
function heroIn(){
  if(!window.gsap||reduce)return;
  var spans=$$('.hero h1 .ln>span');
  gsap.set(spans,{yPercent:110});
  gsap.to(spans,{yPercent:0,duration:.9,stagger:.12,ease:'expo.out',delay:.1});
  gsap.killTweensOf('.hero-row>*');gsap.fromTo('.hero-row>*',{opacity:0,y:24},{opacity:1,y:0,duration:.8,stagger:.1,delay:.6,ease:'expo.out',overwrite:true,clearProps:'opacity,transform'});
}

/* ---------- roteamento ---------- */
var pages=$$('.page'),links=$$('.nav a:not(.btn)');
function route(){
  var rootEl=document.documentElement,firstPaint=!rootEl.classList.contains('routed')&&rootEl.classList.contains('r-home');
  var h=location.hash.replace(/^#\/?/,'').split('?')[0]||'home';
  var pg=pages.filter(function(p){return p.dataset.page===h})[0]||pages[0];
  pages.forEach(function(p){p.classList.toggle('on',p===pg)});
  links.forEach(function(a){var on=a.getAttribute('href')==='#/'+pg.dataset.page;if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.title=pg.dataset.title+' | Mentors Studio, Porto Velho (MOCK)';
  window.scrollTo(0,0);
  setTimeout(function(){window.dispatchEvent(new Event('resize'))},30);
  $('#nav').classList.remove('on');$('#burger').setAttribute('aria-expanded','false');
  reveal(pg);
  if(pg.dataset.page==='home'){if(!firstPaint)heroIn();countUp()}
  rootEl.classList.add('routed');
  if(!reduce&&window.ScrollTrigger&&pg.dataset.page==='home'){ScrollTrigger.getAll().forEach(function(s){s.kill()})}
}
var io=null;
function reveal(pg){
  $$('.rv',pg).forEach(function(n){n.classList.remove('in')});
  if(!('IntersectionObserver' in window)||reduce){$$('.rv',pg).forEach(function(n){n.classList.add('in')});return}
  if(io)io.disconnect();
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});
  $$('.rv',pg).forEach(function(n){io.observe(n)});
}
function countUp(){/* contadores agora em rev4.js (ao entrar na viewport) */}
/* menu */
$('#burger').addEventListener('click',function(){var on=$('#nav').classList.toggle('on');this.setAttribute('aria-expanded',on);this.setAttribute('aria-label',on?'Fechar menu':'Abrir menu')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('#nav').classList.contains('on')){$('#nav').classList.remove('on');$('#burger').setAttribute('aria-expanded','false');$('#burger').focus()}});

/* init */
buildPipe($('#pipeHome'));
services($('#homeServices'),4);services($('#allServices'));

eps($('#homeEps'));eps($('#allEps'));
matrix();roster();reel();cfg();booking();quote();hero();
window.addEventListener('hashchange',route);route();
$$('[data-wa]').forEach(function(a){a.href='https://wa.me/5569996022671';a.target='_blank';a.rel='noopener noreferrer'});
})();

;
/* >>> js/rev3.js */
/* Revisão 3: cases reais, portal do cliente (mockups), equipe, faixa do mock. Dados de portal são EXEMPLO. */
(function(){
'use strict';
var M=window.MOCK,$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- 4 frentes (ecossistema do site atual) ---------- */
var FR=[
 ['Crescimento e comercial','Tráfego, Google Meu Negócio, CRM e automação.','Estratégia comercial e tráfego pago|Google Meu Negócio e Analytics|CRM e automação comercial sob medida'],
 ['IA e tecnologia','Atendimento no WhatsApp, sites e software sob medida.','Chatwoot, bots e agentes de IA no WhatsApp|Sites de alta conversão e landing pages|Apps e software sob medida para a sua empresa'],
 ['Audiovisual e estúdio','Filme, foto e estúdio em Porto Velho.','Filmmaker, videomaker, comerciais e fotografia|Cobertura de eventos e casamentos|Podcasts, cursos e gravações em estúdio'],
 ['Marca e conteúdo','Identidade visual, posicionamento e direção criativa.','Branding, identidade visual e design|Posicionamento para empresas e pessoa física|Direção criativa para blogueiras e creators']
];
var fr=$('#fronts');
if(fr)fr.innerHTML=FR.map(function(f,i){return '<article class="front"><span class="mono">0'+(i+1)+'</span><h3>'+f[0]+'</h3><p class="mute">'+f[1]+'</p><ul>'+f[2].split('|').map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><a class="btn ghost" href="#/contato">Pedir orçamento</a></article>'}).join('');

/* ---------- cases ---------- */
var cm=$('#cmodal'),lastBtn=null;
function card(c){return '<button type="button" class="ccard" data-id="'+c.id+'" aria-label="Abrir: '+esc(c.t)+'"><span class="cimg"><img src="'+c.img+'" alt="" loading="lazy"></span><span class="mono ck">'+esc(c.s)+'</span><span class="ct">'+esc(c.t)+'</span><span class="mono cc">'+esc(c.c)+'</span></button>'}
function grid(root,arr){root.innerHTML=arr.map(card).join('');$$('.ccard',root).forEach(function(b){b.addEventListener('click',function(){openCase(b.dataset.id,b)})})}
function openCase(id,btn){
  var c=M.cases.filter(function(x){return x.id===id})[0];if(!c)return;lastBtn=btn;
  $('#cmImg').src=c.img;$('#cmImg').alt=c.t;$('#cmK').textContent=c.s;$('#cmT').textContent=c.t;$('#cmC').textContent=c.c;$('#cmD').textContent=c.d;
  var a=$('#cmA');a.href=c.url;a.textContent=c.cta;
  cm.className='cmodal '+c.k;
  if(cm.showModal)cm.showModal();else cm.setAttribute('open','');
  $('#cmX').focus();
}
function closeCase(){if(cm.close)cm.close();else cm.removeAttribute('open');if(lastBtn)lastBtn.focus()}
if(cm){
  $('#cmX').addEventListener('click',closeCase);
  cm.addEventListener('click',function(e){if(e.target===cm)closeCase()});
  cm.addEventListener('cancel',function(e){e.preventDefault();closeCase()});
}
var hc=$('#homeCases');if(hc)grid(hc,M.cases.slice(0,6));
var ac=$('#allCases');
if(ac){
  var F=[['todos','Todos'],['podcast','Podcast'],['video','Vídeos'],['instagram','Instagram']],box=$('#caseFilters');
  box.innerHTML=F.map(function(x,i){return '<button class="chip" type="button" data-f="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>'}).join('');
  $$('.chip',box).forEach(function(b){b.addEventListener('click',function(){$$('.chip',box).forEach(function(o){o.setAttribute('aria-pressed',o===b)});grid(ac,M.cases.filter(function(c){return b.dataset.f==='todos'||c.k===b.dataset.f}))})});
  grid(ac,M.cases);
}

/* ---------- portal ---------- */
var BENS=['Entregas num só lugar: status, link e chat de cada uma','Aprovar ou pedir ajustes sem e-mail nem WhatsApp perdido','Pagamentos e contrato visíveis, com Pago ou Pendente','Reuniões, solicitações e contrato no mesmo login'];
['bensHome','bensPage'].forEach(function(id){var r=$('#'+id);if(r)r.innerHTML=BENS.slice(0,id==='bensHome'?4:5).map(function(b){return '<li>'+b+'</li>'}).join('')});
/* mockups desenhados (tour/abas CRM e Redes) removidos na revisão 5: o Portal usa telas reais em js/portal.js */
$$('[data-demo]').forEach(function(a){a.addEventListener('click',function(){window.__fluxo='demonstração do Portal do cliente (Mentors OS)'})});

/* ---------- equipe ---------- */
var ARE={'adriana-ferreira':'socios','lucas-ramos':'socios','paulo-adriel':'socios','gabriel-fonseca':'comercial','levi-fernandes':'marca','falyne-nascimento':'financeiro','endrew':'audiovisual','george-henrique':'audiovisual','guxta-monteiro':'audiovisual','marlom-farias':'audiovisual','samarah-smith':'audiovisual','talita-cesar':'audiovisual'};
var ROL={'Adriana Ferreira':'Sócia Fundadora','Lucas Ramos':'Sócio Fundador · Comercial','Paulo Adriel':'Sócio Fundador · Especialista em IA','Gabriel Fonseca':'Tráfego Pago','Levi Fernandes':'Branding e Designer','Falyne Nascimento':'Financeiro','Endrew':'Fotógrafo e Editor','George Henrique':'Fotógrafo','Guxta Monteiro':'Filmmaker e Editor','Marlom Farias':'Filmmaker e Editor','Samarah Smith':'Videomaker e Mobile','Talita Cesar':'Publicitária e Videomaker Mobile'};
var TEAM=Object.keys(ROL).map(function(n){var s=n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ /g,'-');return {n:n,r:ROL[n],s:s,a:ARE[s]}});
function tcard(p){return '<article class="pc" tabindex="0" aria-label="'+esc(p.n)+', '+esc(p.r)+'"><div class="pf"><img src="assets/equipe/'+p.s+'.webp" srcset="assets/equipe/'+p.s+'-400.webp 400w, assets/equipe/'+p.s+'.webp 800w" sizes="(max-width:560px) 46vw, (max-width:1100px) 30vw, 240px" alt="'+esc(p.n)+', '+esc(p.r)+'" width="800" height="1000" loading="lazy"></div><h3>'+esc(p.n)+'</h3><p class="mono">'+esc(p.r)+'</p><span class="mono soon">Portfólio em breve</span></article>'}
function tgrid(root,arr){root.innerHTML=arr.map(tcard).join('')}
var th=$('#teamHome');if(th)tgrid(th,TEAM);
var ta=$('#teamAll');
if(ta){
  var G=[['todos','Todos'],['socios','Sócios'],['comercial','Comercial e tráfego'],['marca','Marca e design'],['audiovisual','Audiovisual'],['financeiro','Financeiro']],tb=$('#teamFilters');
  tb.innerHTML=G.map(function(x,i){return '<button class="chip" type="button" data-f="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>'}).join('');
  $$('.chip',tb).forEach(function(b){b.addEventListener('click',function(){$$('.chip',tb).forEach(function(o){o.setAttribute('aria-pressed',o===b)});tgrid(ta,TEAM.filter(function(p){return b.dataset.f==='todos'||p.a===b.dataset.f}))})});
  tgrid(ta,TEAM);
}

/* ---------- faixa do mock recolhível ---------- */
var mb=$('#mockBar');
if(mb){
  try{if(sessionStorage.getItem('mockbar')==='0')mb.classList.add('off')}catch(e){}
  $('#mockX').addEventListener('click',function(){mb.classList.add('off');try{sessionStorage.setItem('mockbar','0')}catch(e){}});
}
/* revela (rv) em conteúdo gerado depois do reveal inicial */
window.dispatchEvent(new Event('hashchange'));
})();

;
/* >>> js/rev3b.js */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* ancoras da Home */
$$('[data-anc]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.getElementById(a.dataset.anc);if(t){var y=t.getBoundingClientRect().top+window.scrollY-64;window.scrollTo({top:y,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}})});
/* form rápido da Home */
var f=$('#quick');
if(f){
  var rules={kNome:function(v){return v.trim().length>1},kWa:function(v){return v.replace(/\D/g,'').length>=10}};
  function chk(i,ok){var w=i.closest('.f');w.classList.toggle('err',!ok);i.setAttribute('aria-invalid',!ok);return ok}
  Object.keys(rules).forEach(function(id){var i=$('#'+id);i.addEventListener('blur',function(){chk(i,rules[id](i.value))})});
  f.addEventListener('submit',function(e){e.preventDefault();var ok=true,first=null;Object.keys(rules).forEach(function(id){var i=$('#'+id);var v=chk(i,rules[id](i.value));if(!v){ok=false;first=first||i}});if(first)first.focus();$('#kOk').classList.toggle('on',ok)});
}
/* pausa o canvas do hero fora da tela e o marquee de logos */
/* botão fixo some na página de contato */
var st=$('.stick');
function sync(){if(st)st.style.display=(location.hash.indexOf('contato')>-1)?'none':''}
window.addEventListener('hashchange',sync);sync();
})();

;
/* >>> js/portal-data.js */
/* Telas REAIS do portal (Mentors OS), capturadas do app LOCAL com a conta de demonstração ALPHA. Ver assets/portal/LEIA-ME.md.
   hot = destaques [x,y,largura,altura,rótulo] em pixels da captura desktop (1440x900). */
window.PORTAL={
 base:'assets/portal/',
 screens:[
  {id:'dashboard',side:'cliente',t:'Visão geral',url:'/dashboard',cap:'Ao entrar, o cliente vê projetos ativos, progresso geral, solicitações abertas e os próximos prazos.',alt:'Visão geral do portal do cliente: 3 projetos ativos, 43% de progresso, próximos prazos e seus projetos'},
  {id:'entregas',side:'cliente',t:'Entregas',url:'/entregas',cap:'Todos os trabalhos do estúdio numa tabela: status, responsável, prazo, projeto e itens ligados (chat, pagamento).',alt:'Tabela de entregas do cliente com status Em produção, responsável, prazo, projeto e itens ligados',hot:[[366,414,136,456,'Status'],[1017,414,272,456,'Chat e Pago']]},
  {id:'entregas-link-pago',side:'cliente',t:'Link, chat e pagamento',url:'/entregas',cap:'Na própria linha: link do material, conversa da entrega e se está Pago ou Pendente.',alt:'Tabela de entregas rolada: status Aprovado e Publicado, botões Link, chat e etiquetas Pago ou Pendente',hot:[[366,222,136,640,'Status'],[1017,222,272,640,'Link, chat, Pago ou Pendente']]},
  {id:'detalhe',side:'cliente',t:'Detalhe da entrega',url:'/entregas',cap:'Abre ao clicar na linha: status, prazo, material entregue, conversa com a equipe e a cobrança ligada, sem sair da tela.',alt:'Painel lateral de uma entrega aprovada com material, conversa e cobrança pendente',hot:[[1003,106,96,30,'Status'],[1003,452,402,160,'Link, chat e cobrança'],[1003,684,402,52,'Abrir']]},
  {id:'entregas-calendario',side:'cliente',t:'Calendário de publicação',url:'/entregas?visao=calendario',cap:'Cada peça aparece no dia em que vai ao ar. Cor por situação: aguardando você, em produção, aprovada, publicada.',alt:'Calendário de dezembro com peças por situação'},
  {id:'entregas-lista',side:'cliente',t:'Lista e downloads',url:'/entregas?visao=lista',cap:'Lista de entregas com filtro por projeto e mês, seleção, download em .zip e compartilhamento.',alt:'Lista de entregas com filtros, seleção, baixar zip e compartilhar'},
  {id:'entregas-projetos',side:'cliente',t:'Projetos e progresso',url:'/entregas?visao=projetos',cap:'Por projeto: quantas entregas já foram feitas e quanto falta, em barras de progresso.',alt:'Projetos com barras de progresso e porcentagem concluída'},
  {id:'reunioes',side:'cliente',t:'Reuniões',url:'/reunioes',cap:'As notas das reuniões com o estúdio: o que foi decidido, quem participou e os próximos passos.',alt:'Lista de reuniões com nota de pauta'},
  {id:'pagamentos',side:'cliente',t:'Pagamentos',url:'/pagamentos',cap:'Cobranças com vencimento, situação (paga, no prazo, atrasada), pagamento por PIX e recibo. A chave PIX do estúdio está desfocada nesta imagem.',alt:'Financeiro do cliente com cobranças atrasada, no prazo e paga, e chave PIX desfocada',hot:[[146,590,402,310,'Atrasada'],[565,590,402,310,'No prazo'],[983,590,402,310,'Paga, com recibo']]},
  {id:'contrato',side:'cliente',t:'Contrato',url:'/contrato',cap:'O contrato do cliente com o estúdio, com a situação das assinaturas e o PDF disponível.',alt:'Tela de contrato assinado pelas duas partes'},
  {id:'solicitacoes',side:'cliente',t:'Solicitações',url:'/minhas-solicitacoes',cap:'O cliente pede um conteúdo novo, e o pedido vira tarefa no estúdio com próximo passo e prazo.',alt:'Minhas solicitações com um pedido na fila'},
  {id:'tarefas',side:'equipe',t:'Quadro de tarefas',url:'/tarefas',cap:'A equipe trabalha num quadro por projeto: sem iniciar, a fazer, em andamento, aguardando aprovação, concluído.',alt:'Quadro de tarefas da equipe em colunas'},
  {id:'tarefas-aprovacao',side:'equipe',t:'Aprovação antes de publicar',url:'/tarefas?scope=approval',cap:'Nada vai ao ar sem passar pela aprovação: o cliente aprovou, a equipe publica com um clique.',alt:'Tarefas aguardando aprovação com botão Publicar',hot:[[417,772,122,24,'Cliente aprovou'],[1100,748,204,46,'Publicar']]},
  {id:'reservas',side:'equipe',t:'Reservas',url:'/reservas',cap:'Reserva de equipamento e do estúdio por data e hora, mostrando o que está livre no período.',alt:'Reservas de equipamento com câmera, cartão de memória, estúdio e gimbal'},
  {id:'clientes',side:'equipe',t:'Clientes',url:'/meus-clientes',cap:'Ficha por cliente, com situação e projetos, para a equipe achar tudo de um cliente em um lugar.',alt:'Lista de clientes com ficha de cliente ativo e três projetos'},
  {id:'meus-projetos',side:'equipe',t:'Projetos do estúdio',url:'/meus-projetos',cap:'Todos os projetos agrupados por cliente, com tipo, situação, integrantes e tarefas.',alt:'Projetos do estúdio agrupados por cliente'},
  {id:'notas',side:'equipe',t:'Reuniões da equipe',url:'/notas',cap:'Atas compartilhadas da equipe: o cliente vê só as notas que a equipe liberar.',alt:'Notas de reunião da equipe'}
 ],
 tourHome:['dashboard','entregas-link-pago','detalhe','pagamentos','reunioes','tarefas-aprovacao','reservas'],
 tourPage:['entregas','entregas-link-pago','detalhe','pagamentos','contrato','tarefas-aprovacao'],
 cliente:['dashboard','entregas','entregas-link-pago','detalhe','entregas-calendario','entregas-lista','entregas-projetos','reunioes','pagamentos','contrato','solicitacoes'],
 equipe:['tarefas','tarefas-aprovacao','reservas','clientes','meus-projetos','notas']
};

;
/* >>> js/portal-extras-data.js */
window.PORTAL_EXTRAS=[{"id": "cliente-aprovacao", "lado": "cliente", "titulo": "Aprovar a entrega ou pedir ajustes", "legenda_de_beneficio": "Veja a entrega, aprove com um clique ou peça ajustes com observação, sem trocar mensagem solta.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/cliente-aprovacao-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/cliente-aprovacao-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.1431, "y": 0.7182, "w": 0.0967, "h": 0.0489, "texto": "Aprovar a entrega em um clique"}, {"x": 0.2467, "y": 0.7182, "w": 0.0734, "h": 0.0489, "texto": "Pedir ajuste com observação"}, {"x": 0.1431, "y": 0.3809, "w": 0.0821, "h": 0.0489, "texto": "Link para ver a entrega"}], "destaques_mobile": [{"x": 0.0846, "y": 0.7629, "w": 0.3938, "h": 0.0521, "texto": "Aprovar a entrega em um clique"}, {"x": 0.504, "y": 0.7629, "w": 0.2709, "h": 0.0521, "texto": "Pedir ajuste com observação"}, {"x": 0.0846, "y": 0.3682, "w": 0.303, "h": 0.0521, "texto": "Link para ver a entrega"}]}, {"id": "cliente-chat-entrega", "lado": "cliente", "titulo": "Conversa dentro da entrega", "legenda_de_beneficio": "Tire dúvidas com o estúdio na própria entrega, com todo o histórico junto do material.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/cliente-chat-entrega-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/cliente-chat-entrega-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.6965, "y": 0.5584, "w": 0.0593, "h": 0.0238, "texto": "Conversa da entrega com o estúdio"}], "destaques_mobile": [{"x": 0.0487, "y": 0.8749, "w": 0.2191, "h": 0.0254, "texto": "Conversa da entrega com o estúdio"}]}, {"id": "cliente-entregas-aguardando", "lado": "cliente", "titulo": "Entregas aguardando você, com link, chat e cobrança", "legenda_de_beneficio": "Uma tabela mostra o que espera a sua aprovação, o link do material, as mensagens e se a cobrança está paga ou pendente.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/cliente-entregas-aguardando-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/cliente-entregas-aguardando-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.2493, "y": 0.6987, "w": 0.0986, "h": 0.0287, "texto": "Entrega aguardando a sua aprovação"}, {"x": 0.8106, "y": 0.6885, "w": 0.0759, "h": 0.0489, "texto": "Cobrança pendente ligada à entrega"}, {"x": 0.7706, "y": 0.4859, "w": 0.056, "h": 0.0489, "texto": "Cobrança já paga"}], "destaques_mobile": [{"x": 0.0795, "y": 0.9955, "w": 0.364, "h": 0.0045, "texto": "Entrega aguardando a sua aprovação"}]}, {"id": "cliente-meu-crm", "lado": "cliente", "titulo": "Meu CRM do cliente", "legenda_de_beneficio": "Organize os seus próprios contatos e oportunidades em um funil, separado do estúdio.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/cliente-meu-crm-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/cliente-meu-crm-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.459, "y": 0.513, "w": 0.093, "h": 0.0193, "texto": "Etapas do seu funil"}], "destaques_mobile": []}, {"id": "equipe-crm-quadro", "lado": "equipe", "titulo": "CRM em quadro com selo de proposta", "legenda_de_beneficio": "Cada cartão mostra a situação da proposta, para ninguém esquecer quem está esperando resposta.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/equipe-crm-quadro-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/equipe-crm-quadro-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.4667, "y": 0.6846, "w": 0.106, "h": 0.0253, "texto": "Selo: proposta aceita"}, {"x": 0.4667, "y": 0.9411, "w": 0.1149, "h": 0.0253, "texto": "Selo: proposta enviada"}], "destaques_mobile": []}, {"id": "equipe-crm-lista", "lado": "equipe", "titulo": "CRM em lista por etapa", "legenda_de_beneficio": "Filtre por etapa e veja a proposta enviada ou aceita de cada lead sem abrir a ficha.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/equipe-crm-lista-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/equipe-crm-lista-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.2875, "y": 0.8538, "w": 0.1149, "h": 0.0253, "texto": "Situação da proposta na lista"}, {"x": 0.2875, "y": 0.6688, "w": 0.106, "h": 0.0253, "texto": "Proposta aceita"}], "destaques_mobile": [{"x": 0.0744, "y": 0.7914, "w": 0.4242, "h": 0.027, "texto": "Situação da proposta na lista"}, {"x": 0.0744, "y": 0.5275, "w": 0.3915, "h": 0.027, "texto": "Proposta aceita"}]}, {"id": "equipe-crm-propostas", "lado": "equipe", "titulo": "Ficha do lead com propostas e versões", "legenda_de_beneficio": "Anexe PDF, Word ou PowerPoint como nova versão e mantenha o histórico de cada proposta.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/equipe-crm-propostas-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/equipe-crm-propostas-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.7056, "y": 0.6602, "w": 0.1633, "h": 0.0545, "texto": "Enviar PDF, Word ou PowerPoint como nova versão"}, {"x": 0.7056, "y": 0.5017, "w": 0.1095, "h": 0.0545, "texto": "Prévia do arquivo sem baixar"}, {"x": 0.7056, "y": 0.7237, "w": 0.1086, "h": 0.0545, "texto": "Histórico de versões da proposta"}], "destaques_mobile": [{"x": 0.0821, "y": 0.7797, "w": 0.73, "h": 0.0582, "texto": "Prévia do arquivo sem baixar"}]}, {"id": "equipe-crm-previa", "lado": "equipe", "titulo": "Prévia da proposta sem baixar o arquivo", "legenda_de_beneficio": "Abra a proposta ali mesmo, dentro do CRM, e confira o conteúdo antes de falar com o cliente.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/equipe-crm-previa-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/equipe-crm-previa-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.7442, "y": 0.4607, "w": 0.2228, "h": 0.0257, "texto": "Prévia do arquivo dentro do CRM"}], "destaques_mobile": [{"x": 0.2246, "y": 0.736, "w": 0.6564, "h": 0.0274, "texto": "Prévia do arquivo dentro do CRM"}]}, {"id": "equipe-entregas-clientes", "lado": "equipe", "titulo": "Entregas de todos os clientes com selo de integridade", "legenda_de_beneficio": "A mesma tela do cliente, com todos os clientes e a conferência de que cada link de entrega continua funcionando.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/equipe-entregas-clientes-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/equipe-entregas-clientes-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.3438, "y": 0.318, "w": 0.1185, "h": 0.0545, "texto": "Conferência dos links das entregas"}, {"x": 0.1104, "y": 0.6164, "w": 0.0909, "h": 0.0311, "texto": "Selo de integridade de cada trabalho"}], "destaques_mobile": [{"x": 0.0718, "y": 0.282, "w": 0.3862, "h": 0.0521, "texto": "Conferência dos links das entregas"}, {"x": 0.0795, "y": 0.72, "w": 0.3356, "h": 0.0332, "texto": "Selo de integridade de cada trabalho"}]}, {"id": "equipe-reservas-aprovacoes", "lado": "equipe", "titulo": "Reservas de equipamento com retirada e entrega", "legenda_de_beneficio": "O pedido mostra o que foi reservado, a data e hora de retirada e de entrega, e quem decide aprova ou recusa.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/equipe-reservas-aprovacoes-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/equipe-reservas-aprovacoes-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.125, "y": 0.6473, "w": 0.0377, "h": 0.0173, "texto": "Retirada com data e hora"}, {"x": 0.2196, "y": 0.6473, "w": 0.0342, "h": 0.0173, "texto": "Entrega (devolução) com data e hora"}, {"x": 0.7831, "y": 0.6061, "w": 0.0733, "h": 0.0489, "texto": "Aprovar ou recusar a reserva"}], "destaques_mobile": [{"x": 0.0795, "y": 0.7038, "w": 0.1391, "h": 0.0185, "texto": "Retirada com data e hora"}, {"x": 0.3189, "y": 0.7038, "w": 0.1261, "h": 0.0185, "texto": "Entrega (devolução) com data e hora"}, {"x": 0.0795, "y": 0.7816, "w": 0.2605, "h": 0.0521, "texto": "Aprovar ou recusar a reserva"}]}, {"id": "equipe-reservas-devolucoes-atrasadas", "lado": "equipe", "titulo": "Devoluções atrasadas em destaque", "legenda_de_beneficio": "Equipamento que passou do prazo aparece em vermelho, com os dias de atraso e o botão para cobrar a devolução.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/equipe-reservas-devolucoes-atrasadas-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/equipe-reservas-devolucoes-atrasadas-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.8822, "y": 0.5695, "w": 0.0525, "h": 0.0353, "texto": "Devolução atrasada em destaque"}, {"x": 0.2075, "y": 0.675, "w": 0.1401, "h": 0.0545, "texto": "Cobrar a devolução com um toque"}], "destaques_mobile": [{"x": 0.7214, "y": 0.3855, "w": 0.194, "h": 0.0348, "texto": "Devolução atrasada em destaque"}, {"x": 0.3791, "y": 0.584, "w": 0.4661, "h": 0.0521, "texto": "Cobrar a devolução com um toque"}]}, {"id": "equipe-financeiro", "lado": "equipe", "titulo": "Financeiro: recebido x em aberto", "legenda_de_beneficio": "Veja quanto já entrou, quanto está em aberto e quais clientes devem, em um painel só.", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/equipe-financeiro-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/equipe-financeiro-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.1146, "y": 0.3572, "w": 0.1135, "h": 0.0193, "texto": "Recebido x em aberto"}], "destaques_mobile": [{"x": 0.041, "y": 0.1557, "w": 0.399, "h": 0.0215, "texto": "Recebido x em aberto"}]}, {"id": "equipe-hub", "lado": "equipe", "titulo": "Hub do escritório com a equipe nos setores", "legenda_de_beneficio": "A equipe aparece como personagens em cada setor, com quem está trabalhando agora, hora e clima. (Faixa de alerta do ambiente local ocultada nesta imagem.)", "rotulo": "Tela real do portal, dados de demonstração", "desktop": "assets/portal/extras/equipe-hub-desktop.webp", "desktop_px": [1440, 900], "mobile": "assets/portal/extras/equipe-hub-mobile.webp", "mobile_px": [780, 1688], "destaques": [{"x": 0.2799, "y": 0.3019, "w": 0.5472, "h": 0.6981, "texto": "Escritório com a equipe nos setores"}], "destaques_mobile": [{"x": 0.0436, "y": 0.3295, "w": 0.9128, "h": 0.6705, "texto": "Escritório com a equipe nos setores"}]}];

;
/* >>> js/portal-extras.js */
/* Integra assets/portal/extras (extras.json -> js/portal-extras-data.js) ao visualizador do Portal. Só imagens que existem no extras.json. */
(function(){
var P=window.PORTAL,X=window.PORTAL_EXTRAS;if(!P||!Array.isArray(X)||!X.length)return;
var URLS={'cliente-aprovacao':'/entregas','cliente-chat-entrega':'/entregas','cliente-entregas-aguardando':'/entregas','cliente-meu-crm':'/meu-crm','equipe-crm-quadro':'/crm','equipe-crm-lista':'/crm','equipe-crm-propostas':'/crm','equipe-crm-previa':'/crm','equipe-entregas-clientes':'/entregas','equipe-reservas-aprovacoes':'/reservas','equipe-reservas-devolucoes-atrasadas':'/reservas','equipe-financeiro':'/financeiro','equipe-hub':'/home'};
X.forEach(function(x){
  var base=x.lado+'-';var id=x.id.indexOf(base)===0?x.id:x.id;
  P.screens.push({id:x.id,side:x.lado==='cliente'?'cliente':'equipe',t:x.titulo,url:URLS[x.id]||'',cap:x.legenda_de_beneficio,alt:x.titulo+' (tela real do portal, dados de demonstração)',
    hot:(x.destaques||[]).map(function(d){return [Math.round(d.x*1440),Math.round(d.y*900),Math.round(d.w*1440),Math.round(d.h*900),d.texto]}),
    file:{d:x.desktop,m:x.mobile},rotulo:x.rotulo,extra:true});
});
function ids(side){return X.filter(function(x){return x.lado===side}).map(function(x){return x.id})}
P.cliente=P.cliente.concat(ids('cliente'));P.equipe=P.equipe.concat(ids('equipe'));
/* tour da Home e da página: aprovação do cliente e CRM com propostas entram no tour */
P.tourHome.splice(2,0,'cliente-aprovacao');P.tourHome.splice(6,0,'equipe-crm-propostas');
P.tourPage.splice(2,0,'cliente-aprovacao');P.tourPage.push('equipe-crm-propostas','equipe-hub');
})();

;
/* >>> js/portal.js */
/* Visualizador das telas REAIS do portal: moldura de navegador + celular, tour animado, destaques, lightbox. */
(function(){
'use strict';
var P=window.PORTAL;if(!P)return;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var by={};P.screens.forEach(function(s){by[s.id]=s});
function src(s,k){if(s.file)return k==='m'?s.file.m:s.file.d;return P.base+s.side+'-'+s.id+'-'+(k==='m'?'mobile':'desktop')+'.webp'}
var SIDE={cliente:'Lado do cliente',equipe:'Lado da equipe'};
var REAL='Tela real do portal, conta de demonstração';
function rot(s){return s.rotulo||REAL}

/* ---------- lightbox ---------- */
var lb=null,lbList=[],lbI=0,lbBack=null;
function buildLb(){
  lb=document.createElement('dialog');lb.className='pv-lb';lb.setAttribute('aria-labelledby','pvLbT');
  lb.innerHTML='<div class="pv-lb-in"><div class="pv-lb-top"><p class="mono pv-lb-real">'+REAL+'</p><button type="button" class="pv-lb-x" aria-label="Fechar">&times;</button></div><div class="pv-lb-img"><img alt=""></div><div class="pv-lb-bot"><button type="button" class="btn ghost pv-lb-p">Anterior</button><div><h3 id="pvLbT"></h3><p class="pv-lb-c"></p></div><button type="button" class="btn ghost pv-lb-n">Próxima</button></div></div>';
  document.body.appendChild(lb);
  $('.pv-lb-x',lb).addEventListener('click',closeLb);
  $('.pv-lb-p',lb).addEventListener('click',function(){lbGo(-1)});
  $('.pv-lb-n',lb).addEventListener('click',function(){lbGo(1)});
  lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
  lb.addEventListener('cancel',function(e){e.preventDefault();closeLb()});
  lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight')lbGo(1);else if(e.key==='ArrowLeft')lbGo(-1)});
}
function lbShow(){
  var s=lbList[lbI],img=$('img',lb),mob=window.innerWidth<=700;
  img.src=src(s,mob?'m':'d');img.alt=s.alt;
  lb.classList.toggle('mob',mob);
  $('#pvLbT',lb).textContent=SIDE[s.side]+': '+s.t;$('.pv-lb-real',lb).textContent=rot(s);$('.pv-lb-c',lb).textContent=s.cap;
  var one=lbList.length<2;$('.pv-lb-p',lb).hidden=one;$('.pv-lb-n',lb).hidden=one;
}
function lbGo(d){lbI=(lbI+d+lbList.length)%lbList.length;lbShow()}
function openLb(list,i,back){
  if(!lb)buildLb();lbList=list;lbI=i;lbBack=back;lbShow();
  if(lb.showModal)lb.showModal();else lb.setAttribute('open','');
  $('.pv-lb-x',lb).focus();
}
function closeLb(){if(lb.close)lb.close();else lb.removeAttribute('open');if(lbBack)lbBack.focus()}

/* ---------- visualizador ---------- */
var uid=0;
/* rev7: legendas dos destaques nunca saem da moldura do print */
function clampHots(box){
  var W=box.getBoundingClientRect().width;
  $$('.hot',box).forEach(function(h){var b=h.querySelector('b');if(!b)return;b.style.transform='';b.style.top='';
    var hr=h.getBoundingClientRect(),br=b.getBoundingClientRect(),bx=box.getBoundingClientRect(),dx=0,dy=0;
    if(br.top<bx.top+2){b.style.top='auto';b.style.bottom='-31px';b.querySelector&&0;br=b.getBoundingClientRect();if(br.bottom>bx.bottom-2){b.style.bottom='auto';b.style.top='3px'}}
    br=b.getBoundingClientRect();
    if(br.right>bx.right-2)dx=bx.right-2-br.right;if(br.left+dx<bx.left+2)dx=bx.left+2-br.left;
    if(dx)b.style.transform='translateX('+Math.round(dx)+'px)';});
}
window.addEventListener('resize',function(){$$('.pv-hots').forEach(clampHots)});
function mount(root,o){
  if(!root)return;
  var list=o.ids.map(function(id){return by[id]}).filter(Boolean),cur=0,timer=null,vis=true,hold=false,id='pv'+(++uid);
  root.classList.add('pv');
  root.innerHTML=
   '<div class="pv-tabs" role="tablist" aria-label="'+esc(o.label)+'">'+list.map(function(s,i){return '<button type="button" role="tab" class="pv-tab" id="'+id+'t'+i+'" aria-selected="'+(i===0)+'" aria-controls="'+id+'p" data-i="'+i+'" tabindex="'+(i?-1:0)+'"><span class="mono">'+String(i+1).padStart(2,'0')+'</span><b>'+esc(s.t)+'</b></button>'}).join('')+'</div>'+
   '<div class="pv-stage" role="tabpanel" id="'+id+'p" aria-labelledby="'+id+'t0">'+
    '<div class="pv-desk"><div class="pv-bar" aria-hidden="true"><i></i><i></i><i></i><span class="pv-url mono"></span><em class="mono">tela real</em></div>'+
     '<button type="button" class="pv-zoom pv-zd"><span class="pv-shots"><img class="a on" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" width="1600" height="1000"><img class="b" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" width="1600" height="1000"><span class="pv-hots" aria-hidden="true"></span></span><span class="pv-zh mono" aria-hidden="true">Ampliar</span></button></div>'+
    '<div class="pv-phone"><div class="pv-ph-in"><button type="button" class="pv-zoom pv-zm"><span class="pv-shots pv-pshots"><img class="a on" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" width="780" height="1688"><img class="b" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" width="780" height="1688"></span><span class="pv-zh mono" aria-hidden="true">Ampliar</span></button></div></div>'+
   '</div>'+
   '<div class="pv-cap"><div><p class="mono pv-side"></p><h3 class="pv-h"></h3><p class="pv-p"></p></div><ul class="pv-lg" aria-label="O que olhar nesta tela"></ul></div>'+
   '<p class="pv-real mono"><b>'+REAL+'</b> ALPHA (dados fictícios de treinamento) · captura de 11/12/2026</p>';
  var tabs=$$('.pv-tab',root),stage=$('.pv-stage',root),hots=$('.pv-hots',root),panel=stage;
  /* 3G: as telas só baixam quando o visualizador chega perto da tela (os de páginas escondidas esperam a visita) */
  var seen=!('IntersectionObserver' in window),pend={};
  function swap(box,url,alt){
    if(!seen){pend[box.className]=[box,url,alt];return}
    var a=$('img.a',box),b=$('img.b',box),on=a.classList.contains('on')?a:b,off=on===a?b:a;
    off.alt=alt;off.src=url;off.classList.add('on');on.classList.remove('on');
  }
  if(!seen)new IntersectionObserver(function(es,io){if(es[0].isIntersecting){seen=true;io.disconnect();Object.keys(pend).forEach(function(k){swap(pend[k][0],pend[k][1],pend[k][2])});pend={}}},{rootMargin:'300px 0px'}).observe(root);
  function show(i){
    cur=i;var s=list[i];
    tabs.forEach(function(b,j){b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
    panel.setAttribute('aria-labelledby',id+'t'+i);
    swap($('.pv-desk',root),src(s,'d'),s.alt);swap($('.pv-phone',root),src(s,'m'),s.alt+' (versão celular)');
    $('.pv-url',root).textContent='mentorsstudio.com.br'+s.url;
    $('.pv-side',root).textContent=SIDE[s.side]+' · '+String(i+1).padStart(2,'0')+'/'+String(list.length).padStart(2,'0');
    var pr=$('.pv-real',root);pr.innerHTML='<b>'+esc(rot(s))+'</b> '+(s.extra?'dados fictícios de demonstração (banco local, nunca produção) · captura de 11/12/2026':'ALPHA (dados fictícios de treinamento) · captura de 11/12/2026');
    $('.pv-h',root).textContent=s.t;$('.pv-p',root).textContent=s.cap;
    var hs=s.hot||[];
    hots.innerHTML=hs.map(function(h,k){return '<span class="hot" style="left:'+(h[0]/14.4)+'%;top:'+(h[1]/9)+'%;width:'+(h[2]/14.4)+'%;height:'+(h[3]/9)+'%;animation-delay:'+(k*.25)+'s"><b class="mono">'+esc(h[4])+'</b></span>'}).join('');
    clampHots(hots);
    $('.pv-lg',root).innerHTML=hs.map(function(h){return '<li>'+esc(h[4])+'</li>'}).join('');
    stage.classList.remove('flip');void stage.offsetWidth;stage.classList.add('flip');
  }
  function stop(){if(timer){clearInterval(timer);timer=null}}
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){stop();show(i)});
    b.addEventListener('keydown',function(e){var n=i,k=e.key;
      if(k==='ArrowRight'||k==='ArrowDown')n=(i+1)%tabs.length;else if(k==='ArrowLeft'||k==='ArrowUp')n=(i-1+tabs.length)%tabs.length;else if(k==='Home')n=0;else if(k==='End')n=tabs.length-1;else return;
      e.preventDefault();stop();show(n);tabs[n].focus()});
  });
  $$('.pv-zoom',root).forEach(function(z){z.addEventListener('click',function(){stop();openLb(list,cur,z)})});
  show(0);
  if(o.auto&&!reduce){
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(root);
    root.addEventListener('mouseenter',function(){hold=true});root.addEventListener('mouseleave',function(){hold=false});
    timer=setInterval(function(){if(vis&&!hold&&!document.hidden)show((cur+1)%list.length)},5200);
    root.addEventListener('pointerdown',stop);root.addEventListener('focusin',stop);
  }
}
window.PV={mount:mount};
mount($('#pvHome'),{ids:P.tourHome,auto:true,label:'Telas reais do portal'});
mount($('#pvPage'),{ids:P.tourPage,auto:true,label:'Tour pelas telas reais do portal'});
mount($('#pvClient'),{ids:P.cliente,auto:false,label:'Telas reais do lado do cliente'});
mount($('#pvTeam'),{ids:P.equipe,auto:false,label:'Telas reais do lado da equipe'});
})();

;
/* >>> data-projetos/projetos-proprios.js */
/* Projetos PRÓPRIOS em destaque (rev5). Fontes: assets/portal (prints reais, conta ALPHA de demonstração), assets/projetos/hub-escritorio (print real do Hub com avatares de teste), js/data.js (descrição e stack). */
window.PROJETOS_PROPRIOS=[
{slug:'mentors-os',nome:'Mentors OS',tipo:'software/portal',destaque:true,status:'terminado',autorizacao:'proprio',
 resumo:'O portal e o site do próprio estúdio. O cliente acompanha entregas, aprova, conversa, vê pagamentos, contrato e reuniões. A equipe trabalha em quadro de tarefas, reservas e fichas de cliente. Em produção.',
 stack:['Next.js','Supabase'],evidencia:'Em produção em mentorsstudio.com.br (js/data.js, proof da etapa 09)',
 rotulo_imagem:'Tela real do portal, conta de demonstração',
 imagens:[
  {arquivo:'assets/portal/cliente-dashboard-desktop.webp',legenda:'Visão geral do cliente'},
  {arquivo:'assets/portal/cliente-entregas-link-pago-desktop.webp',legenda:'Entregas, chat e pagamento'},
  {arquivo:'assets/portal/cliente-pagamentos-desktop.webp',legenda:'Financeiro do cliente'},
  {arquivo:'assets/portal/equipe-tarefas-aprovacao-desktop.webp',legenda:'Aprovação antes de publicar (equipe)'},
  {arquivo:'assets/portal/equipe-reservas-desktop.webp',legenda:'Reservas de equipamento e estúdio (equipe)'}
 ],link:'https://mentorsstudio.com.br/login'},
{slug:'hub-escritorio',nome:'Hub do escritório',tipo:'software/portal',destaque:true,status:'terminado',autorizacao:'proprio',
 resumo:'Escritório virtual dentro do Mentors OS: a equipe aparece como avatar num prédio de pixel art, com salas por setor, status de trabalho, hora e clima.',
 stack:['Next.js','Supabase'],evidencia:'Print real: assets/portal/extras/equipe-hub-desktop.webp (dados de demonstração); descrição em js/data.js',
 rotulo_imagem:'Tela real do portal, dados de demonstração',
 imagens:[{arquivo:'assets/portal/extras/equipe-hub-desktop.webp',legenda:'Hub com 5 pessoas fictícias nos setores'}],link:''}
];

;
/* >>> data-projetos/projetos.js */
window.PROJETOS=[{"slug":"vorath","nome":"Vorath RPG","tipo":"app mobile","resumo":"RPG de mesa solo em que um Mestre conduzido por IA narra, improvisa e reage a cada escolha. Em 5 idiomas, com tema claro e escuro.","stack":["Flutter","Dart","Firebase","IA em nuvem"],"status":"terminado","evidencia":"Publicado na Google Play (README do repo) e release v0.48.0 no GitHub","ano":2026,"imagens":[{"arquivo":"assets/projetos/vorath/01.webp","thumb":"assets/projetos/vorath/01-thumb.webp","legenda":"O Mestre narrando a cena","origem":"Vorath-showcase/assets/screenshots/04.png"},{"arquivo":"assets/projetos/vorath/02.webp","thumb":"assets/projetos/vorath/02-thumb.webp","legenda":"Aventura em andamento","origem":"Vorath-showcase/assets/screenshots/01.png"},{"arquivo":"assets/projetos/vorath/03.webp","thumb":"assets/projetos/vorath/03-thumb.webp","legenda":"Escolha de classe","origem":"Vorath-showcase/assets/shot-classe.png"},{"arquivo":"assets/projetos/vorath/04.webp","thumb":"assets/projetos/vorath/04-thumb.webp","legenda":"Tela inicial","origem":"Vorath-showcase/assets/screenshots/05.png"}],"link":"https://play.google.com/store/apps/details?id=com.paulo.vorath_rpg","autorizacao":"proprio","repo_privado":false,"ordem":1,"sem_print_publico":false},{"slug":"mirage","nome":"Mirage","tipo":"app mobile","resumo":"Publica um video em varias redes (Instagram, TikTok, YouTube Shorts, X, Reddit) com um toque, sem login e sem servidor: os dados ficam no aparelho.","stack":["Android","Kotlin"],"status":"terminado","evidencia":"Google Play (README) e release v3.12 no GitHub","ano":2026,"imagens":[{"arquivo":"assets/projetos/mirage/01.webp","thumb":"assets/projetos/mirage/01-thumb.webp","legenda":"Tela principal: midia, texto e destinos","origem":"mirage-app/assets/screen-main.jpg"},{"arquivo":"assets/projetos/mirage/02.webp","thumb":"assets/projetos/mirage/02-thumb.webp","legenda":"Plano Mirage Pro","origem":"mirage-app/assets/screen-share.jpg"},{"arquivo":"assets/projetos/mirage/03.webp","thumb":"assets/projetos/mirage/03-thumb.webp","legenda":"Tutorial de boas-vindas","origem":"mirage-app/assets/screen-tutorial.jpg"},{"arquivo":"assets/projetos/mirage/04.webp","thumb":"assets/projetos/mirage/04-thumb.webp","legenda":"Configuracoes","origem":"mirage-app/assets/screen-select.jpg"}],"link":"https://paulocodex.com/p/mirage","autorizacao":"proprio","repo_privado":false,"ordem":2,"sem_print_publico":false},{"slug":"ellae","nome":"Ellae","tipo":"app mobile","resumo":"Rede social so para mulheres verificadas, para conhecer gente perto e organizar encontros presenciais com seguranca, com eventos, comunidade e SOS.","stack":["Flutter","Dart","Firebase","iOS","Android"],"status":"terminado","evidencia":"Site no ar (ellae.app) e release v1.9.43 no GitHub","ano":2026,"imagens":[{"arquivo":"assets/projetos/ellae/01.webp","thumb":"assets/projetos/ellae/01-thumb.webp","legenda":"Arte da ficha da loja (ilustracao de divulgacao, nao e tela do app)","origem":"ellae-app/assets/print-1.jpg"},{"arquivo":"assets/projetos/ellae/02.webp","thumb":"assets/projetos/ellae/02-thumb.webp","legenda":"Arte da ficha da loja: perfis verificados","origem":"ellae-app/assets/print-4.jpg"}],"link":"https://ellae.app","autorizacao":"proprio","repo_privado":true,"ordem":3,"sem_print_publico":false},{"slug":"torque","nome":"Torque","tipo":"software/portal","resumo":"Plataforma da oficina mecanica brasileira: calculadora de custo homem/hora, suite de gestao e consulta de servicos com preco medio, no navegador e no celular.","stack":["HTML","CSS","JavaScript","PWA"],"status":"terminado","evidencia":"Em producao em torqueoficina.com.br (README: status producao)","ano":2026,"imagens":[{"arquivo":"assets/projetos/torque/01.webp","thumb":"assets/projetos/torque/01-thumb.webp","legenda":"Calculadora de custo homem/hora","origem":"torque-app/assets/app-calculadoras.png"},{"arquivo":"assets/projetos/torque/02.webp","thumb":"assets/projetos/torque/02-thumb.webp","legenda":"Inicio do app","origem":"torque-app/assets/app-inicio.png"},{"arquivo":"assets/projetos/torque/03.webp","thumb":"assets/projetos/torque/03-thumb.webp","legenda":"Landing page (tema claro)","origem":"torque-app/assets/landing-light.png"},{"arquivo":"assets/projetos/torque/04.webp","thumb":"assets/projetos/torque/04-thumb.webp","legenda":"Planos","origem":"torque-app/assets/landing-planos.png"}],"link":"https://torqueoficina.com.br","autorizacao":"proprio","repo_privado":true,"ordem":4,"sem_print_publico":false},{"slug":"beybox","nome":"BeyBox","tipo":"site","resumo":"Marketplace e comunidade de Beyblade colecionavel: pagamento protegido, catalogo por geracao, vendedor verificado e avaliador de colecao.","stack":["HTML","CSS","JavaScript"],"status":"terminado","evidencia":"No ar em beybox.com.br (README do repo)","ano":2026,"imagens":[{"arquivo":"assets/projetos/beybox/01.webp","thumb":"assets/projetos/beybox/01-thumb.webp","legenda":"Home","origem":"BeyBox/docs/apresentacao/assets/screen-home.png"},{"arquivo":"assets/projetos/beybox/02.webp","thumb":"assets/projetos/beybox/02-thumb.webp","legenda":"Ofertas a venda","origem":"BeyBox/docs/apresentacao/assets/screen-ofertas.png"},{"arquivo":"assets/projetos/beybox/03.webp","thumb":"assets/projetos/beybox/03-thumb.webp","legenda":"Como funciona (escrow)","origem":"BeyBox/docs/apresentacao/assets/screen-como-funciona.png"},{"arquivo":"assets/projetos/beybox/04.webp","thumb":"assets/projetos/beybox/04-thumb.webp","legenda":"Avaliador de colecao","origem":"BeyBox/docs/apresentacao/assets/screen-avaliador.png"}],"link":"https://beybox.com.br","autorizacao":"proprio","repo_privado":true,"ordem":5,"sem_print_publico":false},{"slug":"blade","nome":"BLADE","tipo":"ferramenta","resumo":"Cor de cinema e edicao dentro do DaVinci Resolve, com IA: motor de cor, looks e plugin de legendas (cortar, transcrever, estilizar). Compra unica, offline, em portugues.","stack":["DaVinci Resolve","DCTL","TypeScript","Python"],"status":"terminado","evidencia":"Releases blade-v1.3 e blade-app v0.7.56; README: a venda","ano":2026,"imagens":[{"arquivo":"assets/projetos/blade/01.webp","thumb":"assets/projetos/blade/01-thumb.webp","legenda":"BLADE Color: antes e depois e biblioteca de looks (imagem de demonstracao do README)","origem":"blade/assets/blade-color-app.png"},{"arquivo":"assets/projetos/blade/02.webp","thumb":"assets/projetos/blade/02-thumb.webp","legenda":"BLADE Color Pro: deteccao de camera e looks","origem":"blade/assets/blade-color-pro.png"},{"arquivo":"assets/projetos/blade/03.webp","thumb":"assets/projetos/blade/03-thumb.webp","legenda":"BLADE Subs: estilos de legenda","origem":"blade/assets/blade-subs-estilizar.png"},{"arquivo":"assets/projetos/blade/04.webp","thumb":"assets/projetos/blade/04-thumb.webp","legenda":"BLADE Subs: cortes automaticos","origem":"blade/assets/blade-subs-cortar.png"}],"link":"https://paulocodex.com/p/blade","autorizacao":"proprio","repo_privado":false,"ordem":6,"sem_print_publico":false},{"slug":"prisma","nome":"PRISMA","tipo":"software e app","resumo":"PRISMA em duas versões: no PC, a biblioteca inteligente de mídia para quem edita vídeo (indexa as pastas sem mexer nos originais, recomenda o CST do DaVinci Resolve, gera proxies e conserta clipes, offline e com IA local); no celular, o app Prisma Baixador para Android, que salva vídeo e áudio direto na galeria a partir de um link.","stack":["React","Rust","SQLite","Tauri 2","TypeScript","ffmpeg","Android","Kotlin","yt-dlp"],"status":"em finalizacao","evidencia":"PC: versão 0.9.367 (tag v0.9.367, instalador Windows). App Android Prisma Baixador: release v1.4.0.","ano":2026,"link":null,"autorizacao":"proprio","repo_privado":true,"sem_print_publico":false,"imagens":[{"arquivo":"assets/projetos/prisma/01.webp","thumb":"assets/projetos/prisma/01-thumb.webp","legenda":"Boas-vindas do PRISMA no Windows (v0.9.367)","origem":"janela do app instalado em Windows (prisma.exe) capturada com PrintWindow em 2026-12-11; recorte só do diálogo, sem miniaturas da biblioteca"},{"arquivo":"assets/projetos/prisma-baixador/01.webp","thumb":"assets/projetos/prisma-baixador/01-thumb.webp","legenda":"Tela inicial: cole o link, escolha Vídeo ou Áudio e a qualidade (app Prisma Baixador)","origem":"APK PRISMA-Baixador-1.4.0-universal (release público GitHub Paulothedeveloper/prisma-baixador) instalado no emulador Android; captura adb screencap 2026-12-11"}],"ordem":7,"versoes":[{"plataforma":"PC (Windows)","nome":"PRISMA","status":"em finalizacao","evidencia":"Versao 0.9.367 (tag v0.9.367 no repo privado, instalador Windows publico); ainda abaixo de 1.0 e versao mobile sem publicacao em loja"},{"plataforma":"App Android","nome":"Prisma Baixador","status":"terminado","evidencia":"Release v1.4.0 (APK) no GitHub","link":"https://github.com/Paulothedeveloper/prisma-baixador"}]},{"slug":"quartzo","nome":"Quartzo","tipo":"app desktop","resumo":"Segundo cerebro em Markdown, local-first e offline, feito para criadores: seus arquivos .md ficam no seu PC, com grafo, leitor de PDF e absorcao de PDFs em notas.","stack":["Tauri 2","Rust","Svelte 5","TypeScript"],"status":"terminado","evidencia":"Releases v0.83.14 (quartzo-app) e v0.80.2; Windows e macOS","ano":2026,"imagens":[{"arquivo":"assets/projetos/quartzo/01.webp","thumb":"assets/projetos/quartzo/01-thumb.webp","legenda":"Editor com cofre e propriedades","origem":"quartzo-app/preview.png"},{"arquivo":"assets/projetos/quartzo/02.webp","thumb":"assets/projetos/quartzo/02-thumb.webp","legenda":"Leitor de PDF com busca e destaques","origem":"quartzo-app/assets/quartzo-pdf-reader.png"},{"arquivo":"assets/projetos/quartzo/03.webp","thumb":"assets/projetos/quartzo/03-thumb.webp","legenda":"Absorver PDF como nota","origem":"quartzo-app/assets/quartzo-absorb.png"}],"link":"https://paulocodex.com/p/quartzo","autorizacao":"proprio","repo_privado":false,"ordem":8,"sem_print_publico":false},{"slug":"codex-ig","nome":"Codex IG","tipo":"app desktop","resumo":"Suite de crescimento e conteudo para Instagram que roda na sua propria sessao, 100% local, sem bot que loga por voce. Inclui estudio de legendas com nota.","stack":["Tauri","Rust","JavaScript"],"status":"terminado","evidencia":"Release v0.6.43 publica no GitHub (status: gratis)","ano":2026,"imagens":[{"arquivo":"assets/projetos/codex-ig/01.webp","thumb":"assets/projetos/codex-ig/01-thumb.webp","legenda":"Estudio: nota da legenda","origem":"codex-ig-desktop/docs/screen-estudio-nota.png"},{"arquivo":"assets/projetos/codex-ig/02.webp","thumb":"assets/projetos/codex-ig/02-thumb.webp","legenda":"Baixar mídia de perfil público","origem":"codex-ig-desktop/docs/screen-baixar.png"}],"link":"https://github.com/Paulothedeveloper/codex-ig-desktop/releases/latest","autorizacao":"proprio","repo_privado":false,"ordem":9,"sem_print_publico":false},{"slug":"ludex","nome":"Ludex","tipo":"app desktop","resumo":"Launcher retro multi-emulador estilo console: sua biblioteca de jogos retro num lugar so, em tela cheia, com cards e controle nativo. Windows e Android.","stack":["Tauri","Rust","React"],"status":"terminado","evidencia":"Release v1.2.12 (ludex-app) com downloads publicos","ano":2026,"imagens":[{"arquivo":"assets/projetos/ludex/01.webp","thumb":"assets/projetos/ludex/01-thumb.webp","legenda":"Arte oficial do repositorio (nao e tela do app)","origem":"ludex/docs/social-preview.png"}],"link":"https://paulocodex.com/p/ludex","autorizacao":"proprio","repo_privado":false,"ordem":10,"sem_print_publico":false},{"slug":"freya","nome":"Freya","tipo":"app desktop","resumo":"Terminal manager multiagente para quem desenvolve com varios CLIs de IA ao mesmo tempo: workspace, fluxos, biblioteca de agentes, memoria do projeto e automacoes.","stack":["Tauri 2","Rust","React"],"status":"terminado","evidencia":"Releases ate v1.6.30 no GitHub (privado)","ano":2026,"imagens":[{"arquivo":"assets/projetos/freya/01.webp","thumb":"assets/projetos/freya/01-thumb.webp","legenda":"Assistente","origem":"freya-app/tests/e2e/visual-ref/assistente-1440x900-escuro.png"},{"arquivo":"assets/projetos/freya/02.webp","thumb":"assets/projetos/freya/02-thumb.webp","legenda":"Biblioteca de agentes","origem":"freya-app/tests/e2e/visual-ref/biblioteca-1440x900-escuro.png"},{"arquivo":"assets/projetos/freya/03.webp","thumb":"assets/projetos/freya/03-thumb.webp","legenda":"Fluxo de sub-agentes","origem":"freya-app/tests/e2e/visual-ref/fluxo-1440x900-escuro.png"},{"arquivo":"assets/projetos/freya/04.webp","thumb":"assets/projetos/freya/04-thumb.webp","legenda":"Preferencias e temas","origem":"freya-app/tests/e2e/visual-ref/preferencias-1440x900-escuro.png"}],"link":null,"autorizacao":"proprio","repo_privado":true,"ordem":11,"sem_print_publico":false},{"slug":"frameforge","nome":"FrameForge","tipo":"app desktop","resumo":"Otimizador 100% reversivel de Windows para criadores, streamers e gamers: mede o hardware, simula antes de aplicar e desfaz qualquer mudanca em 1 clique.","stack":["PowerShell","JavaScript","Windows"],"status":"terminado","evidencia":"Tag v3.1.0, repositorio publico com instalacao e FAQ","ano":2026,"imagens":[{"arquivo":"assets/projetos/frameforge/01.webp","thumb":"assets/projetos/frameforge/01-thumb.webp","legenda":"Perfil da maquina","origem":"FrameForge/docs/showcase/screen-inicio.png"},{"arquivo":"assets/projetos/frameforge/02.webp","thumb":"assets/projetos/frameforge/02-thumb.webp","legenda":"Modulos e plano de ajustes","origem":"FrameForge/docs/showcase/screen-modulos.png"},{"arquivo":"assets/projetos/frameforge/03.webp","thumb":"assets/projetos/frameforge/03-thumb.webp","legenda":"Rede e inicializacao","origem":"FrameForge/docs/showcase/screen-extras.png"}],"link":"https://github.com/Paulothedeveloper/FrameForge","autorizacao":"proprio","repo_privado":false,"ordem":12,"sem_print_publico":false},{"slug":"predatorforge","nome":"PredatorForge","tipo":"app desktop","resumo":"Centro de controle leve e open-source para notebooks Acer Predator no Windows 11: ventoinhas com histerese, iluminacao RGB 4 zonas, sensores e overlay de FPS.","stack":[".NET 8","WPF","C#"],"status":"terminado","evidencia":"Tag v2.7.0, repositorio publico","ano":2026,"imagens":[{"arquivo":"assets/projetos/predatorforge/01.webp","thumb":"assets/projetos/predatorforge/01-thumb.webp","legenda":"Painel com temperaturas","origem":"PredatorForge/docs/showcase/Dash.png"},{"arquivo":"assets/projetos/predatorforge/02.webp","thumb":"assets/projetos/predatorforge/02-thumb.webp","legenda":"Curvas de ventoinha","origem":"PredatorForge/docs/showcase/Fans.png"},{"arquivo":"assets/projetos/predatorforge/03.webp","thumb":"assets/projetos/predatorforge/03-thumb.webp","legenda":"Iluminacao RGB","origem":"PredatorForge/docs/showcase/Light.png"},{"arquivo":"assets/projetos/predatorforge/04.webp","thumb":"assets/projetos/predatorforge/04-thumb.webp","legenda":"Sensores","origem":"PredatorForge/docs/showcase/Sensors.png"}],"link":"https://github.com/Paulothedeveloper/PredatorForge","autorizacao":"proprio","repo_privado":false,"ordem":13,"sem_print_publico":false},{"slug":"vazante","nome":"Vazante","tipo":"app desktop","resumo":"Utilitario Windows para ver e liberar espaco em disco: mapa de blocos por categoria, quarentena reversivel, limpeza e recuperacao. Em 5 idiomas.","stack":["C#",".NET 8","WPF"],"status":"terminado","evidencia":"Release v3.4.0 publica","ano":2026,"imagens":[{"arquivo":"assets/projetos/vazante/01.webp","thumb":"assets/projetos/vazante/01-thumb.webp","legenda":"Visao geral com mapa de blocos (dados de exemplo)","origem":"vazante/docs/screenshots/visao-geral.png"},{"arquivo":"assets/projetos/vazante/02.webp","thumb":"assets/projetos/vazante/02-thumb.webp","legenda":"Limpeza com quarentena","origem":"vazante/docs/screenshots/limpeza.png"},{"arquivo":"assets/projetos/vazante/03.webp","thumb":"assets/projetos/vazante/03-thumb.webp","legenda":"Recuperacao de arquivos","origem":"vazante/docs/screenshots/recuperacao.png"}],"link":"https://github.com/Paulothedeveloper/vazante","autorizacao":"proprio","repo_privado":false,"ordem":14,"sem_print_publico":false},{"slug":"clube-fidelidade-postos","nome":"App Clube Solimoes (fidelidade dos Postos Papagaio e Solimoes)","tipo":"app mobile","resumo":"App de fidelidade para rede de postos de combustivel: passe ao vivo, desconto no caixa, pontos, premios e painel de gestao. Em finalizacao.","stack":["React","Vite","Capacitor","Firebase","Android"],"status":"em finalizacao","evidencia":"Release v1.0.0 (privada) no GitHub; builds 1.0.1 e 1.0.2 (APK) validados em aparelho real; sem publicacao em loja confirmada","ano":2026,"imagens":[{"arquivo":"assets/projetos/clube-fidelidade-postos/01.webp","thumb":"assets/projetos/clube-fidelidade-postos/01-thumb.webp","legenda":"Início: preço do dia por posto e passe para o frentista","origem":"APP - POSTOS SOLIMOES/pesquisa/celular-real-1.0.2.png (screenshot em aparelho real, build 1.0.2)"},{"arquivo":"assets/projetos/clube-fidelidade-postos/02.webp","thumb":"assets/projetos/clube-fidelidade-postos/02-thumb.webp","legenda":"Abertura e entrada no Clube","origem":"APP - POSTOS SOLIMOES/entrega/v101-telas.png, recorte da 1ª tela (build 1.0.1, emulador)"},{"arquivo":"assets/projetos/clube-fidelidade-postos/03.webp","thumb":"assets/projetos/clube-fidelidade-postos/03-thumb.webp","legenda":"Prêmios: sequência de 7 dias e roleta","origem":"APP - POSTOS SOLIMOES/entrega/v101-telas.png, recorte da 4ª tela"},{"arquivo":"assets/projetos/clube-fidelidade-postos/04.webp","thumb":"assets/projetos/clube-fidelidade-postos/04-thumb.webp","legenda":"Prêmio do dia e raspadinha","origem":"APP - POSTOS SOLIMOES/entrega/v101-telas.png, recorte da 5ª tela"}],"link":null,"autorizacao":"dono_autorizou_2026-12-11","repo_privado":true,"ordem":15,"sem_print_publico":false},{"slug":"maxcam","nome":"MAXCAM","tipo":"app mobile","resumo":"Camera de cinema para Android com motor nativo Camera2 e controles manuais inspirados em cameras profissionais, otimizada para Galaxy S25 Ultra. Em finalizacao.","stack":["Flutter","Kotlin","Camera2","OpenGL ES"],"status":"em finalizacao","evidencia":"Releases v2.7.1 no GitHub (privado), validacao em aparelho real registrada no vault; prints reais capturados em emulador Android (11/12/2026)","ano":2026,"imagens":[{"arquivo":"assets/projetos/maxcam/01.webp","thumb":"assets/projetos/maxcam/01-thumb.webp","legenda":"Camera com controles manuais (lente, shutter, foco, ISO, balanço de branco)","origem":"APP - MAXCAM/IMAX build com.paulocodex.maxcam, captura adb screencap no emulador Android, 2026-12-11 (cena de câmera virtual do emulador)"},{"arquivo":"assets/projetos/maxcam/02.webp","thumb":"assets/projetos/maxcam/02-thumb.webp","legenda":"Audio Studio: entrada, tom, filtro e preamp","origem":"mesma captura adb, aba Audio"},{"arquivo":"assets/projetos/maxcam/03.webp","thumb":"assets/projetos/maxcam/03-thumb.webp","legenda":"Ajustes: licença PRO, idioma, cor do tema, marca d'água","origem":"mesma captura adb, aba Settings"}],"link":null,"autorizacao":"proprio","repo_privado":true,"ordem":16,"sem_print_publico":false},{"slug":"site-clube-esportivo","nome":"Site do Esporte Clube Solimoes","tipo":"site","resumo":"Site oficial do Esporte Clube Solimoes (futebol 7 de Porto Velho) com painel para a diretoria e robos que trazem fotos, noticias e jogos oficiais. Roda na faixa gratuita do Google Cloud.","stack":["Firebase","Google Cloud","Python","JavaScript"],"status":"terminado","evidencia":"Release v1.0.0 (07/12/2026) e site no ar em esporteclubesolimoes.com.br (README e captura de 11/12/2026)","ano":2026,"imagens":[{"arquivo":"assets/projetos/site-clube-esportivo/01.webp","thumb":"assets/projetos/site-clube-esportivo/01-thumb.webp","legenda":"Página inicial: último resultado e números do clube","origem":"captura Playwright/CDP de https://esporteclubesolimoes.com.br/ em 2026-12-11, 1440x900"},{"arquivo":"assets/projetos/site-clube-esportivo/02.webp","thumb":"assets/projetos/site-clube-esportivo/02-thumb.webp","legenda":"Jogos: resultados, vitórias e aproveitamento","origem":"captura de https://esporteclubesolimoes.com.br/jogos/ em 2026-12-11"},{"arquivo":"assets/projetos/site-clube-esportivo/03.webp","thumb":"assets/projetos/site-clube-esportivo/03-thumb.webp","legenda":"Notícias do clube e na imprensa","origem":"captura de https://esporteclubesolimoes.com.br/noticias/ em 2026-12-11"}],"link":"https://esporteclubesolimoes.com.br","autorizacao":"dono_autorizou_2026-12-11","repo_privado":true,"ordem":17,"sem_print_publico":false}];
;
/* >>> js/projetos-mount.js */
/* Galeria de projetos (IA e Software + Home). Lê window.PROJETOS (data-projetos/projetos.js, 17 projetos) e window.PROJETOS_PROPRIOS (Mentors OS e Hub). */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var TIPOS={'app mobile':'App mobile','app desktop':'App desktop','site':'Site','software/portal':'Software e portal','ferramenta':'Ferramenta'};
var raw=(window.PROJETOS_PROPRIOS||[]).concat(Array.isArray(window.PROJETOS)?window.PROJETOS:[]);
var list=raw.map(function(p,i){return {id:p.slug||('p'+i),nome:p.nome,tipo:TIPOS[p.tipo]||(p.tipo==='software e app'?'Software e app':p.tipo),tipos:p.tipo==='software e app'?['App desktop','App mobile']:[TIPOS[p.tipo]||p.tipo],versoes:p.versoes||[],desc:p.resumo||'',techs:p.stack||[],imgs:p.imagens||[],cover:(p.imagens&&p.imagens[0])?(p.imagens[0].thumb||p.imagens[0].arquivo):'',
 final:p.status==='em finalizacao',cliente:p.autorizacao==='cliente_pendente',destaque:!!p.destaque,url:(p.link&&!/paulocodex\.com\/p\//.test(p.link))?p.link:'',rot:p.rotulo_imagem||''}});
var dlg=$('#swModal'),back=null;
function tags(p){return '<span class="tag pub">'+(p.cliente?'Entregue para cliente':'Projeto próprio')+'</span>'+(p.final?'<span class="tag soon">Em finalização</span>':'')+'<span class="tag int">'+esc(p.tipo)+'</span>'}
function card(p){
  return '<button type="button" class="sw-card'+(p.destaque?' feat':'')+'" data-id="'+esc(p.id)+'" aria-label="Abrir: '+esc(p.nome)+'"><span class="sw-img">'+(p.cover?'<img src="'+esc(p.cover)+'" alt="" loading="lazy" decoding="async">':'<span class="sw-none mono">Sem imagem pública</span>')+'</span><span class="sw-tags">'+tags(p)+'</span><span class="sw-n">'+esc(p.nome)+'</span>'+(p.destaque&&p.rot?'<span class="sw-rot mono">'+esc(p.rot)+'</span>':'')+'</button>';
}
function mount(o){
  var box=$(o.grid),fbox=$(o.filters),count=$(o.count);if(!box)return;var filter='todos';
  function render(){
    var ts=[];list.forEach(function(p){p.tipos.forEach(function(t){if(ts.indexOf(t)<0)ts.push(t)})});
    if(fbox){fbox.innerHTML=['todos'].concat(ts).map(function(t){return '<button type="button" class="chip" data-f="'+esc(t)+'" aria-pressed="'+(t===filter)+'">'+(t==='todos'?'Todos':esc(t))+'</button>'}).join('');
      $$('.chip',fbox).forEach(function(b){b.addEventListener('click',function(){filter=b.dataset.f;render();var n=$('.chip[aria-pressed=true]',fbox);if(n)n.focus()})})}
    var v=list.filter(function(p){return filter==='todos'||p.tipos.indexOf(filter)>-1});
    var shown=o.limit?v.slice(0,o.limit):v;
    if(count)count.textContent=shown.length+' de '+list.length+' projetos';
    box.innerHTML=shown.map(card).join('');
    $$('.sw-card',box).forEach(function(b){b.addEventListener('click',function(){open(b.dataset.id,b)})});
  }
  render();
}
function open(id,btn){
  var p=list.filter(function(x){return x.id===id})[0];if(!p)return;back=btn;
  var vb=$('#swV');if(!vb){vb=document.createElement('ul');vb.id='swV';vb.className='sw-ver';$('#swD').insertAdjacentElement('afterend',vb)}vb.hidden=!p.versoes.length;vb.innerHTML=p.versoes.map(function(v){return '<li><b>'+esc(v.plataforma)+'</b>: '+esc(v.nome)+' <span class="tag '+(v.status==='terminado'?'pub':'soon')+'">'+(v.status==='terminado'?'Terminado':'Em finalização')+'</span>'+(v.link?' <a href="'+esc(v.link)+'" target="_blank" rel="noopener noreferrer">Abrir</a>':'')+'</li>'}).join('');$('#swT').textContent=p.nome;$('#swD').textContent=p.desc;$('#swS').innerHTML=tags(p);
  $('#swTech').innerHTML=p.techs.map(function(t){return '<li>'+esc(t)+'</li>'}).join('');
  var main=$('#swMain'),th=$('#swThumbs'),cap=$('#swCap');
  function setImg(i){var im=p.imgs[i];main.src=im.arquivo;main.alt=p.nome+(im.legenda?', '+im.legenda:', imagem '+(i+1));cap.textContent=(im.legenda||'')+(p.rot?' · '+p.rot:'');$$('button',th).forEach(function(b,j){b.setAttribute('aria-pressed',j===i)})}
  th.innerHTML=p.imgs.length>1?p.imgs.map(function(s,i){return '<button type="button" aria-label="Imagem '+(i+1)+'" aria-pressed="'+(i===0)+'"><img src="'+esc(s.thumb||s.arquivo)+'" alt=""></button>'}).join(''):'';
  $$('button',th).forEach(function(b,i){b.addEventListener('click',function(){setImg(i)})});
  main.hidden=!p.imgs.length;cap.hidden=!p.imgs.length;if(p.imgs.length)setImg(0);
  $('#swNoImg').hidden=!!p.imgs.length;
  var a=$('#swA');a.hidden=!p.url;if(p.url){a.href=p.url;a.textContent=/mentorsstudio|play\.google|github|http/.test(p.url)?'Abrir projeto':'Abrir'}
  if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
  $('#swX').focus();
}
function close(){if(dlg.close)dlg.close();else dlg.removeAttribute('open');if(back)back.focus()}
$('#swX').addEventListener('click',close);
dlg.addEventListener('click',function(e){if(e.target===dlg)close()});
dlg.addEventListener('cancel',function(e){e.preventDefault();close()});
window.PROJ_LIST=list;
mount({grid:'#swGrid',filters:'#swFilters',count:'#swCount'});
mount({grid:'#swGridHome',filters:'#swFiltersHome',count:'#swCountHome',limit:8});
})();

;
/* >>> js/rev5.js */
/* Revisão 5: menu Canais, faixa de logos, bloco "Canais que a gente gerencia", 5 páginas de canais.
   Dados: window.CLIENTES (data-clientes/clientes.js), window.CANAIS (data-clientes/servicos-canais.js). Só autorizacao_uso != nao_usar. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var FLAGS=window.MOCK_FLAGS||{seloAutorizacao:true};
var CL=(window.CLIENTES||[]).filter(function(c){return c.autorizacao_uso!=='nao_usar'});
var CA=(window.CANAIS||{}).abas||{};
var SELO='autorização do cliente pendente';

/* ---------- canais: textos (cada frase vem dos itens de servicos-canais.json; ver FONTES-DOS-DADOS.md) ---------- */
var CH={
 youtube:{slug:'canais/youtube',json:'youtube',tipo:'youtube',nome:'YouTube',logo:'youtube',
  frase:'Roteiro, gravação no nosso estúdio, edição, miniatura, SEO e publicação do seu canal.',
  lead:'Do roteiro à análise de desempenho: a gente cuida do canal inteiro, com gravação no nosso estúdio em Porto Velho.',
  passos:[['Roteiro e pauta','Ideia, estrutura e pauta de cada vídeo.'],['Gravação no estúdio','Três salas próprias em Porto Velho.'],['Edição de vídeo','Corte, ritmo, áudio e cor.'],['Miniatura','A thumbnail de cada vídeo.'],['Título, descrição e SEO','Texto de publicação pensado para ser encontrado.'],['Publicação','O vídeo vai ao ar com o texto pronto.'],['Cortes para Shorts e Reels','Trechos curtos do vídeo longo.'],['Análise de desempenho','Leitura do que funcionou, para o próximo vídeo.']],
  entreg:['Vídeo editado','Miniatura','Texto de publicação (título e descrição)','Cortes curtos']},
 instagram:{slug:'canais/instagram',json:'instagram',tipo:'instagram',nome:'Instagram',logo:'instagram',
  frase:'Reels, posts, carrosséis e cards, com cortes de vídeo e estratégia de conteúdo.',
  lead:'Conteúdo para o seu perfil: reels, posts, carrosséis e cards, com fotografia, captação e estratégia.',
  passos:[['Estratégia de conteúdo','O que publicar e por quê.'],['Captação e produção','Fotografia, vídeo, reels, posts, carrosséis e cards.'],['Aprovação no portal','O cliente aprova antes de publicar.'],['Entrega para publicação','Peças prontas, no formato de cada tipo de post.']],
  entreg:['Reels editados','Artes (post, carrossel e card)','Calendário e estratégia']},
 meta:{slug:'canais/meta-business',json:'meta_business',tipo:'meta_business',nome:'Meta Business',logo:'meta',
  frase:'Gestão de tráfego pago, estrutura da conta de anúncios, públicos, criativos e relatórios.',
  lead:'Gestão de tráfego pago: estrutura da conta de anúncios, públicos, criativos e relatórios de campanha.',
  passos:[['Estrutura da conta','Conta de anúncios e Gerenciador de Negócios organizados.'],['Públicos e criativos','Quem alcançar e com qual peça.'],['Campanhas no ar','Gestão de tráfego pago.'],['Relatório de campanha','Prestação de contas da campanha.']],
  entreg:['Campanhas configuradas','Relatório de campanha'],servico:true},
 google:{slug:'canais/google-meu-negocio',json:'google_meu_negocio',tipo:'google_meu_negocio',nome:'Google Meu Negócio',logo:'googlemaps',
  frase:'Criação e otimização da ficha, fotos, postagens e resposta a avaliações.',
  lead:'Sua empresa encontrada no Google e no Maps: ficha bem cuidada, fotos, postagens, avaliações respondidas e métricas acompanhadas.',
  passos:[['Criação e otimização da ficha','Dados, categorias e descrição completos.'],['Fotos e postagens','Imagens e novidades na ficha.'],['Resposta a avaliações','Cada avaliação respondida.'],['Acompanhamento de métricas','Relatório do que a ficha entrega.']],
  entreg:['Ficha criada e otimizada','Fotos e postagens','Respostas a avaliações','Relatório de métricas da ficha'],servico:true}
};
var ORDER=['youtube','instagram','meta','google'];
function dado(k){return CA[CH[k].json]||{}}
function nCli(k){/* conta só os clientes exibidos (CL já exclui nao_usar) e que não são canal próprio; o número do JSON inclui nao_usar e não é exibido */var n=(CL||[]).filter(function(c){return c.autorizacao_uso!=='marca_propria'&&(c.canais||[]).some(function(x){return x.tipo===CH[k].tipo})}).length;return CH[k].servico&&!n?null:n}
function cliCanal(k){return CL.filter(function(c){return (c.canais||[]).some(function(x){return x.tipo===CH[k].tipo})})}
function ic(k,v){return 'assets/logos/canais/'+CH[k].logo+'-'+(v||'branco')+'.svg'}
function pendente(c){return FLAGS.seloAutorizacao&&c.autorizacao_uso!=='marca_propria'}
function logoTile(c){
  return c.logo_arquivo?'<img src="'+esc(c.logo_arquivo)+'" alt="Logo de '+esc(c.nome)+'" loading="lazy" decoding="async">':'<b class="cli-t">'+esc(c.nome)+'</b>';
}
function miniLogos(k){
  var cs=cliCanal(k).filter(function(c){return c.autorizacao_uso!=='marca_propria'});if(!cs.length)return '';
  return '<ul class="mini-lg" aria-label="Clientes deste canal">'+cs.slice(0,4).map(function(c){return '<li>'+(c.logo_arquivo?'<img src="'+esc(c.logo_arquivo)+'" alt="Logo de '+esc(c.nome)+'" loading="lazy" decoding="async">':'<b>'+esc(c.nome)+'</b>')+'</li>'}).join('')+'</ul>';
}

/* ---------- Home: faixa de logos ---------- */
var lg=$('#logosClientes');
if(lg){
  lg.innerHTML=CL.map(function(c){return '<li class="cli"><span class="cli-box">'+logoTile(c)+'</span>'+(c.logo_arquivo?'<span class="cli-n mono">'+esc(c.nome)+'</span>':'')+(c.autorizacao_uso==='marca_propria'?'<span class="cli-s mono">canal próprio</span>':(pendente(c)?'<span class="cli-s cli-pend mono">'+SELO+'</span>':''))+'</li>'}).join('');
}

/* ---------- Home: Canais que a gente gerencia ---------- */
function canalCard(k,big){
  var n=nCli(k),d=dado(k);
  var num=n>0?'<p class="cc-n"><b>'+n+'</b><span class="mono">'+(n===1?'cliente atendido neste canal':'clientes atendidos neste canal')+'</span></p>':'<p class="cc-n"><span class="mono">Serviço oferecido pela equipe</span></p>';
  return '<article class="cc'+(big?' cc-big':'')+'"><div class="cc-top"><span class="cc-ic"><img src="'+ic(k,'branco')+'" alt="" width="44" height="44"></span><h3>'+esc(CH[k].nome)+'</h3></div><p class="cc-f">'+esc(CH[k].frase)+'</p>'+num+miniLogos(k)+'<a class="btn ghost sm" href="#/'+CH[k].slug+'" aria-label="Ver aba '+esc(CH[k].nome)+'">Ver aba '+esc(CH[k].nome)+'</a></article>';
}
var ch=$('#canaisHome');
if(ch)ch.innerHTML=ORDER.map(function(k,i){return canalCard(k,i===0)}).join('');

/* ---------- páginas de canais ---------- */
function limpa(t){return String(t||'').replace(/\s*\([^)]*\)/g,'').replace(/\s+$/,'')}
function oQueFaz(c,k){
  if(k==='meta')return 'Tem projeto de tráfego pago com a gente.';
  var x=(c.canais||[]).filter(function(z){return z.tipo===CH[k].tipo})[0];if(!x)return '';
  var t=x.o_que_a_gente_faz||'';
  var m=t.match(/^Projeto '([^']+)' no portal \((.*)\)$/);if(m)return 'Projeto de '+m[1]+': '+m[2]+'.';
  m=t.match(/^Projetos de conteúdo no portal \((.*)\)$/);if(m)return 'Projetos de conteúdo: '+m[1]+'.';
  m=t.match(/^Canal próprio do estúdio \((.*)\)$/);if(m)return 'Canal próprio do estúdio: '+m[1]+'.';
  return t;
}
function clienteCard(c,k){
  var f=c.fotos&&c.fotos[0];
  return '<article class="cl-card">'+(f?'<div class="cl-foto"><img src="'+esc(f.thumb||f.arquivo)+'" alt="Imagem de capa do cadastro de '+esc(c.nome)+'" loading="lazy" decoding="async"></div>':'')+'<div class="cl-body"><div class="cl-logo">'+logoTile(c)+'</div><h3>'+esc(c.nome)+'</h3><p class="mono mute">'+esc(c.segmento||'')+'</p><p class="cl-faz"><b class="mono">O que fazemos</b><br>'+esc(oQueFaz(c,k))+'</p>'+(c.autorizacao_uso==='marca_propria'?'<p class="cli-s mono">canal próprio do estúdio</p>':(pendente(c)?'<p class="cli-s cli-pend mono">'+SELO+'</p>':''))+'</div></article>';
}
function ytExemplos(){
  var v=(CA.youtube&&CA.youtube.videos_exemplo)||[];
  return '<section class="band" id="'+'ex-yt'+'"><div class="wrap"><p class="label mono"><b>EXEMPLOS</b> Vídeos públicos</p><h2 style="margin-bottom:32px">Quem assiste <span class="y">vê</span> isto.</h2><div class="eps">'+v.map(function(e){return '<a class="ep" href="'+esc(e.url)+'" target="_blank" rel="noopener noreferrer"><div class="media" style="aspect-ratio:16/9"><img src="'+esc(e.miniatura)+'" alt="Miniatura: '+esc(e.titulo)+'" loading="lazy" decoding="async"><span class="cap mono">YouTube</span></div><h3>'+esc(e.titulo)+'</h3><span class="mono mute">'+esc(e.canal)+'</span></a>'}).join('')+'</div><p class="note" style="margin-top:20px">Vídeos públicos do Mentors Podcast e do Mentors Studio. Ainda não há vídeos públicos de clientes confirmados.</p><p class="cta-row" style="margin-top:20px"><a class="btn ghost" href="https://www.youtube.com/@mentorspodcast" target="_blank" rel="noopener noreferrer">Mentors Podcast no YouTube</a></p></div></section>';
}
function igExemplos(){
  var g=window.IG_EX||[];if(!g.length)return '';
  return '<section class="band"><div class="wrap"><p class="label mono"><b>EXEMPLOS</b> Perfil público do estúdio</p><h2 style="margin-bottom:32px">O feed do <span class="y">estúdio</span>.</h2><div class="ig-ex">'+g.slice(0,5).map(function(x,i){return '<a href="'+esc(x.href)+'" target="_blank" rel="noopener noreferrer" aria-label="Post '+(i+1)+' do Instagram @mentorsstudio"><img src="'+esc(x.file)+'" alt="Post '+(i+1)+' do perfil @mentorsstudio no Instagram" loading="lazy" decoding="async"></a>'}).join('')+'</div><p class="cta-row" style="margin-top:24px"><a class="btn ghost" href="https://www.instagram.com/mentorsstudio" target="_blank" rel="noopener noreferrer">@mentorsstudio</a></p></div></section>';
}
function pagina(k){
  var c=CH[k],d=dado(k),cs=cliCanal(k),n=nCli(k),i=ORDER.indexOf(k)+1;
  var h='';
  h+='<section class="band ch-hero"><div class="wrap"><p class="label mono"><b>CANAL '+String(i).padStart(2,'0')+'</b> Gestão de canais</p><div class="two ch-two"><div><h1 style="font-size:clamp(37px,5.6vw,92px)">'+(k==='youtube'?'Seu canal no <span class="y">YouTube</span>.':k==='instagram'?'Seu perfil no <span class="y">Instagram</span>.':k==='meta'?'Tráfego pago com <span class="y">Meta</span>.':'Achado no <span class="y">Google</span>.')+'</h1><p class="mute" style="margin-top:22px;font-size:20px;max-width:54ch">'+esc(c.lead)+'</p><p class="cta-row" style="margin-top:28px"><a class="btn" href="#/contato">Pedir orçamento</a><a class="btn ghost" href="#/canais">Ver todos os canais</a></p></div><div class="ch-logo"><img src="'+ic(k,'cor')+'" alt="Logo do '+esc(c.nome==='Meta Business'?'Meta':c.nome==='Google Meu Negócio'?'Google Maps':c.nome)+'" width="220" height="220"><p class="mono">'+esc(c.nome)+(c.servico&&!cs.length?' · serviço oferecido':'')+'</p>'+(n>0?'<p class="ch-num"><b>'+n+'</b><span class="mono">'+(n===1?'cliente atendido neste canal':'clientes atendidos neste canal')+'</span></p>':'')+'</div></div></div></section>';
  h+='<section class="band paper"><div class="wrap two"><div><p class="label mono"><b>O QUE FAZEMOS</b> Neste canal</p><h2>O que a gente <span class="y">faz</span>.</h2></div><ul class="ch-list">'+(d.o_que_fazemos||[]).map(function(x){return '<li>'+esc(limpa(x))+'</li>'}).join('')+'</ul></div></section>';
  h+='<section class="band"><div class="wrap"><p class="label mono"><b>COMO FUNCIONA</b> '+c.passos.length+' etapas</p><h2 style="margin-bottom:32px">Do briefing ao <span class="y">resultado</span>.</h2><ol class="ch-steps">'+c.passos.map(function(p,j){return '<li><span class="mono">'+String(j+1).padStart(2,'0')+'</span><h3>'+esc(p[0])+'</h3><p class="mute">'+esc(p[1])+'</p></li>'}).join('')+'</ol></div></section>';
  h+='<section class="band paper"><div class="wrap two"><div><p class="label mono"><b>ENTREGÁVEIS</b> O que você recebe</p><h2>O que <span class="y">chega</span> até você.</h2></div><ul class="ch-list">'+c.entreg.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div></section>';
  if(k==='youtube')h+=ytExemplos();
  if(k==='instagram')h+=igExemplos();
  if(cs.length){
    h+='<section class="band'+(k==='youtube'||k==='instagram'?' paper':'')+'"><div class="wrap"><p class="label mono"><b>CLIENTES</b> Empresas que atendemos neste canal</p><h2 style="margin-bottom:12px">Quem já <span class="y">trabalha</span> com a gente.</h2><p class="mute" style="margin-bottom:32px;max-width:62ch">'+(k==='meta'?'Estas empresas têm projeto de tráfego pago com a gente. Não mostramos verba nem resultado de campanha.':'Clientes com projeto neste canal registrado no portal do estúdio.')+'</p><div class="cl-grid">'+cs.map(function(x){return clienteCard(x,k)}).join('')+'</div></div></section>';
  }else{
    h+='<section class="band paper"><div class="wrap"><p class="label mono"><b>SERVIÇO</b> Oferecido pela equipe</p><h2 style="margin-bottom:16px">Serviço <span class="y">oferecido</span>.</h2><p class="mute" style="max-width:62ch;font-size:19px">Este é um serviço que a equipe oferece. Ainda não exibimos fichas de clientes nesta página, e não publicamos resultado que não possa ser comprovado.</p></div></section>';
  }
  h+='<section class="band yellow"><div class="wrap two"><div><h2>Quer o seu <span class="hl hl-dark">'+esc(c.nome)+'</span> no ar?</h2></div><div><p style="font-size:19px">Conte o que você precisa. Atendimento de segunda a sexta, das 9h às 18h.</p><p class="cta-row" style="margin-top:24px"><a class="btn" href="#/contato">Pedir orçamento</a><a class="btn ghost" href="#/canais">Ver todos os canais</a></p></div></div></section>';
  return h;
}
ORDER.forEach(function(k){var p=$('.page[data-page="'+CH[k].slug+'"]');if(p)p.innerHTML=pagina(k)});
var ov=$('#canaisVisao');
if(ov)ov.innerHTML=ORDER.map(function(k,i){return canalCard(k,i===0)}).join('');

/* ---------- menu: dropdown Canais ---------- */
var dd=$('.dd'),btn=$('.dd-btn'),menu=$('.dd-menu');
if(dd&&btn&&menu){
  var tm=null,links=$$('a',menu);
  var desk=function(){return window.innerWidth>1100};
  var setOpen=function(o){dd.classList.toggle('open',o);btn.setAttribute('aria-expanded',o?'true':'false')};
  var tOpen=0;
  btn.addEventListener('click',function(){var o=dd.classList.contains('open');if(o&&Date.now()-tOpen<700)return;setOpen(!o)});
  btn.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();setOpen(true);links[0].focus()}});
  dd.addEventListener('mouseenter',function(){if(!desk())return;clearTimeout(tm);if(!dd.classList.contains('open'))tOpen=Date.now();setOpen(true)});
  dd.addEventListener('mouseleave',function(){if(!desk())return;tm=setTimeout(function(){setOpen(false)},160)});
  dd.addEventListener('focusout',function(e){if(!e.relatedTarget||!dd.contains(e.relatedTarget))setOpen(false)});
  dd.addEventListener('keydown',function(e){
    var i=links.indexOf(document.activeElement);
    if(e.key==='Escape'&&dd.classList.contains('open')){e.stopPropagation();setOpen(false);btn.focus()}
    else if(i>-1&&e.key==='ArrowDown'){e.preventDefault();links[(i+1)%links.length].focus()}
    else if(i>-1&&e.key==='ArrowUp'){e.preventDefault();(i?links[i-1]:btn).focus()}
  });
  links.forEach(function(a){a.addEventListener('click',function(){setOpen(false)})});
  document.addEventListener('click',function(e){if(!dd.contains(e.target))setOpen(false)});
  var mark=function(){var h=location.hash.replace(/^#\/?/,'').split('?')[0];btn.classList.toggle('cur',h.indexOf('canais')===0)};
  window.addEventListener('hashchange',mark);mark();
}
})();

;
/* >>> js/rev7.js */
/* Rev7: contador 0 a 7 do selo do rodape ("7 anos de história", fala do dono em 11/12/2026). */
(function(){
var el=document.getElementById('fhN');if(!el)return;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce||!('IntersectionObserver' in window))return;
var done=false;el.textContent='0';
new IntersectionObserver(function(es,ob){if(!es[0].isIntersecting||done)return;done=true;ob.disconnect();var t0=performance.now();
 (function f(t){var p=Math.min(1,(t-t0)/1400);el.textContent=String(Math.round(7*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f)})(t0)}).observe(el);
})();

;
/* >>> js/rev4.js */
/* Revisão 4: divisores, texturas, contadores, transição de página, indicador do menu, âncoras. Tudo pausa fora da tela e respeita reduced-motion. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var root=document.documentElement;

/* ---------- divisores entre seções, textura, número grande, forma ---------- */
var WORDS=['FILME','FOTO','PODCAST','IA','ESTÚDIO','SOM','PORTAL','EDIÇÃO','COR','ROTEIRO','VOZ','CÂMERA','LUZ','AÇÃO'];
function words(i){var a=[];for(var k=0;k<8;k++)a.push(WORDS[(i*3+k)%WORDS.length]);return a}
function marquee(i){var w=words(i).join('  /  ')+'  /  ';return '<div class="dv dv-mq'+(i%2?' rev':'')+'" aria-hidden="true"><div class="dv-t"><span>'+w+'</span><span>'+w+'</span></div></div>'}
function film(i){var f='';for(var k=0;k<16;k++)f+='<span class="mono">FR '+String(i*40+k*3+1).padStart(3,'0')+'</span>';return '<div class="dv dv-film" aria-hidden="true"><div class="dv-t">'+f+f+'</div></div>'}
function wave(){return '<div class="dv dv-wave" aria-hidden="true"><div class="dv-t"></div></div>'}
function slate(i){var s='CENA '+String(i+1).padStart(2,'0')+'  /  TAKE '+String((i*2)%5+1).padStart(2,'0')+'  /  00:0'+(i%6)+':1'+(i%9)+':08  /  ';return '<div class="dv dv-slate" aria-hidden="true"><div class="dv-st"></div><p class="mono">'+s+s+s+'</p></div>'}
var MAKERS=[marquee,film,wave,slate];
var DECO=['mira','circle','tc','mira'];
var MIRA='<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="4"/><path d="M50 4v30M50 66v30M4 50h30M66 50h30"/></svg>';
$$('.page').forEach(function(pg){
  var secs=$$('section.band',pg),dv=0;
  secs.forEach(function(s,i){
    var lb=$('.label b',s),num=lb&&/^\d+$/.test(lb.textContent.trim())?lb.textContent.trim():'';
    var nums=s.classList.contains('nums');
    var yel=s.classList.contains('yellow'),pod=s.hasAttribute('data-podbg');
    var fx='<i class="tex'+(yel?' on-y':s.classList.contains('paper')?' on-p':'')+'" aria-hidden="true"></i>'+(num?'<i class="bignum" aria-hidden="true">'+num+'</i>':'');
    var d=DECO[i%DECO.length];
    if(nums){}
    else if(d==='mira')fx+='<i class="deco d-mira" aria-hidden="true">'+MIRA+'</i>';
    else if(d==='circle')fx+='<i class="deco d-circle" aria-hidden="true"></i>';
    else fx+='<i class="deco d-tc mono" aria-hidden="true">REC 00:0'+(i%6)+':2'+(i%9)+':12</i>';
    if(pod)fx=fx.replace(/<i class="tex[^>]*><\/i>/,'');
    s.insertAdjacentHTML('afterbegin',fx);
    if(i>0){var near=yel||secs[i-1].classList.contains('yellow'),k=near?(dv%2?3:1):dv%4;var h=MAKERS[k](dv+i);dv++;s.insertAdjacentHTML('beforebegin',h)}
  });
});
/* pausa tudo que anima quando está fora da tela */
if('IntersectionObserver' in window){
  var po=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})},{rootMargin:'80px'});
  $$('.dv,.deco,.nums').forEach(function(n){po.observe(n)});
}

/* ---------- reveal de linhas/rótulos e contadores ---------- */
function fmt(n){return String(Math.round(n))}
function count(b){
  var to=+b.dataset.count;
  if(reduce||!window.gsap){b.textContent=fmt(to);return}
  var o={v:0};b.textContent='0';
  window.gsap.to(o,{v:to,duration:1.3,ease:'expo.out',onUpdate:function(){b.textContent=fmt(o.v)},onComplete:function(){b.textContent=fmt(to)}});
}
if('IntersectionObserver' in window){
  var seen=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
    var t=e.target;t.classList.add('in4');
    if(t.hasAttribute('data-count')){count(t)}
    seen.unobserve(t)})},{rootMargin:'0px 0px -10% 0px',threshold:.1});
  $$('.label,h2,[data-count],.stats4>div,.pm-feat li').forEach(function(n){seen.observe(n)});
}else{$$('.label,h2,.stats4>div').forEach(function(n){n.classList.add('in4')})}

/* ---------- indicador do menu ---------- */
var nav=$('#nav'),ind=document.createElement('i');ind.className='nav-ind';ind.setAttribute('aria-hidden','true');nav.appendChild(ind);
function moveInd(){
  var a=$('.nav a[aria-current=page]:not(.btn)');
  if(a&&a.closest('.dd-menu'))a=$('.dd-btn');
  if(!a||window.innerWidth<=1100){ind.style.opacity='0';return}
  var nr=nav.getBoundingClientRect(),r=a.getBoundingClientRect();
  ind.style.opacity='1';ind.style.width=(r.width-28)+'px';ind.style.transform='translateX('+(r.left-nr.left+14)+'px)';
}
moveInd();setTimeout(function(){ind.classList.add('ready');moveInd()},60);
window.addEventListener('resize',moveInd);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(moveInd);

/* ---------- transição de página ---------- */
var cv=document.createElement('div');cv.className='curtain';cv.setAttribute('aria-hidden','true');
cv.innerHTML='<img src="assets/logos/mentors/mentors-studio-creme-320.webp" alt="" width="320" height="181">';
document.body.appendChild(cv);
var busy=false,pending=false,t0=0,hashNow=location.hash;
window.__pt={count:0,last:0,focus:''};
function curPage(){var p=$('.page.on');return p?p.dataset.page:'home'}
function target(href){var h=href.replace(/^#\/?/,'').split('?')[0]||'home';return $('.page[data-page="'+h+'"]')?h:'home'}
function split(h){
  if(!h||h.closest('.hero'))return;
  var orig=h.innerHTML,n=0;h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());
  (function walk(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(c){
      if(c.nodeType===3){
        var fr=document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function(w){
          if(!w)return;
          if(/^\s+$/.test(w)){fr.appendChild(document.createTextNode(' '));return}
          var ws=document.createElement('span');ws.className='pt-w';ws.setAttribute('aria-hidden','true');
          w.split('').forEach(function(ch){var s=document.createElement('span');s.className='pt-c';s.style.animationDelay=(Math.min(n++,26)*14)+'ms';s.textContent=ch;ws.appendChild(s)});
          fr.appendChild(ws);
        });
        node.replaceChild(fr,c);
      }else if(c.nodeType===1)walk(c);
    });
  })(h);
  setTimeout(function(){h.innerHTML=orig;h.removeAttribute('aria-label')},950);
}
function afterRoute(anim){
  var pg=$('.page.on'),h1=pg&&$('h1',pg);
  moveInd();
  if(h1){h1.setAttribute('tabindex','-1');h1.focus({preventScroll:true});window.__pt.focus=document.activeElement===h1?'H1':document.activeElement.tagName}
  if(anim&&!reduce){pg.classList.add('pt-enter');split(h1);setTimeout(function(){pg.classList.remove('pt-enter')},700)}
}
window.addEventListener('hashchange',function(){
  if(pending){pending=false;
    cv.className='curtain cv-out';
    afterRoute(true);
    setTimeout(function(){cv.className='curtain';root.classList.remove('no-smooth');busy=false;window.__pt.last=Math.round(performance.now()-t0);window.__pt.count++},330);
  }else{afterRoute(!reduce&&!busy)}
});
function go(href){
  busy=true;pending=true;t0=performance.now();
  root.classList.add('no-smooth');
  cv.className='curtain cv-in';
  setTimeout(function(){location.hash=href},280);
}
document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('a[href^="#/"]');
  if(!a||a.hasAttribute('data-anc'))return;
  var href=a.getAttribute('href'),tp=target(href);
  if(reduce)return;
  e.preventDefault();
  if(busy)return;
  if(tp===curPage()){
    if(location.hash!==href)location.hash=href;
    window.scrollTo({top:0,behavior:'smooth'});return;
  }
  go(href);
});

/* ---------- âncoras da Home: varredura amarela no destino ---------- */
$$('[data-anc]').forEach(function(a){a.addEventListener('click',function(){
  var t=document.getElementById(a.dataset.anc);if(!t)return;
  var sec=t.closest('section')||t;
  $$('.anc a').forEach(function(x){x.classList.toggle('on',x===a)});
  if(reduce)return;
  setTimeout(function(){var s=document.createElement('i');s.className='sweep';s.setAttribute('aria-hidden','true');sec.appendChild(s);setTimeout(function(){s.remove()},1100)},380);
})});
})();

;
/* >>> js/rev8.js */
/* Rev8: "Quem confia na gente" (Home: marquee de 2 fileiras + contador; #/clientes: lista completa com filtro, busca e "carregar mais").
   Dados lidos EM TEMPO DE EXECUÇÃO de window.CLIENTES_CONFIANCA (data-clientes/clientes-confianca.js), completados por slug com window.CLIENTES
   (instagram, fotos). Nada é copiado para o código. Só entra quem tem visivel !== false. Quem está "retido_confirmar_dono" mostra só nome e tile neutro. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var FLAGS=window.MOCK_FLAGS||{};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var FULL={};(window.CLIENTES||[]).forEach(function(c){FULL[c.slug]=c});
var CATS=[['todos','Todos'],['empresa','Empresas e marcas'],['profissional','Profissionais'],['projeto','Projetos e podcasts'],['instituicao','Instituições'],['comunicacao politica','Comunicação política']];
var CATNOME={empresa:'Empresa ou marca',profissional:'Profissional',projeto:'Projeto ou podcast',instituicao:'Instituição','comunicacao politica':'Comunicação política'};
var IGSVG='<svg class="qc-igi" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/></svg>';

function retido(c){return [c.status_publicacao,c.autorizacao_uso,c.privacidade,c.retido_confirmar_dono===true?'retido_confirmar_dono':''].indexOf('retido_confirmar_dono')>-1}
function norm(c){
  var f=FULL[c.slug]||{},o={slug:c.slug,nome:c.nome,semIg:/sem instagram/i.test(c.nota_instagram||''),sigla:c.sigla||f.sigla||null,nfotos:((f.fotos||[]).filter(function(x){return x&&(x.arquivo||x.thumb)}).length),cat:c.categoria||f.categoria||'empresa',segmento:c.segmento||f.segmento||null,retido:retido(c)||retido(f)};
  var ig=c.instagram||f.instagram||{status:c.instagram_status||'aguardando_dono'};
  o.ig={status:ig.status||c.instagram_status||'aguardando_dono',handle:ig.handle||null,url:ig.url||null,outros:(ig.outros||[]).filter(function(x){return x&&x.handle&&igOk(x.url)})};
  if(o.retido){o.ig={status:'aguardando_dono'};o.img=null;return o}
  var ip=c.imagem_principal,src=null,tipo=null;
  if(ip&&typeof ip==='object'){tipo=ip.tipo||null;src=(tipo==='foto'?(ip.retrato_4x5||ip.thumb||ip.arquivo):(ip.thumb||ip.arquivo))||ip.src||ip.url||null}else if(ip){src=ip}
  if(src&&!tipo)tipo=c.imagem_tipo||c.imagem_principal_tipo||null;
  if(!src&&!('imagem_principal' in c)){
    if(c.logo&&c.logo_status!=='ausente'){src=c.logo;tipo='logo'}
    else if(c.avatar){src=c.avatar;tipo='avatar'}
    else if(f.fotos&&f.fotos[0]){src=f.fotos[0].thumb||f.fotos[0].arquivo;tipo='foto'}
  }
  if(src&&!tipo)tipo=/logo/i.test(src)?'logo':(/avatar/i.test(src)?'avatar':'foto');
  if(src&&tipo==='foto'&&f.fotos){for(var i=0;i<f.fotos.length;i++){if(f.fotos[i].arquivo===src&&f.fotos[i].thumb){src=f.fotos[i].thumb;break}}}
  o.img=src?{src:src,tipo:(tipo==='perfil'||tipo==='avatar_instagram')?'avatar':tipo}:null;
  return o;
}
var RAW=(window.CLIENTES_CONFIANCA||[]).filter(function(c){return c.visivel!==false});
RAW.sort(function(a,b){return (a.ordem||0)-(b.ordem||0)});
var ITEMS=RAW.map(norm);
window.__clientesExibidos=ITEMS;

function iniciais(n){var p=String(n).replace(/[^A-Za-zÀ-ÿ ]/g,'').split(/\s+/).filter(Boolean);return ((p[0]||'?')[0]+(p.length>1?p[p.length-1][0]:'')).toUpperCase()}
function igOk(u){return typeof u==='string'&&/^https:\/\/(www\.)?instagram\.com\//i.test(u)}
function igHtml(o,dup){
  var s=o.ig.status,h=(o.ig.handle||'').replace(/^@/,'');
  if(s==='confirmado'&&h&&igOk(o.ig.url)){
    if(dup)return '<span class="qc-ig">'+IGSVG+'<span>@'+esc(h)+'</span></span>';
    return '<a class="qc-ig qc-ig-a" href="'+esc(o.ig.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Instagram de '+esc(o.nome)+': @'+esc(h)+' (abre em nova aba)">'+IGSVG+'<span>@'+esc(h)+'</span></a>';
  }
  if(s==='provavel'&&h){
    return '<span class="qc-ig qc-ig-p">'+IGSVG+'<span>@'+esc(h)+'</span>'+(FLAGS.igAConfirmar===false?'':'<em class="qc-conf mono">a confirmar</em>')+'</span>';
  }
  if(o.semIg)return '<span class="qc-ig qc-ig-0 qc-ig-none">Sem Instagram por enquanto</span>';
  return '<span class="qc-ig qc-ig-0">Instagram em breve</span>';
}
function maisHtml(o,dup){
  if(!o.ig.outros||!o.ig.outros.length||o.ig.status!=='confirmado')return '';
  return '<ul class="qc-mais" '+(dup?'':'aria-label="Outros perfis de '+esc(o.nome)+'"')+'>'+o.ig.outros.map(function(x){var h=x.handle.replace(/^@/,'');return '<li>'+(dup?'<span class="qc-chipig">'+IGSVG+'<span>@'+esc(h)+'</span></span>':'<a class="qc-chipig" href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Instagram de '+esc(o.nome)+': @'+esc(h)+' (abre em nova aba)">'+IGSVG+'<span>@'+esc(h)+'</span></a>')+'</li>'}).join('')+'</ul>';
}
function card(o,opt){
  opt=opt||{};var dup=!!opt.dup;
  var im;
  if(o.img){
    im='<img class="qc-'+esc(o.img.tipo)+'" src="'+esc(o.img.src)+'" alt="'+(dup?'':esc(o.sigla||o.nome))+'" width="600" height="750" '+(opt.eager?'':'loading="lazy" ')+'decoding="async">';
  }else{
    im='<span class="qc-ini" aria-hidden="true">'+esc(iniciais(o.nome))+'</span>';
  }
  var seg=o.segmento?'<span class="qc-seg">'+esc(o.segmento)+'</span>':'';
  var tit=o.sigla||o.nome,full=(o.sigla&&o.nome!==o.sigla)?'<p class="qc-full">'+esc(o.nome)+'</p>':'';
  var trab=(opt.trab&&!dup&&o.nfotos>0&&!o.retido)?'<button type="button" class="qc-trab" data-trab="'+esc(o.slug)+'" data-nome="'+esc(tit)+'">Ver trabalhos ('+o.nfotos+')</button>':'';
  return '<li class="qc-card'+(o.img?'':' qc-sem')+'" data-cat="'+esc(o.cat)+'"'+(dup?' aria-hidden="true"':'')+'><div class="qc-fig qc-t-'+(o.img?esc(o.img.tipo):'sem')+'">'+im+'</div><div class="qc-tx"><h3 class="qc-nome">'+esc(tit)+'</h3>'+full+'<p class="qc-cat mono">'+esc(CATNOME[o.cat]||'Cliente')+'</p>'+seg+igHtml(o,dup)+maisHtml(o,dup)+trab+'</div></li>';
}

/* ---------- Home: marquee de duas fileiras ---------- */
function mount(){
  var n=ITEMS.length;
  $$('[data-cli-n]').forEach(function(e){e.textContent=String(n)});
  var host=$('#cliMq');if(!host)return;
  if(!n){host.innerHTML='<p class="mute">Lista de clientes indisponível.</p>';return}
  if(reduce){
    host.classList.add('qm-static');
    host.innerHTML='<ul class="qc-grid" aria-label="Clientes em destaque">'+ITEMS.slice(0,12).map(function(o,i){return card(o,{})}).join('')+'</ul>';
    return;
  }
  var a=[],b=[];ITEMS.forEach(function(o,i){(i%2?b:a).push(o)});
  if(!b.length)b=a.slice().reverse();
  function row(list,rev,id){
    var dur=Math.max(40,list.length*5.5);
    var one=list.map(function(o){return card(o,{})}).join('');
    var two=list.map(function(o){return card(o,{dup:true})}).join('');
    return '<div class="qm-row'+(rev?' qm-rev':'')+'"><ul class="qm-track" style="--qm-dur:'+dur+'s" '+(id?'aria-label="'+id+'"':'')+'>'+one+two+'</ul></div>';
  }
  host.innerHTML=row(a,false,'Clientes, primeira fileira')+row(b,true,'Clientes, segunda fileira');
  var btn=$('#cliPause');
  function setP(p){host.classList.toggle('qm-paused',p);if(btn){btn.setAttribute('aria-pressed',p?'true':'false');btn.textContent=p?'Continuar movimento':'Pausar movimento'}}
  if(btn)btn.addEventListener('click',function(){setP(!host.classList.contains('qm-paused'));host.dataset.userPaused=host.classList.contains('qm-paused')?'1':''});
  host.addEventListener('focusin',function(){host.classList.add('qm-hold')});
  host.addEventListener('focusout',function(){host.classList.remove('qm-hold')});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){host.classList.toggle('qm-off',!es[0].isIntersecting)}).observe(host);
}

/* ---------- Página #/clientes ---------- */
function pagina(){
  var pg=$('.page[data-page="clientes"]');if(!pg)return;
  var list=$('#clGrid',pg),inp=$('#clBusca',pg),more=$('#clMais',pg),stat=$('#clStatus',pg),chips=$('#clChips',pg),vazio=$('#clVazio',pg);
  var cat='todos',q='',shown=0,STEP=(window.innerWidth<=860?10:24),cur=[];
  function sem(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  function counts(){return CATS.map(function(c){return c[0]==='todos'?ITEMS.length:ITEMS.filter(function(o){return o.cat===c[0]}).length})}
  var cn=counts();
  chips.innerHTML=CATS.map(function(c,i){return cn[i]||c[0]==='todos'?'<button type="button" class="qc-chip" data-cat="'+c[0]+'" aria-pressed="'+(c[0]==='todos'?'true':'false')+'">'+esc(c[1])+' <span class="mono">'+cn[i]+'</span></button>':''}).join('');
  function filtra(){cur=ITEMS.filter(function(o){return (cat==='todos'||o.cat===cat)&&(!q||sem(o.nome+' '+(o.sigla||'')+' '+(o.segmento||'')+' '+(o.ig.handle||'')).indexOf(q)>-1)})}
  function draw(reset){
    if(reset){shown=0;list.innerHTML=''}
    var next=cur.slice(shown,shown+STEP);
    list.insertAdjacentHTML('beforeend',next.map(function(o,i){return card(o,{eager:shown+i<6,trab:true})}).join(''));
    shown+=next.length;
    var left=cur.length-shown;
    more.hidden=left<=0;
    more.textContent='Carregar mais ('+Math.min(STEP,left)+' de '+left+' restantes)';
    vazio.hidden=cur.length>0;
    stat.textContent='Mostrando '+shown+' de '+cur.length+(cur.length===1?' cliente':' clientes')+(cat!=='todos'||q?' (filtro ativo)':'');
  }
  function apply(){filtra();draw(true)}
  chips.addEventListener('click',function(e){var b=e.target.closest('.qc-chip');if(!b)return;cat=b.dataset.cat;$$('.qc-chip',chips).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});apply()});
  var t=0;inp.addEventListener('input',function(){clearTimeout(t);t=setTimeout(function(){q=sem(inp.value.trim());apply()},120)});
  $('#clLimpa',pg).addEventListener('click',function(){inp.value='';q='';cat='todos';$$('.qc-chip',chips).forEach(function(x){x.setAttribute('aria-pressed',x.dataset.cat==='todos'?'true':'false')});apply();inp.focus()});
  more.addEventListener('click',function(){var first=shown;draw(false);var el=list.children[first];var l=el&&$('a,h3',el);if(l){if(!l.hasAttribute('href')){l.setAttribute('tabindex','-1')}l.focus({preventScroll:false})}});
  $$('[data-cli-n]',pg).forEach(function(e){e.textContent=String(ITEMS.length)});
  apply();
}
mount();pagina();
/* evita deslocamento do rodapé antes de o roteador mostrar a página (CLS) */
(function(){var go=function(){document.documentElement.classList.add('ready')};if(document.fonts&&document.fonts.ready){var t=setTimeout(go,1500);document.fonts.ready.then(function(){clearTimeout(t);go()})}else go()})();
})();

;
/* >>> js/selects.js */
/* Rev8: dropdown e calendário próprios (substituem <select> e <input type=date> nativos). O elemento nativo continua no DOM, oculto, com o valor sincronizado (o formulário e o app.js seguem lendo ele). */
(function(){
'use strict';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var uid=0,openC=null;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function hide(n){n.classList.add('cs-native');n.setAttribute('aria-hidden','true');n.tabIndex=-1}
function closeAll(except){if(openC&&openC!==except)openC.close(true)}
document.addEventListener('click',function(e){if(openC&&!openC.root.contains(e.target)&&!openC.panel.contains(e.target))openC.close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&openC){var b=openC.btn;openC.close();b.focus();e.stopPropagation()}},true);
function build(native,kind){
  var id='cs'+(++uid),root=el('div','cs'),lab=document.querySelector('label[for="'+native.id+'"]');
  var btn=el('button','cs-btn','<span class="cs-val"></span><i class="cs-arrow" aria-hidden="true"></i>');
  btn.type='button';btn.id=id+'b';btn.setAttribute('role','combobox');btn.setAttribute('aria-haspopup',kind==='date'?'dialog':'listbox');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls',id+'p');
  if(lab){lab.removeAttribute('for');lab.id=lab.id||id+'l';btn.setAttribute('aria-labelledby',lab.id+' '+id+'b');lab.addEventListener('click',function(){btn.focus()})}
  var panel=el('div','cs-panel');panel.id=id+'p';panel.hidden=true;
  var scrim=el('div','cs-scrim');scrim.hidden=true;
  native.parentNode.insertBefore(root,native);root.appendChild(native);root.appendChild(btn);root.appendChild(scrim);root.appendChild(panel);hide(native);
  var api={root:root,btn:btn,panel:panel,close:null,open:null};
  function place(){if(innerWidth<=700||innerHeight<=500){panel.style.cssText='';return}var r=btn.getBoundingClientRect();panel.style.cssText='position:absolute;left:'+(r.left+scrollX)+'px;top:'+(r.bottom+scrollY+6)+'px;width:'+r.width+'px;right:auto'}
  function setOpen(o,quiet){
    if(o===!panel.hidden)return;
    if(o){closeAll(api);document.body.appendChild(panel);place();panel.hidden=false;scrim.hidden=false;void panel.offsetWidth;root.classList.add('open');panel.classList.add('open');openC=api}
    else{root.classList.remove('open');panel.classList.remove('open');scrim.hidden=true;var done=function(){if(!root.classList.contains('open')){panel.hidden=true;root.appendChild(panel)}};if(reduce)done();else setTimeout(done,200);if(openC===api)openC=null}
    btn.setAttribute('aria-expanded',o?'true':'false');
  }
  api.close=function(q){setOpen(false,q)};api.open=function(){setOpen(true)};
  scrim.addEventListener('click',function(){setOpen(false);btn.focus()});
  btn.addEventListener('click',function(){setOpen(panel.hidden);if(!panel.hidden&&api.onOpen)api.onOpen()});
  document.addEventListener('focusin',function(e){if(!panel.hidden&&!root.contains(e.target)&&!panel.contains(e.target))setOpen(false)});window.addEventListener('resize',function(){if(!panel.hidden)place()});
  return api;
}
/* ---------- select ---------- */
function mkSelect(sel){
  var a=build(sel,'list'),opts=[].slice.call(sel.options),ul=el('ul','cs-list');ul.setAttribute('role','listbox');ul.tabIndex=-1;
  var lab=document.querySelector('#'+a.btn.getAttribute('aria-labelledby').split(' ')[0]);if(lab)ul.setAttribute('aria-labelledby',lab.id);
  ul.id=a.panel.id+'l';a.panel.appendChild(ul);
  ul.innerHTML=opts.map(function(o,i){return '<li role="option" class="cs-opt" id="'+ul.id+'o'+i+'" data-i="'+i+'" aria-selected="false"><span class="cs-ck" aria-hidden="true"></span><span>'+esc(o.textContent)+'</span></li>'}).join('');
  var items=[].slice.call(ul.children),act=0,buf='',bt=0;
  function paint(){var i=sel.selectedIndex<0?0:sel.selectedIndex;a.btn.querySelector('.cs-val').textContent=opts[i].textContent;items.forEach(function(li,j){li.setAttribute('aria-selected',j===i?'true':'false')})}
  function hl(i){act=Math.max(0,Math.min(items.length-1,i));items.forEach(function(li,j){li.classList.toggle('act',j===act)});a.btn.setAttribute('aria-activedescendant',items[act].id);items[act].scrollIntoView({block:'nearest'})}
  function pick(i){sel.selectedIndex=i;sel.dispatchEvent(new Event('change',{bubbles:true}));paint();a.close();a.btn.focus()}
  a.onOpen=function(){hl(sel.selectedIndex<0?0:sel.selectedIndex)};
  a.btn.addEventListener('keydown',function(e){
    var k=e.key,o=!a.panel.hidden;
    if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();if(!o){a.open();a.onOpen()}else hl(act+(k==='ArrowDown'?1:-1))}
    else if(k==='Home'&&o){e.preventDefault();hl(0)}else if(k==='End'&&o){e.preventDefault();hl(items.length-1)}
    else if(k==='Enter'||(k===' '&&!buf)){if(o){e.preventDefault();pick(act)}else{e.preventDefault();a.open();a.onOpen()}}
    else if(k==='Tab'&&o)a.close();
    else if((k.length===1)&&!e.ctrlKey&&!e.metaKey){if(k===' ')e.preventDefault();var n=Date.now();buf=(n-bt>700?'':buf)+k.toLowerCase();bt=n;for(var j=0;j<opts.length;j++){if(opts[j].textContent.toLowerCase().indexOf(buf)===0){if(!o){a.open()}hl(j);break}}}
  });
  a.btn.addEventListener('keyup',function(e){if(e.key===' '&&buf.length>1&&Date.now()-bt<900)e.preventDefault()});
  items.forEach(function(li){li.addEventListener('click',function(){pick(+li.dataset.i)});li.addEventListener('mousemove',function(){if(!li.classList.contains('act'))hl(+li.dataset.i)})});
  sel.addEventListener('change',paint);paint();
}
/* ---------- calendário ---------- */
var MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],DS=['D','S','T','Q','Q','S','S'];
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function fmt(v){if(!v)return 'Escolha o dia';var p=v.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function mkDate(inp){
  var a=build(inp,'date');a.panel.setAttribute('role','dialog');a.panel.setAttribute('aria-label','Escolher o dia');
  var today=new Date();today.setHours(0,0,0,0);var cur=inp.value?new Date(inp.value+'T00:00:00'):new Date(today),vm=new Date(cur.getFullYear(),cur.getMonth(),1),focusD=null;
  var head=el('div','cs-cal-h'),prev=el('button','cs-nav','<span aria-hidden="true">&lsaquo;</span>'),next=el('button','cs-nav','<span aria-hidden="true">&rsaquo;</span>'),tt=el('p','cs-cal-t');tt.setAttribute('aria-live','polite');
  prev.type=next.type='button';prev.setAttribute('aria-label','Mês anterior');next.setAttribute('aria-label','Próximo mês');head.appendChild(prev);head.appendChild(tt);head.appendChild(next);
  var grid=el('div','cs-grid');grid.setAttribute('role','grid');a.panel.appendChild(head);a.panel.appendChild(grid);
  function paint(){a.btn.querySelector('.cs-val').textContent=fmt(inp.value)}
  function draw(){
    tt.textContent=MES[vm.getMonth()]+' de '+vm.getFullYear();
    var h='<div class="cs-row cs-dow" role="row">'+DS.map(function(d,i){return '<span role="columnheader" aria-label="'+['domingo','segunda','terça','quarta','quinta','sexta','sábado'][i]+'">'+d+'</span>'}).join('')+'</div>',first=vm.getDay(),n=new Date(vm.getFullYear(),vm.getMonth()+1,0).getDate(),cells='';
    for(var i=0;i<first;i++)cells+='<span class="cs-e"></span>';
    for(var d=1;d<=n;d++){var dt=new Date(vm.getFullYear(),vm.getMonth(),d),past=dt<today,sel=iso(dt)===inp.value,now=+dt===+today;
      cells+='<button type="button" class="cs-d'+(sel?' sel':'')+(now?' now':'')+'" data-d="'+iso(dt)+'" '+(past?'disabled ':'')+'tabindex="-1" aria-label="'+d+' de '+MES[dt.getMonth()]+(now?', hoje':'')+'" aria-pressed="'+sel+'">'+d+'</button>'}
    grid.innerHTML=h+'<div class="cs-days">'+cells+'</div>';
    prev.disabled=new Date(vm.getFullYear(),vm.getMonth(),0)<today;
  }
  function focusDay(d){var b=grid.querySelector('[data-d="'+iso(d)+'"]');if(b&&!b.disabled){grid.querySelectorAll('.cs-d').forEach(function(x){x.tabIndex=-1});b.tabIndex=0;b.focus();focusD=d}}
  a.onOpen=function(){var c=inp.value?new Date(inp.value+'T00:00:00'):new Date(today);vm=new Date(c.getFullYear(),c.getMonth(),1);draw();setTimeout(function(){focusDay(c<today?today:c)},0)};
  prev.addEventListener('click',function(){vm=new Date(vm.getFullYear(),vm.getMonth()-1,1);draw()});
  next.addEventListener('click',function(){vm=new Date(vm.getFullYear(),vm.getMonth()+1,1);draw()});
  grid.addEventListener('click',function(e){var b=e.target.closest('.cs-d');if(!b||b.disabled)return;inp.value=b.dataset.d;inp.dispatchEvent(new Event('change',{bubbles:true}));paint();a.close();a.btn.focus()});
  grid.addEventListener('keydown',function(e){var b=e.target.closest('.cs-d');if(!b)return;var d=new Date(b.dataset.d+'T00:00:00'),k=e.key,m={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[k];
    if(m){e.preventDefault();d.setDate(d.getDate()+m);if(d<today)return;if(d.getMonth()!==vm.getMonth()){vm=new Date(d.getFullYear(),d.getMonth(),1);draw()}focusDay(d)}
    else if(k==='Home'||k==='End'){e.preventDefault();d.setDate(k==='Home'?1:new Date(d.getFullYear(),d.getMonth()+1,0).getDate());if(d>=today)focusDay(d)}
    else if(k==='PageUp'||k==='PageDown'){e.preventDefault();vm=new Date(vm.getFullYear(),vm.getMonth()+(k==='PageDown'?1:-1),1);draw();var t=new Date(vm.getFullYear(),vm.getMonth(),Math.min(d.getDate(),28));focusDay(t<today?today:t)}
    else if(k==='Tab'&&!e.shiftKey&&false){}
  });
  a.btn.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='Enter'||e.key===' '){e.preventDefault();if(a.panel.hidden){a.open();a.onOpen()}}});
  inp.addEventListener('change',paint);paint();
  /* valor definido por script depois da montagem (app.js) */
  api2=a;
}
var api2=null;
function init(){
  [].slice.call(document.querySelectorAll('select')).forEach(function(s){if(!s.closest('.cs'))mkSelect(s)});
  [].slice.call(document.querySelectorAll('input[type=date]')).forEach(function(i){if(!i.closest('.cs'))mkDate(i)});
}
init();
window.__csInit=init;
})();

;
/* >>> js/rev9.js */
/* Revisão 9: marcador deslizante (FLIP), troca de conteúdo, halo, grade com saída/entrada, pin de Porto Velho, mapa vetorial (dados OSM), modal de trabalhos dos clientes. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var mq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
var reduce=!!(mq&&mq.matches);
if(mq&&mq.addEventListener)mq.addEventListener('change',function(e){reduce=e.matches});
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

/* ================= 1. halo amarelo no clique ================= */
var HALO='.btn,.chip,.qc-chip,.pv-tab,.cs-btn,.cs-opt,.dd-btn,.burger,.stick,.sw-card,.cm-x,.clm-x,.qc-trab,.slots button,[role=tab],.nav a,.mock-bar button,.car-dot,.car-btn';
document.addEventListener('pointerdown',function(e){
  if(reduce)return;var b=e.target.closest&&e.target.closest(HALO);if(!b)return;
  b.classList.remove('halo');void b.offsetWidth;b.classList.add('halo');
},{passive:true});
document.addEventListener('animationend',function(e){if(e.animationName==='halo'||e.animationName==='haloDk')e.target.classList.remove('halo')});

/* ================= 2. marcador ativo que desliza (FLIP) ================= */
function items(g){return Array.prototype.filter.call(g.children,function(c){return c.hasAttribute('aria-pressed')||c.hasAttribute('aria-selected')})}
function isOn(c){return c.getAttribute('aria-pressed')==='true'||c.getAttribute('aria-selected')==='true'}
function candidate(g){
  if(!g||g.nodeType!==1||g.getAttribute('role')==='listbox')return false;
  var its=items(g);if(its.length<2)return false;
  return its.filter(isOn).length<=1;
}
function place(g,animate){
  var its=items(g),a=its.filter(isOn)[0];
  var p=g.querySelector(':scope>.fp');
  if(!p){p=document.createElement('i');p.className='fp';p.setAttribute('aria-hidden','true');g.appendChild(p);
    if(g._last){g.classList.add('fp-n');p.style.width=g._last.w+'px';p.style.height=g._last.h+'px';p.style.transform='translate('+g._last.x+'px,'+g._last.y+'px)';void p.offsetWidth;if(animate!==false)g.classList.remove('fp-n')}}
  if(!a){p.style.opacity='0';return}
  var w=a.offsetWidth,h=a.offsetHeight;if(!w||!h)return;      /* escondido: o ResizeObserver refaz */
  var x=a.offsetLeft,y=a.offsetTop;
  p.style.opacity='1';p.style.borderRadius=getComputedStyle(a).borderRadius;
  if(animate===false||reduce)g.classList.add('fp-n');
  p.style.width=w+'px';p.style.height=h+'px';p.style.transform='translate('+x+'px,'+y+'px)';
  g._last={x:x,y:y,w:w,h:h};
  if(animate===false||reduce){void p.offsetWidth;g.classList.remove('fp-n')}
}
function swap(g){
  if(reduce)return;
  var a=items(g).filter(isOn)[0],id=a&&a.getAttribute('aria-controls'),pn=id&&document.getElementById(id);
  if(pn){pn.classList.remove('pn-swap');void pn.offsetWidth;pn.classList.add('pn-swap')}
}
var ROs=window.ResizeObserver?new ResizeObserver(function(es){es.forEach(function(en){var g=en.target;if(g._init)place(g,false)})}):null;
var MOc=new MutationObserver(function(ms){ms.forEach(function(m){var g=m.target;if(m.addedNodes.length&&Array.prototype.some.call(m.addedNodes,function(n){return n.nodeType===1&&n.classList&&!n.classList.contains('fp')})){requestAnimationFrame(function(){place(g,true)})}})});
function setup(g){
  if(g._init)return;g._init=1;g.classList.add('fp-g');
  place(g,false);
  if(ROs)ROs.observe(g);MOc.observe(g,{childList:true});
}
function scan(){$$('[role=tablist],[role=group],.chips,.filters,.qc-chips,.pv-tabs,.dd-menu').forEach(function(g){if(candidate(g))setup(g)})}
var MOa=new MutationObserver(function(ms){
  var seen=[];
  ms.forEach(function(m){var g=m.target.parentElement;if(!g||seen.indexOf(g)>-1)return;seen.push(g);
    if(!g._init){if(candidate(g))setup(g);else return}
    else{place(g,true)}
    swap(g);
  });
});
MOa.observe(document.body,{attributes:true,attributeFilter:['aria-pressed','aria-selected'],subtree:true});
/* grupos que só passam a existir depois (cartões, abas montadas por script) */
window.__fpScan=scan;

/* ================= 3. grade filtrada: saída curta + entrada em cascata ================= */
var GRID={clChips:'clGrid',caseFilters:'allCases',teamFilters:'teamAll',swFilters:'swGrid',swFiltersHome:'swGridHome'};
document.addEventListener('click',function(e){
  if(reduce||e.__fp)return;
  var b=e.target.closest&&e.target.closest('.chip,.qc-chip');if(!b||!b.parentElement)return;
  var gid=GRID[b.parentElement.id];if(!gid||b.getAttribute('aria-pressed')==='true')return;
  var grid=document.getElementById(gid);if(!grid||!grid.children.length||b._pend)return;
  e.stopImmediatePropagation();e.preventDefault();b._pend=1;
  grid.classList.add('gout');
  setTimeout(function(){
    var ev=new MouseEvent('click',{bubbles:true,cancelable:true,view:window});ev.__fp=1;
    b.dispatchEvent(ev);b._pend=0;
    grid.classList.remove('gout');
  },150);
},true);
var GMO=new MutationObserver(function(ms){
  if(reduce)return;
  ms.forEach(function(m){
    var n=0;Array.prototype.forEach.call(m.addedNodes,function(el){
      if(el.nodeType!==1||el.classList.contains('gin'))return;
      el.style.setProperty('--gi',Math.min(n++,12));el.classList.add('gin');
    });
  });
});
function watchGrids(){Object.keys(GRID).forEach(function(k){var g=document.getElementById(GRID[k]);if(g&&!g._gm){g._gm=1;GMO.observe(g,{childList:true})}})}
document.addEventListener('animationend',function(e){if(e.animationName==='gridIn'){e.target.classList.remove('gin');e.target.style.removeProperty('--gi')}});

/* ================= 4. pin: identidade no site inteiro ================= */
function pins(){
  [['#s-canais .label'],['#s-estudio .label'],['#homePod .label'],['.page[data-page="canais"] .label'],['.page[data-page="estudio"] .label'],['.page[data-page="podcast"] .label'],['.page[data-page="contato"] .label']].forEach(function(x){
    var l=$(x[0]);if(!l||$('.pinm',l))return;
    var i=document.createElement('i');i.className='pinm pulse';i.setAttribute('aria-hidden','true');
    var b=$('b',l);if(b&&b.nextSibling)l.insertBefore(i,b.nextSibling);else l.appendChild(i);
  });
  $$('[data-pin-pulse]').forEach(function(i){i.classList.add('pulse')});
}

/* ================= 5. mapa de Porto Velho ================= */
var ADDR='R. da Beira, 6191, Sala 07 - Nova Porto Velho, Porto Velho - RO, 76820-007',Q=encodeURIComponent(ADDR);
var URL_MAPS='https://www.google.com/maps/search/?api=1&query='+Q,URL_DIR='https://www.google.com/maps/dir/?api=1&destination='+Q;
var NS='http://www.w3.org/2000/svg';
function fmtKm(k){return k==null?'—':String(k).replace('.',',')+' km'}
function loadMap(cb){
  if(window.MAPA_PV)return cb();
  var s=document.createElement('script');s.src='assets/mapa/mapa-pv.js';s.async=true;s.onload=cb;
  s.onerror=function(){$$('[data-pvx]').forEach(function(h){h.innerHTML='<p class="mute">Mapa indisponível agora. Endereço: '+esc(ADDR)+'.</p>'})};
  document.head.appendChild(s);
}
var seqPv=0;
var EMPTY={viewBox:[800,601],studio:{x:580,y:432},pois:[{id:'aeroporto',nome:'Aeroporto de Porto Velho',x:383,y:52,km:9.1},{id:'rodoviaria',nome:'Rodoviária',x:463,y:304,km:3.7},{id:'centro',nome:'Centro histórico',x:356,y:344,km:5.1}],water:'',minor:'',bank:'',major:'',trunk:'',beira:'',river:'M0 0'};
function build(host,shell){
  var D=shell?EMPTY:window.MAPA_PV;if(!D||(!shell&&host._built))return;if(!shell)host._built=1;
  var W=D.viewBox[0],H=D.viewBox[1],st=D.studio,id=++seqPv,flags=window.MOCK_FLAGS||{};
  var routes='',labels='';
  D.pois.forEach(function(p,i){
    var mx=(p.x+st.x)/2,my=(p.y+st.y)/2,dx=st.x-p.x,dy=st.y-p.y,l=Math.hypot(dx,dy),k=(i%2?-1:1)*.14;
    var cx=mx-dy*k,cy=my+dx*k;
    routes+='<path class="m-route r'+i+'" style="--i:'+i+'" pathLength="1" d="M'+p.x+' '+p.y+' Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+st.x+' '+st.y+'"/>';
    var side=p.id==='centro'?'left':'right';
    labels+='<span class="pvm-lb '+side+'" style="left:'+(p.x/W*100).toFixed(2)+'%;top:'+(p.y/H*100).toFixed(2)+'%;--i:'+i+'"><span class="full">'+esc(p.nome)+'</span><span class="short">'+esc(p.id==='aeroporto'?'Aeroporto':p.id==='centro'?'Centro':p.nome)+'</span> <em>'+fmtKm(p.km).replace(' km','&nbsp;km')+'</em></span>';
  });
  var R=(!shell&&D.rota)?D.rota:null,BRSVG='',BRHTML='';
  if(R){
    BRSVG='<g class="m-br"><path class="m-br-base" d="'+R.d+'"/><path class="m-br-glow" pathLength="1" d="'+R.d+'"/><path class="m-br-draw" pathLength="1" d="'+R.d+'"/><path class="m-br-comet" pathLength="1" d="'+R.d+'"/><circle class="m-br-car" r="5.5" cx="'+R.x0+'" cy="'+R.y0+'"/></g>';
    BRHTML='<span class="pvm-br" style="left:'+(R.x0/W*100).toFixed(2)+'%;top:'+(R.y0/H*100).toFixed(2)+'%"><b>BR</b><i>364</i></span><span class="pvm-km mono" role="status" aria-live="off"><b data-km>'+fmtKm((R.len_m/1000).toFixed(1))+'</b></span>';
  }
  var svgBg='<svg class="pvm-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><path class="m-water" d="'+D.water+'"/><path class="m-minor" d="'+D.minor+'"/><path class="m-bank" d="'+D.bank+'"/></svg>';
  var svgMid='<svg class="pvm-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa estilizado de Porto Velho, Rondônia, com o Rio Madeira em amarelo e o estúdio na Rua da Beira"><title>Mapa estilizado de Porto Velho, Rondônia</title><path class="m-major" d="'+D.major+'"/><path class="m-trunk" d="'+D.trunk+'"/><path class="m-beira" d="'+D.beira+'"/><path class="m-glow" d="'+D.river+'"/><path class="m-river" pathLength="1" d="'+D.river+'"/><path class="m-flow" d="'+D.river+'"/>'+routes+BRSVG+'</svg>';
  var pin='<div class="pvm-pin" style="left:'+(st.x/W*100).toFixed(2)+'%;top:'+(st.y/H*100).toFixed(2)+'%" aria-hidden="true"><i class="pn-ring" style="--i:0"></i><i class="pn-ring" style="--i:1"></i><i class="pn-ring" style="--i:2"></i><i class="pn-sh"></i><i class="pn-body"></i></div>';
  var list=D.pois.map(function(p){return '<li><span>'+esc(p.nome)+'</span><b>'+fmtKm(p.km)+'</b></li>'}).join('');
  host.innerHTML='<div class="pvm-grid"><figure class="pvm" data-pvm><div class="pvm-stage">'
   +'<div class="pvm-l pvm-l0">'+svgBg+'</div><div class="pvm-l pvm-l1">'+svgMid+'<div class="pvm-ov">'+labels+BRHTML+'<span class="pvm-rio" aria-hidden="true">Rio Madeira</span>'+pin+'</div></div>'
   +'<div class="pvm-vig"></div><div class="pvm-grain"></div></div>'
   +'<figcaption class="pvm-cap"><i class="pinm pulse" aria-hidden="true"></i><span>Porto Velho, Rondônia, <b>há 7 anos gravando aqui</b></span></figcaption>'
   +'<p class="pvm-credit"><span>Mapa estilizado, sem escala.</span><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Dados do OpenStreetMap (ODbL)</a></p></figure>'
   +'<aside class="pvm-card" aria-label="Endereço do estúdio"><h3><i class="pinm lg pulse" aria-hidden="true"></i> Mentors Studio</h3>'
   +'<address>'+esc(ADDR.replace(', Porto Velho, RO',''))+'<br>Porto Velho, Rondônia</address>'
   +'<p class="hr"><b>Seg a Sex, 9h às 18h</b></p>'
   +'<div class="acts"><a class="btn" href="'+URL_MAPS+'" target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a><a class="btn ghost" href="'+URL_DIR+'" target="_blank" rel="noopener noreferrer">Como chegar</a><a class="btn ghost" href="https://wa.me/5569996022671" target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a></div>'
   +'<ul class="dist" aria-label="Distância em linha reta até o estúdio">'+list+'</ul>'
   +(flags.pinAproximado===false?'':'<p class="nota">Pin aproximado na Rua da Beira (entre dois pontos numerados do OpenStreetMap). O botão acima abre o endereço exato.</p>')
   +'</aside></div>';
  var fig=$('[data-pvm]',host);
  if(shell){fig.classList.add('shell');return}
  /* rótulo do rio, ancorado em um ponto real da linha do Madeira */
  var rv=$('.m-river',fig),rio=$('.pvm-rio',fig);
  try{
    var len=rv.getTotalLength(),best=null,bd=1e9;
    for(var t=0;t<=len;t+=len/200){var pt=rv.getPointAtLength(t);if(pt.x<W*.06||pt.x>W*.7||pt.y<H*.12||pt.y>H*.9)continue;var d=Math.abs(pt.y-H*.62)+Math.abs(pt.x-W*.2)*.4;if(d<bd){bd=d;best={t:t,x:pt.x,y:pt.y}}}
    if(best){var a=rv.getPointAtLength(Math.max(0,best.t-14)),b=rv.getPointAtLength(Math.min(len,best.t+14));var ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;if(ang>90)ang-=180;if(ang<-90)ang+=180;
      rio.style.left=(best.x/W*100).toFixed(2)+'%';rio.style.top=(best.y/H*100).toFixed(2)+'%';rio.style.setProperty('--rot',ang.toFixed(1)+'deg')}else rio.style.display='none';
  }catch(err){rio.style.display='none'}
  if(R)routeAnim(fig,R);
  if(reduce){fig.classList.add('static')}
  else if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(en){
      if(en.isIntersecting&&en.intersectionRatio>=.3)fig.classList.add('go');
      fig.classList.toggle('off',!en.isIntersecting);fig._vis=en.isIntersecting;if(fig._vis)par(fig);
    })},{threshold:[0,.3]}).observe(fig);
  }else fig.classList.add('go');
  pvmList.push(fig);
}

/* rota da BR-364 ate o estudio: um unico percurso (vias reais do OSM), carro + cometa, contagem de km, chegada com pin. 7 s, pausa 2 s, repete; so anima visivel; reduced-motion = rota completa estatica */
function routeAnim(fig,R){
  var draw=$('.m-br-draw',fig),comet=$('.m-br-comet',fig),glow=$('.m-br-glow',fig),car=$('.m-br-car',fig),chip=$('[data-km]',fig),pin=$('.pvm-pin',fig);
  var total=draw.getTotalLength(),km=R.len_m/1000,DUR=7000,HOLD=2000,t0=0,raf=0,state='idle',arrivedOnce=false;
  fig.classList.add('rt');fig._route={total:total,km:km};
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function show(p){
    var q=ease(p),pt=draw.getPointAtLength(q*total);
    draw.style.strokeDashoffset=String(1-q);glow.style.strokeDashoffset=String(1-q);
    var c=.07;comet.style.strokeDasharray=c+' 2';comet.style.strokeDashoffset=String(-(Math.max(0,q-c)));comet.style.opacity=q<=0?0:1;
    car.setAttribute('cx',pt.x.toFixed(1));car.setAttribute('cy',pt.y.toFixed(1));car.style.opacity=q<=0?0:1;
    var left=Math.max(0,km*(1-q));
    chip.textContent=q>=.999?'Chegou: Estúdio Mentors':'faltam '+left.toFixed(1).replace('.',',')+' km';
    fig._rp=q;
  }
  function arrive(){
    pin.classList.add('arrived');arrivedOnce=true;fig.classList.remove('pulse');void fig.offsetWidth;fig.classList.add('pulse');
  }
  function frame(now){
    raf=0;if(fig._vis===false||document.hidden){state='idle';return}
    if(!t0)t0=now;var e=now-t0;
    if(e<DUR){state='run';show(e/DUR)}
    else if(e<DUR+HOLD){if(state!=='hold'){state='hold';show(1);arrive()}}
    else{t0=now;state='run';show(0)}
    raf=requestAnimationFrame(frame);
  }
  function start(){if(raf)return;t0=0;state='idle';show(0);raf=requestAnimationFrame(frame)}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0}state='idle'}
  fig._routeStart=start;
  if(reduce){show(1);draw.style.strokeDashoffset='0';comet.style.opacity=0;pin.classList.add('arrived');return}
  show(0);
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting&&en.intersectionRatio>=.3)start();else if(!en.isIntersecting)stop()})},{threshold:[0,.3]}).observe(fig);
  else start();
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else if(fig._vis)start()});
}
var pvmList=[],tick=0;
function par(fig){
  var r=fig.getBoundingClientRect(),vh=window.innerHeight,p=((r.top+r.height/2)-vh/2)/(vh/2+r.height/2);
  p=Math.max(-1,Math.min(1,p));fig.style.setProperty('--py',p.toFixed(3));
}
window.addEventListener('scroll',function(){
  if(reduce||tick)return;tick=requestAnimationFrame(function(){tick=0;pvmList.forEach(function(f){if(f._vis)par(f)})});
},{passive:true});
function initMaps(){
  var hosts=$$('[data-pvx]');if(!hosts.length)return;
  hosts.forEach(function(h){build(h,true)});
  if(!('IntersectionObserver' in window)){loadMap(function(){hosts.forEach(build)});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){io.unobserve(en.target);var h=en.target;loadMap(function(){build(h)})}})},{rootMargin:'500px 0px'});
  hosts.forEach(function(h){io.observe(h)});
}

/* ================= 6. modal de trabalhos do cliente ================= */
function clientModal(){
  var dlg=document.createElement('dialog');dlg.className='cmodal clmodal';dlg.id='clModal';dlg.setAttribute('aria-labelledby','clmT');
  dlg.innerHTML='<button class="clm-x" type="button" aria-label="Fechar">&times;</button><div class="clm-in"><h2 id="clmT"></h2><figure class="clm-main"><img alt=""></figure><p class="clm-cap"></p><ul class="clm-th" aria-label="Fotos do trabalho"></ul></div>';
  document.body.appendChild(dlg);
  var img=$('.clm-main img',dlg),cap=$('.clm-cap',dlg),th=$('.clm-th',dlg),ttl=$('#clmT',dlg),last=null;
  function show(f,i,list){img.src=f.arquivo||f.thumb;img.alt=f.descricao||'Trabalho do cliente';cap.textContent=(f.descricao||'')+(list.length>1?'  ('+(i+1)+' de '+list.length+')':'');
    $$('button',th).forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')})}
  function open(slug,nome,btn){
    var c=(window.CLIENTES||[]).filter(function(x){return x.slug===slug})[0],fs=(c&&c.fotos||[]).filter(function(f){return f&&(f.arquivo||f.thumb)});
    if(!fs.length)return;last=btn;ttl.textContent=nome;
    th.innerHTML=fs.map(function(f,i){return '<li><button type="button" aria-pressed="'+(i===0)+'" aria-label="Foto '+(i+1)+' de '+fs.length+'"><img src="'+esc(f.thumb||f.arquivo)+'" alt="" width="64" height="64" loading="lazy" decoding="async"></button></li>'}).join('');
    $$('button',th).forEach(function(b,i){b.addEventListener('click',function(){show(fs[i],i,fs)})});
    show(fs[0],0,fs);if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
  }
  $('.clm-x',dlg).addEventListener('click',function(){dlg.close()});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',function(){if(last&&last.focus)last.focus()});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-trab]');if(b){e.preventDefault();open(b.dataset.trab,b.dataset.nome,b)}});
}

/* ================= início ================= */
function start(){
  document.documentElement.classList.add('hydrated');
  pins();watchGrids();scan();initMaps();clientModal();
  window.addEventListener('hashchange',function(){setTimeout(function(){pins();watchGrids();scan()},50);setTimeout(scan,700)});
  setTimeout(function(){watchGrids();scan()},900);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

;
/* >>> js/rev10.js */
/* rev10: marca h1 longos (mais de 38 caracteres) para a escala menor no celular. Ver MOBILE-MUDANCAS.md */
(function(){document.querySelectorAll('h1').forEach(function(h){if(h.textContent.replace(/\s+/g,' ').trim().length>38)h.classList.add('h1-long')})})();

/* ---- faixas animadas (divisores): UM sentido, loop exato, sem emenda e sem vazio ----
   Cada trilha .dv-t tem 2 copias identicas do conjunto; a rev10 mede a largura de UMA copia (--cw, px), garante copias
   suficientes para cobrir viewport + 1 copia e anima de 0 a -cw (linear infinite). Direcao alterna por faixa (par: esquerda, impar: direita). */
(function(){
  function fixStrip(d,idx){
    var t=d.querySelector('.dv-t');if(!t||!(d.classList.contains('dv-mq')||d.classList.contains('dv-film')))return;
    if(!t._half){var n=t.children.length;if(n<2)return;t._half=n/2;t._set=[].slice.call(t.children,0,n/2).map(function(x){return x.cloneNode(true)})}
    var kids=t.children;if(!kids[t._half]||t.getBoundingClientRect().width===0)return;
    var cw=kids[t._half].offsetLeft-kids[0].offsetLeft;if(!(cw>20))return;
    var vw=d.clientWidth||innerWidth;
    while(t.scrollWidth<vw+cw+2&&t.children.length<t._half*8){t._set.forEach(function(c){t.appendChild(c.cloneNode(true))})}
    t.style.setProperty('--cw',cw+'px');d.dataset.dir=(idx%2)?'r':'l';
  }
  function all(){var i=0;[].forEach.call(document.querySelectorAll('.page.on .dv'),function(d){fixStrip(d,i++)});
    [].forEach.call(document.querySelectorAll('.dv'),function(d,k){if(!d.dataset.dir)d.dataset.dir=(k%2)?'r':'l'})}
  var tm;function later(){clearTimeout(tm);tm=setTimeout(all,120)}
  window.addEventListener('hashchange',later);window.addEventListener('resize',later);window.addEventListener('load',later);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);later();
})();

/* ---- filtros idempotentes: clicar na aba ja ativa nao re-renderiza a grade (evita 2o piscar) ---- */
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('#swFilters .chip,#swFiltersHome .chip,#caseFilters .chip,#clChips .qc-chip,#teamFilters .chip');
  if(b&&b.getAttribute('aria-pressed')==='true'){e.stopImmediatePropagation();e.preventDefault()}
},true);

/* ---- Cases: puxa os CLIENTES reais (data-clientes) + videos/Instagram que ja existiam ----
   Dados lidos em tempo de execucao de window.__clientesExibidos (rev8: so visivel!==false e nao retidos) e window.CLIENTES (fotos[], servicos[]).
   "O que a gente fez" so aparece se existir em servicos[] do dado; nada e inventado. Ordem: mais material (fotos) primeiro. */
(function(){
  var ac=document.getElementById('allCases'),box=document.getElementById('caseFilters'),hc=document.getElementById('homeCases');
  var CL=window.__clientesExibidos||[],FULL={};(window.CLIENTES||[]).forEach(function(c){FULL[c.slug]=c});
  if(!ac||!box||!CL.length)return;
  var CATN={empresa:'Empresa ou marca',profissional:'Profissional',projeto:'Projeto ou podcast',instituicao:'Instituição','comunicacao politica':'Comunicação política'};
  var CATF={empresa:'Empresas e marcas',profissional:'Profissionais',projeto:'Projetos e podcasts',instituicao:'Instituições','comunicacao politica':'Comunicação política'};
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var IG='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/></svg>';
  var items=CL.map(function(o){var f=FULL[o.slug]||{},fotos=(f.fotos||[]).filter(function(x){return x&&(x.thumb||x.arquivo)});
    var img=fotos.length?{src:fotos[0].thumb||fotos[0].arquivo,tipo:'foto'}:(o.img?{src:o.img.src,tipo:o.img.tipo}:null);
    var sv=(f.servicos||[]).filter(function(s){return !/contrato|cobran/i.test(s)});
    return {o:o,n:fotos.length,img:img,serv:sv.slice(0,3),cat:o.cat}}).sort(function(a,b){return b.n-a.n});
  function clientNode(it){
    var o=it.o,tit=o.sigla||o.nome,h=(o.ig&&o.ig.status==='confirmado'&&o.ig.handle)?o.ig.handle.replace(/^@/,''):'',url=o.ig&&o.ig.url;
    var a=document.createElement('article');a.className='ccard cl-case';a.dataset.cat=it.cat;a.dataset.k='cliente';
    var im=it.img?'<span class="cimg cl-'+it.img.tipo+'"><img src="'+esc(it.img.src)+'" alt="'+esc(tit)+'" loading="lazy" decoding="async" width="600" height="375"></span>':'<span class="cimg cl-sem"><i>'+esc(tit.slice(0,2).toUpperCase())+'</i></span>';
    a.innerHTML=im+'<span class="mono ck">'+esc(CATN[it.cat]||'Cliente')+'</span><h3 class="ct">'+esc(tit)+'</h3>'
      +(it.serv.length?'<span class="cl-faz">'+esc(it.serv.join(' · '))+'</span>':(o.segmento?'<span class="cl-faz">'+esc(o.segmento)+'</span>':''))
      +'<span class="cl-acts">'+(it.n?'<button type="button" class="btn ghost sm" data-trab="'+esc(o.slug)+'" data-nome="'+esc(tit)+'">Ver trabalhos ('+it.n+')</button>':'')
      +(h&&url?'<a class="cl-ig" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" aria-label="Instagram de '+esc(tit)+': @'+esc(h)+' (abre em nova aba)">'+IG+'<span>@'+esc(h)+'</span></a>':'')+'</span>';
    return a;
  }
  var vids=[].slice.call(ac.children),MSC=(window.MOCK&&window.MOCK.cases)||[];
  vids.forEach(function(n){var c=MSC.filter(function(x){return x.id===n.dataset.id})[0];n.dataset.k=c?c.k:'video'});
  var cn=items.map(clientNode);
  var cats=[];items.forEach(function(it){if(cats.indexOf(it.cat)<0&&CATF[it.cat])cats.push(it.cat)});
  var F=[['todos','Todos'],['cliente','Clientes'],['podcast','Podcast'],['video','Vídeos'],['instagram','Instagram']].concat(cats.map(function(c){return ['cat:'+c,CATF[c]]}));
  box.innerHTML=F.map(function(x,i){return '<button class="chip" type="button" data-f="'+esc(x[0])+'" aria-pressed="'+(i===0)+'">'+esc(x[1])+'</button>'}).join('');
  var cnt=document.getElementById('caseCount');if(!cnt){cnt=document.createElement('p');cnt.id='caseCount';cnt.className='mono mute';cnt.setAttribute('role','status');box.insertAdjacentElement('afterend',cnt)}
  function pick(f){
    if(f==='todos')return cn.concat(vids);
    if(f==='cliente')return cn;
    if(f.indexOf('cat:')===0)return cn.filter(function(n){return n.dataset.cat===f.slice(4)});
    return vids.filter(function(n){return n.dataset.k===f});
  }
  function render(f){var arr=pick(f);var fr=document.createDocumentFragment();arr.forEach(function(n){fr.appendChild(n)});ac.replaceChildren(fr);
    cnt.textContent=(f==='todos'?cn.length+' clientes e '+vids.length+' conteúdos públicos (YouTube e Instagram)':'Mostrando '+arr.length+' de '+(cn.length+vids.length));}
  box.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;[].forEach.call(box.children,function(o){o.setAttribute('aria-pressed',o===b?'true':'false')});render(b.dataset.f)});
  render('todos');
  /* Home: 4 clientes com mais material + 2 conteudos */
  if(hc){hc.textContent='';cn.slice(0,4).forEach(function(n){hc.appendChild(clientNode(items[cn.indexOf(n)]))});
    var sel=[].slice.call(document.querySelectorAll('#homeCases')).length;vids.slice(0,2).forEach(function(n){hc.appendChild(n.cloneNode(true))})}
  /* o clone perde os listeners do modal de video: delega o clique */
  if(hc)hc.addEventListener('click',function(e){var b=e.target.closest('.ccard[data-id]');if(!b)return;var orig=vids.filter(function(n){return n.dataset.id===b.dataset.id})[0];if(orig&&orig!==b)orig.click()});
  /* textos de venda */
  var t=document.querySelector('.page[data-page="cases"] .band .mute');if(t)t.textContent='Quem já grava e cresce com a Mentors: veja os trabalhos de cada cliente, os vídeos no YouTube e os posts do nosso Instagram.';
  var n=document.querySelector('.page[data-page="cases"] .note');if(n)n.innerHTML='Quer ver o seu trabalho aqui? <a href="#/contato">Peça um orçamento</a>.';
  var th=document.querySelector('#s-cases .mute');if(th)th.textContent='Clientes e projetos que já atendemos. Veja os trabalhos de cada um ou assista no YouTube.';
})();

/* ---- reveal com rede de seguranca: conteudo nunca fica invisivel se o IntersectionObserver falhar ---- */
(function(){
  function rescue(all){[].forEach.call(document.querySelectorAll('.rv:not(.in)'),function(e){var r=e.getBoundingClientRect();if(all||(r.top<innerHeight&&r.bottom>0))e.classList.add('in')})}
  if(!('IntersectionObserver' in window)){rescue(true);return}
  var t;function later(){clearTimeout(t);t=setTimeout(function(){rescue(false)},1500)}
  window.addEventListener('load',later);window.addEventListener('scroll',later,{passive:true});window.addEventListener('hashchange',later);
})();

/* ---- "ver mais" nas listas longas do celular (IA e Software): mostra 8 projetos e abre o resto sob demanda ---- */
(function(){
  var g=document.getElementById('swGrid');if(!g||!g.parentNode)return;
  var b=document.createElement('button');b.type='button';b.className='btn ghost vermais';b.id='swMais';b.setAttribute('aria-expanded','false');b.textContent='Ver mais projetos';
  g.insertAdjacentElement('afterend',b);
  function sync(){var mob=window.innerWidth<=860,n=g.children.length;b.hidden=!(mob&&n>8);if(b.hidden||g.classList.contains('open')){b.hidden=b.hidden}}
  b.addEventListener('click',function(){var o=g.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Ver menos':'Ver mais projetos ('+(g.children.length-8)+')'});
  new MutationObserver(function(){sync();if(!g.classList.contains('open'))b.textContent='Ver mais projetos ('+Math.max(0,g.children.length-8)+')'}).observe(g,{childList:true});
  window.addEventListener('resize',sync);sync();b.textContent='Ver mais projetos ('+Math.max(0,g.children.length-8)+')';
})();
