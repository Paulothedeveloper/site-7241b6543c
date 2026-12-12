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
