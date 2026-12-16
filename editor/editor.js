'use strict';
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

const I18N = {
  'pt-BR': {
    brandSubtitle: 'ESTÚDIO DE MENSAGENS', publicEditor: 'Editor público · sem login', backToSite: 'Voltar ao site',
    heroEyebrow: 'HOGWARTS LEGACY · FERRAMENTA MÁGICA', heroTitle: 'Crie mensagens elegantes para o Discord',
    heroText: 'Monte embeds e Components V2 com uma interface mais refinada, veja a prévia ao vivo e exporte o JSON pronto para usar no Corvelius.',
    composeEyebrow: 'COMPOSIÇÃO', composeTitle: 'Detalhes do template', composeIntro: 'Configure o template, escolha o formato e então personalize os blocos logo abaixo.',
    builderEyebrow: 'EDITOR VISUAL', builderTitle: 'Conteúdo da mensagem', previewEyebrow: 'PRÉVIA AO VIVO', previewTitle: 'Visual do Discord',
    previewTag: 'Resultado aproximado', now: 'Agora', previewNote: 'A aparência final pode variar levemente no Discord real.',
    jsonEyebrow: 'JSON DA MENSAGEM', jsonTitle: 'Copiar, revisar e exportar', formatJson: 'Formatar', copyJson: 'Copiar JSON',
    downloadJson: '↓ Baixar .json', editableCode: 'Código editável · alterações válidas atualizam a prévia',
    tipsTitle: 'Como usar este JSON', tip1: 'Salve o arquivo em modulos/messages/templates/.', tip2: 'Ou importe depois pelo comando /mensagens-importar.', tip3: 'O site não publica mensagens automaticamente; ele apenas gera o JSON.',
    statFormat: 'Formato', newMessage: '＋ Nova mensagem', importJson: 'Importar JSON',
    draft: 'Rascunho local', synced: 'JSON sincronizado', invalidChannel: 'ID de canal inválido.', invalidJson: 'JSON inválido: ',
    discardDraft: 'Descartar o rascunho atual?', switchFormat: 'Trocar formato substitui conteúdo, embeds e componentes atuais. Continuar?',
    formatted: 'JSON formatado.', fixBeforeFormatting: 'Corrija o JSON antes de formatar.', imported: 'JSON importado.', copied: 'JSON copiado.', exported: 'JSON exportado.',
    copyFailed: 'Não foi possível copiar automaticamente. Use Ctrl+C no JSON selecionado.',
    fileTooLarge: 'Arquivo acima de 128 KiB.', jsonTooLarge: 'JSON acima de 128 KiB.',
    emptyPreview: 'Sua mensagem aparece aqui.',
    cfgName: 'Nome do arquivo', cfgNamePh: 'novo-anuncio', cfgChannel: 'ID do canal automático (opcional)', cfgChannelPh: 'Vazio = publicação manual',
    cfgCaps: 'Converter para letras pequenas (estilo Travessa)', cfgFormat: 'Formato', formatClassic: 'Embed clássico', formatV2: 'Components V2',
    classicContent: 'Conteúdo da mensagem', classicText: 'Texto acima dos embeds', addEmbed: '＋ Embed', componentsBlocks: 'Blocos Components V2', buttons: 'Botões',
    rulesLocked: 'O botão de aceite das regras é preservado automaticamente.',
    embed: 'Embed', delete: 'Excluir', title: 'Título', description: 'Descrição · Markdown', sideColor: 'Cor lateral', titleUrl: 'URL do título',
    authorName: 'Nome do autor', authorIcon: 'Ícone do autor', authorLink: 'Link do autor', thumbnail: 'Miniatura', image: 'Imagem', footerText: 'Texto do rodapé', footerIcon: 'Ícone do rodapé', isoDate: 'Data ISO (opcional)', isoPh: '2026-12-16T12:00:00Z',
    field: 'Campo', name: 'Nome', value: 'Valor', inline: 'Em linha', addField: '＋ Campo',
    componentButtonRow: 'Linha de botões', componentLinkButton: 'Botão de link', componentSection: 'Seção com miniatura', componentText: 'Texto', componentThumbnail: 'Miniatura', componentGallery: 'Galeria', componentDivider: 'Separador', componentContainer: 'Container',
    addLineButton: '＋ Linha de botões', addLinkButton: '＋ Botão de link', addSection: '＋ Seção com miniatura', addText: '＋ Texto', addThumb: '＋ Miniatura', addGallery: '＋ Galeria', addDivider: '＋ Separador', addContainer: '＋ Container',
    markdownText: 'Texto · Markdown', showLine: 'Mostrar linha', largeSpacing: 'Espaçamento grande', buttonLabel: 'Rótulo', url: 'URL', specialRulesOnly: 'Botão especial: somente o aceite das regras é suportado.',
    galleryImage: 'Imagem', spoiler: 'Spoiler', addImage: '＋ Imagem', buttonButtonLabel: 'Rótulo do botão', buttonButtonUrl: 'URL do botão', thumbUrl: 'URL da miniatura', toggleAccessory: 'Alternar miniatura / botão',
    editInJson: 'Use a área JSON para editar este componente.', messageObject: 'O JSON deve ser um objeto de mensagem.', channelMustBeText: 'channelId deve ser texto.', channelMustBeId: 'channelId deve ser um ID Discord ou vazio.', smallCapsBool: 'smallCaps deve ser true ou false.', contentText: 'content deve ser texto.',
    listObjects: x => `${x} deve ser uma lista de objetos.`, objectMust: x => `${x} deve ser um objeto.`, nestedTooDeep: 'Componentes aninhados demais.', tooManyComponents: 'Componentes demais para o editor.', invalidAccessory: 'accessory inválido.',
    importOne: 'Importe uma mensagem por vez.', defaultFile: 'mensagem', newEmbedTitle: 'Nova mensagem', newEmbedDesc: 'Escreva aqui...', newText: 'Novo texto', newFieldName: 'Campo', newFieldValue: 'Valor', openLink: 'Abrir link', previewButton: 'Botão',
    formatClassicStat: 'Clássico', formatV2Stat: 'V2'
  },
  en: {
    brandSubtitle: 'MESSAGE STUDIO', publicEditor: 'Public editor · no login', backToSite: 'Back to site',
    heroEyebrow: 'HOGWARTS LEGACY · MAGIC TOOL', heroTitle: 'Create elegant Discord messages',
    heroText: 'Build embeds and Components V2 with a refined interface, preview everything live and export ready-to-use JSON for Corvelius.',
    composeEyebrow: 'COMPOSITION', composeTitle: 'Template details', composeIntro: 'Configure the template, choose the format and then customize the blocks below.',
    builderEyebrow: 'VISUAL EDITOR', builderTitle: 'Message content', previewEyebrow: 'LIVE PREVIEW', previewTitle: 'Discord appearance',
    previewTag: 'Approximate result', now: 'Now', previewNote: 'Final appearance may vary slightly in Discord.',
    jsonEyebrow: 'MESSAGE JSON', jsonTitle: 'Copy, review and export', formatJson: 'Format', copyJson: 'Copy JSON',
    downloadJson: '↓ Download .json', editableCode: 'Editable code · valid changes update the preview',
    tipsTitle: 'How to use this JSON', tip1: 'Save the file in modulos/messages/templates/.', tip2: 'Or import it later with /mensagens-importar.', tip3: 'The website does not publish messages automatically; it only generates JSON.',
    statFormat: 'Format', newMessage: '＋ New message', importJson: 'Import JSON',
    draft: 'Local draft', synced: 'JSON synced', invalidChannel: 'Invalid channel ID.', invalidJson: 'Invalid JSON: ',
    discardDraft: 'Discard the current draft?', switchFormat: 'Changing format replaces the current content, embeds and components. Continue?',
    formatted: 'JSON formatted.', fixBeforeFormatting: 'Fix the JSON before formatting.', imported: 'JSON imported.', copied: 'JSON copied.', exported: 'JSON exported.',
    copyFailed: 'Automatic copy failed. Use Ctrl+C on the selected JSON.', fileTooLarge: 'File larger than 128 KiB.', jsonTooLarge: 'JSON larger than 128 KiB.', emptyPreview: 'Your message appears here.',
    cfgName: 'File name', cfgNamePh: 'new-announcement', cfgChannel: 'Automatic channel ID (optional)', cfgChannelPh: 'Empty = manual publishing', cfgCaps: 'Convert text to small caps (Travessa style)', cfgFormat: 'Format', formatClassic: 'Classic embed', formatV2: 'Components V2',
    classicContent: 'Message content', classicText: 'Text above the embeds', addEmbed: '＋ Embed', componentsBlocks: 'Components V2 blocks', buttons: 'Buttons', rulesLocked: 'The rules acceptance button is preserved automatically.',
    embed: 'Embed', delete: 'Delete', title: 'Title', description: 'Description · Markdown', sideColor: 'Side color', titleUrl: 'Title URL', authorName: 'Author name', authorIcon: 'Author icon', authorLink: 'Author link', thumbnail: 'Thumbnail', image: 'Image', footerText: 'Footer text', footerIcon: 'Footer icon', isoDate: 'ISO date (optional)', isoPh: '2026-12-16T12:00:00Z',
    field: 'Field', name: 'Name', value: 'Value', inline: 'Inline', addField: '＋ Field',
    componentButtonRow: 'Button row', componentLinkButton: 'Link button', componentSection: 'Section with thumbnail', componentText: 'Text', componentThumbnail: 'Thumbnail', componentGallery: 'Gallery', componentDivider: 'Divider', componentContainer: 'Container',
    addLineButton: '＋ Button row', addLinkButton: '＋ Link button', addSection: '＋ Section with thumbnail', addText: '＋ Text', addThumb: '＋ Thumbnail', addGallery: '＋ Gallery', addDivider: '＋ Divider', addContainer: '＋ Container',
    markdownText: 'Text · Markdown', showLine: 'Show line', largeSpacing: 'Large spacing', buttonLabel: 'Label', url: 'URL', specialRulesOnly: 'Special button: only the rules acceptance button is supported.',
    galleryImage: 'Image', spoiler: 'Spoiler', addImage: '＋ Image', buttonButtonLabel: 'Button label', buttonButtonUrl: 'Button URL', thumbUrl: 'Thumbnail URL', toggleAccessory: 'Toggle thumbnail / button',
    editInJson: 'Use the JSON area to edit this component.', messageObject: 'JSON must be a message object.', channelMustBeText: 'channelId must be text.', channelMustBeId: 'channelId must be a Discord ID or empty.', smallCapsBool: 'smallCaps must be true or false.', contentText: 'content must be text.',
    listObjects: x => `${x} must be a list of objects.`, objectMust: x => `${x} must be an object.`, nestedTooDeep: 'Components are nested too deeply.', tooManyComponents: 'Too many components for the editor.', invalidAccessory: 'Invalid accessory.',
    importOne: 'Import one message at a time.', defaultFile: 'message', newEmbedTitle: 'New message', newEmbedDesc: 'Write here...', newText: 'New text', newFieldName: 'Field', newFieldValue: 'Value', openLink: 'Open link', previewButton: 'Button',
    formatClassicStat: 'Classic', formatV2Stat: 'V2'
  }
};

