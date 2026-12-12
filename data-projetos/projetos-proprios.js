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
