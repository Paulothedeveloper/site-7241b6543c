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