let lang = localStorage.getItem('corvelius-editor-lang') || 'pt-BR';
let raw, dirty = false, rawValid = true, current = null, templateName = '';
const t = (k, ...args) => {
  const pack = I18N[lang] || I18N['pt-BR'];
  const value = pack[k] ?? I18N['pt-BR'][k] ?? k;
  return typeof value === 'function' ? value(...args) : value;
};
const empty = () => ({ channelId:'', smallCaps:false, content:'', embeds:[{ title:t('newEmbedTitle'), description:t('newEmbedDesc'), color:0xc9aa68, fields:[] }], components:[] });
const typeLabels = () => ({1:t('componentButtonRow'),2:t('componentLinkButton'),9:t('componentSection'),10:t('componentText'),11:t('componentThumbnail'),12:t('componentGallery'),14:t('componentDivider'),17:t('componentContainer')});

function notify(text, error=false){ $('notice').textContent=text; $('notice').classList.toggle('error',error); }
function isV2(){ return !!(Number(raw.flags||0)&32768); }
function jsonText(){ const {channelId='',...rest}=raw; return JSON.stringify({channelId,...rest},null,2)+'\n'; }
function setValid(valid,msg=''){ rawValid=valid; $('jsonStatus').textContent=valid?t('synced'):msg; $('jsonStatus').className='json-status '+(valid?'ok':'error'); $('copy').disabled=!valid; $('export').disabled=!valid; $('visualControls').inert=!valid; $('fields').inert=!valid; $('formatJson').disabled=!valid; }
function mark(){ dirty=true; $('dirty').textContent=t('draft'); preview(); $('raw').value=jsonText(); setValid(!raw.channelId||/^\d{17,20}$/.test(raw.channelId), t('invalidChannel')); $('visualControls').inert=false; updateStats(); }
function canLeave(){ return !dirty || confirm(t('discardDraft')); }

