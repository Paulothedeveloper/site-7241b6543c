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