function field(parent,label,value,onchange,kind='text',opts={}){
  const l=el('label','',label); const n=el(kind==='textarea'?'textarea':'input');
  if(kind!=='textarea' && kind!=='select') n.type=kind;
  n.value=value??''; if(opts.max)n.maxLength=opts.max; if(opts.placeholder)n.placeholder=opts.placeholder;
  if(kind==='number'){n.min=opts.min??0;n.max=opts.max??16777215;}
  n.addEventListener('input',()=>{ onchange(n.value); mark(); });
  l.append(n); parent.append(l); return n;
}
function selectField(parent,label,value,onchange,items){
  const l=el('label','',label), s=el('select');
  for(const [val,text] of items){ const o=el('option'); o.value=val; o.textContent=text; if(val===value)o.selected=true; s.append(o); }
  s.addEventListener('change',()=>onchange(s.value));
  l.append(s); parent.append(l); return s;
}
function check(parent,label,val,fn){ const l=el('label','check'),n=el('input'); n.type='checkbox'; n.checked=!!val; n.onchange=()=>{ fn(n.checked); mark(); }; l.append(n,document.createTextNode(label)); parent.append(l); }
function action(parent,label,fn,cls=''){ const b=el('button',cls,label); b.type='button'; b.onclick=fn; parent.append(b); return b; }
function block(parent,title,remove,moveUp,moveDown){ const b=el('section','block'),h=el('div','heading'); h.append(el('h3','',title)); const buttons=el('div','actions'); if(moveUp)action(buttons,'↑',moveUp); if(moveDown)action(buttons,'↓',moveDown); if(remove)action(buttons,t('delete'),remove,'danger'); h.append(buttons); b.append(h); parent.append(b); return b; }
function change(fn){ fn(); render(); mark(); }
function reorder(arr,i,d){ const n=i+d; if(n<0||n>=arr.length)return; [arr[i],arr[n]]=[arr[n],arr[i]]; }
function optional(o,k,v){ if(v==='')delete o[k]; else o[k]=v; }
function color(parent,label,o,k){ field(parent,label,'#'+(Number(o[k]??0xc9aa68)&0xffffff).toString(16).padStart(6,'0'),v=>o[k]=parseInt(v.slice(1),16),'color'); }
function nestedField(parent,label,o,k,sub='url'){ field(parent,label,o[k]?.[sub]||'',v=>{ if(v){o[k]??={};o[k][sub]=v;} else if(o[k]){ delete o[k][sub]; if(!Object.keys(o[k]).length)delete o[k]; } }); }

function renderConfigControls(){
  const root=$('visualControls'); root.replaceChildren();
  const nameWrap=el('div','full'); field(nameWrap,t('cfgName'),filenameBase(),v=>{ templateName=v.trim(); current=templateName.replace(/\.json$/i,'')==='rules'?{key:'rules.json'}:null; $('raw').value=jsonText(); },'text',{max:45,placeholder:t('cfgNamePh')}); nameWrap.querySelector('input').id='key'; root.append(nameWrap);
  const channelWrap=el('div','full'); field(channelWrap,t('cfgChannel'),raw.channelId||'',v=>raw.channelId=v.trim(),'text',{max:20,placeholder:t('cfgChannelPh')}); channelWrap.querySelector('input').id='channel'; root.append(channelWrap);
  const capsWrap=el('div','full'); check(capsWrap,t('cfgCaps'),raw.smallCaps!==false,v=>raw.smallCaps=v); root.append(capsWrap);
  const formatWrap=el('div',''); const s=selectField(formatWrap,t('cfgFormat'),isV2()?'v2':'classic',value=>{
    const v=value==='v2'; if(v===isV2())return; if(!confirm(t('switchFormat'))){ s.value=isV2()?'v2':'classic'; return; }
    raw={channelId:raw.channelId||'',smallCaps:raw.smallCaps,flags:v?32768:0,content:'',embeds:v?[]:[{title:t('newEmbedTitle'),color:0xc9aa68,description:t('newEmbedDesc'),fields:[]}],components:v?[make(17)]:[]}; render(); mark();
  },[['classic',t('formatClassic')],['v2',t('formatV2')]]); s.id='format'; root.append(formatWrap);
}

function renderEmbed(parent,e,i){
  const b=block(parent,`${t('embed')} ${i+1}`,()=>change(()=>raw.embeds.splice(i,1)),()=>change(()=>reorder(raw.embeds,i,-1)),()=>change(()=>reorder(raw.embeds,i,1)));
  field(b,t('title'),e.title,v=>optional(e,'title',v),'text',{max:256});
  field(b,t('description'),e.description,v=>optional(e,'description',v),'textarea',{max:4096});
  color(b,t('sideColor'),e,'color');
  field(b,t('titleUrl'),e.url,v=>optional(e,'url',v));
  nestedField(b,t('authorName'),e,'author','name'); nestedField(b,t('authorIcon'),e,'author','icon_url'); nestedField(b,t('authorLink'),e,'author','url');
  nestedField(b,t('thumbnail'),e,'thumbnail'); nestedField(b,t('image'),e,'image'); nestedField(b,t('footerText'),e,'footer','text'); nestedField(b,t('footerIcon'),e,'footer','icon_url');
  field(b,t('isoDate'),e.timestamp,v=>optional(e,'timestamp',v),'text',{placeholder:t('isoPh')});
  const list=e.fields??=[];
  list.forEach((f,j)=>{ const n=block(b,`${t('field')} ${j+1}`,()=>change(()=>list.splice(j,1)),()=>change(()=>reorder(list,j,-1)),()=>change(()=>reorder(list,j,1))); field(n,t('name'),f.name,v=>f.name=v,'text',{max:256}); field(n,t('value'),f.value,v=>f.value=v,'textarea',{max:1024}); check(n,t('inline'),f.inline,v=>f.inline=v); });
  action(b,t('addField'),()=>change(()=>list.push({name:t('newFieldName'),value:t('newFieldValue'),inline:false})));
}
function make(type){ switch(type){ case 1:return{type,components:[make(2)]}; case 2:return{type,style:5,label:t('openLink'),url:'https://example.com/'}; case 9:return{type,components:[make(10)],accessory:make(11)}; case 10:return{type,content:t('newText')}; case 11:return{type,media:{url:'https://example.com/image.png'}}; case 12:return{type,items:[{media:{url:'https://example.com/image.png'}}]}; case 14:return{type,divider:true,spacing:1}; case 17:return{type,accent_color:0xc9aa68,components:[make(10)]}; } }
function addTypes(parent,arr,types){ const r=el('div','actions'); const map={1:'addLineButton',2:'addLinkButton',9:'addSection',10:'addText',11:'addThumb',12:'addGallery',14:'addDivider',17:'addContainer'}; for(const type of types)action(r,t(map[type]),()=>change(()=>arr.push(make(type)))); parent.append(r); }
function renderComponent(parent,c,i,arr){
  const labels=typeLabels(); const b=block(parent,labels[c.type]||`Componente ${c.type}`,()=>change(()=>arr.splice(i,1)),()=>change(()=>reorder(arr,i,-1)),()=>change(()=>reorder(arr,i,1)));
  if(c.type===17){ color(b,t('sideColor'),c,'accent_color'); const nest=el('div','nest'); b.append(nest); (c.components??[]).forEach((x,j)=>renderComponent(nest,x,j,c.components)); addTypes(nest,c.components,[10,14,12,9,1]); }
  else if(c.type===10) field(b,t('markdownText'),c.content,v=>c.content=v,'textarea',{max:4000});
  else if(c.type===14){ check(b,t('showLine'),c.divider!==false,v=>c.divider=v); check(b,t('largeSpacing'),c.spacing===2,v=>c.spacing=v?2:1); }
  else if(c.type===1){ (c.components??[]).forEach((x,j)=>renderComponent(b,x,j,c.components)); addTypes(b,c.components,[2]); }
  else if(c.type===2){ field(b,t('buttonLabel'),c.label,v=>c.label=v,'text',{max:80}); if(c.style===5)field(b,t('url'),c.url,v=>c.url=v); else b.append(el('p','muted',t('specialRulesOnly'))); }
  else if(c.type===12){ (c.items??=[]).forEach((item,j)=>{ const sub=block(b,`${t('galleryImage')} ${j+1}`,()=>change(()=>c.items.splice(j,1))); field(sub,t('url'),item.media?.url,v=>item.media={url:v}); field(sub,t('description'),item.description,v=>optional(item,'description',v)); check(sub,t('spoiler'),item.spoiler,v=>item.spoiler=v); }); action(b,t('addImage'),()=>change(()=>c.items.push({media:{url:'https://example.com/image.png'}}))); }
  else if(c.type===9){ (c.components??=[]).forEach((x,j)=>renderComponent(b,x,j,c.components)); addTypes(b,c.components,[10]); if(c.accessory?.type===2){ field(b,t('buttonButtonLabel'),c.accessory.label,v=>c.accessory.label=v); field(b,t('buttonButtonUrl'),c.accessory.url,v=>c.accessory.url=v); } else { field(b,t('thumbUrl'),c.accessory?.media?.url,v=>c.accessory={type:11,media:{url:v}}); } action(b,t('toggleAccessory'),()=>change(()=>c.accessory=make(c.accessory?.type===2?11:2))); }
  else b.append(el('p','muted',t('editInJson')));
}
function render(){
  renderConfigControls();
  const p=$('fields'); p.replaceChildren();
  if(!isV2()){
    const b=block(p,t('classicContent')); field(b,t('classicText'),raw.content,v=>raw.content=v,'textarea',{max:2000});
    (raw.embeds??[]).forEach((e,i)=>renderEmbed(p,e,i)); action(p,t('addEmbed'),()=>change(()=>raw.embeds.push({title:t('newEmbedTitle'),description:t('newEmbedDesc'),color:0xc9aa68,fields:[]})),'primary');
  }
  const b=block(p,isV2()?t('componentsBlocks'):t('buttons'));
  if(current?.key==='rules.json') b.append(el('p','muted',t('rulesLocked')));
  (raw.components??[]).forEach((c,i)=>renderComponent(b,c,i,raw.components));
  if(current?.key!=='rules.json') addTypes(b,raw.components,isV2()?[17,10,14,12,9,1]:[1]);
  preview(); updateStats();
}

function image(parent,url,cls=''){ try{ const u=new URL(url); if(!['http:','https:'].includes(u.protocol))return; const img=el('img',cls); img.src=u.href; img.alt=''; img.loading='lazy'; img.referrerPolicy='no-referrer'; parent.append(img);}catch{} }
const caps = s => { if(raw.smallCaps===false)return String(s??''); const map='ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'; return String(s??'').split(/(```[\s\S]*?```|`[^`\n]*`|https?:\/\/[^\s<>]+|<[^>\n]+>|\b[^\s@]+@[^\s@]+\.[^\s@]+|\/[a-z][a-z0-9_-]*(?=\s|$))/g).map((v,i)=>i%2?v:v.replace(/[A-Za-zÀ-ÖØ-öø-ÿ]/g,c=>{ const n=c.normalize('NFD'); return (map[n[0].toLowerCase().charCodeAt(0)-97]||n[0])+n.slice(1); })).join(''); };
function md(parent,s){ const txt=caps(s); for(const part of txt.split(/(\*\*[^*]+\*\*|`[^`\n]+`)/g)){ if(part.startsWith('**')&&part.endsWith('**')) parent.append(el('strong','',part.slice(2,-2))); else if(part.startsWith('`')&&part.endsWith('`')) parent.append(el('code','',part.slice(1,-1))); else parent.append(document.createTextNode(part)); } }
function prevComponent(p,c){ if(c.type===17){ const b=el('div','v2container'); b.style.borderLeftColor='#'+(Number(c.accent_color??0xc9aa68)&0xffffff).toString(16).padStart(6,'0'); p.append(b); (c.components||[]).forEach(x=>prevComponent(b,x)); }
 else if(c.type===10){ const b=el('div','v2text'); md(b,c.content); p.append(b); }
 else if(c.type===14){ p.append(el(c.divider===false?'div':'hr')); }
 else if(c.type===12){ const b=el('div','gallery'); (c.items||[]).forEach(x=>image(b,x.media?.url)); p.append(b); }
 else if(c.type===9){ const b=el('div','sectionpreview'); if(c.accessory?.type===11) image(b,c.accessory.media?.url,'thumb'); (c.components||[]).forEach(x=>prevComponent(b,x)); if(c.accessory?.type===2) prevComponent(b,c.accessory); p.append(b); }
 else if(c.type===1) (c.components||[]).forEach(x=>prevComponent(p,x)); else if(c.type===2) p.append(el('span','linkpreview',c.label||t('previewButton'))); }
function preview(){ const p=$('preview'); p.replaceChildren(); if(raw.content){ const n=el('div','message'); md(n,raw.content); p.append(n); }
  for(const e of raw.embeds||[]){ const b=el('div','embed'); b.style.borderLeftColor='#'+(Number(e.color??0x5865f2)&0xffffff).toString(16).padStart(6,'0'); if(e.thumbnail)image(b,e.thumbnail.url,'thumb'); if(e.author?.name){ const a=el('div','author'); image(a,e.author.icon_url); a.append(document.createTextNode(caps(e.author.name))); b.append(a);} if(e.title){ const n=el('h3'); md(n,e.title); b.append(n);} if(e.description){ const n=el('p'); md(n,e.description); b.append(n);} const fields=el('div','embedfields'); for(const f of e.fields||[]){ const n=el('div',f.inline?'inline':''); const h=el('b'); md(h,f.name); n.append(h); md(n,f.value); fields.append(n);} if((e.fields||[]).length) b.append(fields); if(e.image)image(b,e.image.url); if(e.footer||e.timestamp){ const n=el('div','footer'); if(e.footer)image(n,e.footer.icon_url); n.append(document.createTextNode(caps(e.footer?.text||'')+(e.timestamp?' · '+e.timestamp:''))); b.append(n);} p.append(b);} for(const c of raw.components||[])prevComponent(p,c); if(!p.children.length)p.append(el('p','muted',t('emptyPreview'))); }

function normalizeImport(input){
  let x=input; if(Array.isArray(x?.messages)){ if(x.messages.length!==1) throw Error(t('importOne')); x=x.messages[0]?.data||x.messages[0]; }
  const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
  if(!object(x)) throw Error(t('messageObject'));
  if(x.channelId!=null&&typeof x.channelId!=='string') throw Error(t('channelMustBeText'));
  if(x.channelId&&!/^\d{17,20}$/.test(x.channelId)) throw Error(t('channelMustBeId'));
  if(x.smallCaps!=null&&typeof x.smallCaps!=='boolean') throw Error(t('smallCapsBool'));
  if(x.content!=null&&typeof x.content!=='string') throw Error(t('contentText'));
  function list(v,label){ if(v==null)return []; if(!Array.isArray(v)||v.some(i=>!object(i))) throw Error(t('listObjects',label)); return v; }
  for(const e of list(x.embeds,'embeds')){ list(e.fields,'fields'); for(const key of ['author','footer','image','thumbnail']) if(e[key]!=null&&!object(e[key])) throw Error(t('objectMust',key)); }
  let count=0; function components(v,depth=0){ if(depth>10) throw Error(t('nestedTooDeep')); for(const c of list(v,'components')){ if(++count>200) throw Error(t('tooManyComponents')); if(c.components!=null) components(c.components,depth+1); if(c.accessory!=null){ if(!object(c.accessory)) throw Error(t('invalidAccessory')); components([c.accessory],depth+1);} list(c.items,'items'); } }
  components(x.components);
  return {...x,channelId:x.channelId||'',smallCaps:x.smallCaps??false,content:x.content??'',embeds:x.embeds??[],components:x.components??[]};
}

function filenameBase(){ return (($('key')?.value ?? templateName ?? t('defaultFile')).trim().replace(/\.json$/i,'').replace(/[^a-zA-Z0-9_-]/g,'-').slice(0,45)) || t('defaultFile'); }
function filename(){ return `${filenameBase()}.json`; }
function updateStats(){ $('statEmbeds').textContent = String((raw.embeds||[]).length); $('statComponents').textContent = String(countComponents(raw.components||[])); $('statFormat').textContent = isV2()?t('formatV2Stat'):t('formatClassicStat'); }
function countComponents(list){ let total=0; for(const c of list){ total++; if(Array.isArray(c.components)) total += countComponents(c.components); if(c.accessory && typeof c.accessory==='object') total += countComponents([c.accessory]); if(Array.isArray(c.items)) total += c.items.length; } return total; }
function updateStaticI18n(){ document.documentElement.lang = lang; document.querySelectorAll('[data-i18n]').forEach(node=>{ node.textContent=t(node.dataset.i18n); }); $('new').textContent=t('newMessage'); $('import').textContent=t('importJson'); document.title = `Corvelius · ${t('brandSubtitle')}`; document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang)); }
function updateControls(){ templateName = filenameBase(); current = filename()==='rules.json'?{key:'rules.json'}:null; render(); }
function load(data,name=t('defaultFile')){ raw=normalizeImport(data); templateName=name; current = templateName.replace(/\.json$/i,'')==='rules'?{key:'rules.json'}:null; dirty=false; updateStaticI18n(); render(); $('raw').value=jsonText(); setValid(true); $('dirty').textContent=''; if($('key')) $('key').value=templateName; updateStats(); }
function exportText(){ if(!rawValid) throw Error(t('fixBeforeFormatting')); normalizeImport(raw); const text=jsonText(); $('raw').value=text; return text; }
function switchLanguage(next){ lang=next; localStorage.setItem('corvelius-editor-lang',lang); const keepName=filenameBase(); templateName=keepName; updateStaticI18n(); render(); if($('key')) $('key').value = keepName; $('raw').value = jsonText(); setValid(rawValid,$('jsonStatus').textContent); updateStats(); }

$('new').onclick=()=>{ if(canLeave()) load(empty(), t('defaultFile')); };
$('formatJson').onclick=()=>{ if(rawValid){ $('raw').value=jsonText(); notify(t('formatted')); } else notify(t('fixBeforeFormatting'),true); };
$('import').onclick=()=>{ if(canLeave()) $('importFile').click(); };
$('importFile').onchange=async()=>{ try{ const file=$('importFile').files[0]; if(!file)return; if(file.size>131072) throw Error(t('fileTooLarge')); const data=normalizeImport(JSON.parse((await file.text()).replace(/^\uFEFF/,''))); load(data,file.name.replace(/\.json$/i,'')); dirty=true; notify(t('imported')); } catch(e){ notify(e.message,true); } finally{ $('importFile').value=''; } };
$('copy').onclick=async()=>{ try{ const text=exportText(); try{ await navigator.clipboard.writeText(text); } catch { const ta=$('raw'); ta.value=text; ta.focus(); ta.select(); if(!document.execCommand('copy')) throw Error(t('copyFailed')); } notify(t('copied')); } catch(e){ notify(e.message,true); } };
$('export').onclick=()=>{ try{ const a=el('a'),u=URL.createObjectURL(new Blob([exportText()],{type:'application/json'})); a.href=u; a.download=filename(); document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),1000); notify(t('exported')); } catch(e){ notify(e.message,true); } };
$('raw').oninput=()=>{ dirty=true; $('dirty').textContent=t('draft'); try{ const value=$('raw').value; if(value.length>131072) throw Error(t('jsonTooLarge')); raw=normalizeImport(JSON.parse(value)); updateControls(); setValid(true); } catch(e){ setValid(false, `${t('invalidJson')}${e.message}`); } };
$('raw').addEventListener('blur',()=>{ if(rawValid) $('raw').value=jsonText(); });
window.addEventListener('beforeunload',e=>{ if(dirty){ e.preventDefault(); e.returnValue=''; } });
document.querySelectorAll('.lang-btn').forEach(btn=>btn.addEventListener('click',()=>switchLanguage(btn.dataset.lang)));

updateStaticI18n();
load(empty(), t('defaultFile'));
