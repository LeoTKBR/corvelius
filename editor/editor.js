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

Object.assign(I18N['pt-BR'], {
  tabConfig:'Configuração',tabText:'Texto',tabEmbeds:'Embeds',tabComponents:'Componentes',tabBlocks:'Blocos',tabPresets:'Modelos',openPresets:'✦ Modelos prontos',
  lightTheme:'☀ Tema claro',darkTheme:'☾ Tema escuro',libraryIntro:'Adicione blocos à composição atual. Escolha o destino para os blocos V2.',presetIntro:'Escolha um modelo completo para iniciar. Você poderá editar todos os textos e cores depois.',
  applyPreset:'Usar modelo',downloadExample:'Baixar exemplo',replacePreset:'Substituir a mensagem atual pelo modelo selecionado?',presetApplied:'Modelo carregado.',blockAdded:'Bloco adicionado.',
  classicOnly:'Disponível apenas em embeds clássicos. Altere o formato em Configuração.',v2Only:'Disponível apenas em Components V2. Altere o formato em Configuração.',
  noEmbeds:'Ainda não há embeds.',noComponents:'Ainda não há componentes.',selectTarget:'Inserir em',rootTarget:'Mensagem (nível principal)',containerTarget:'Container',
  addBlock:'Adicionar',blockInfo:'Bloco de informações',blockNotice:'Aviso',blockCTA:'Chamada para ação',blockFields:'Campos em linha',blockText:'Texto formatado',blockHeader:'Cabeçalho',blockGallery:'Galeria de imagens',blockSection:'Seção com miniatura',blockContainer:'Container decorativo',blockDivider:'Separador',blockLinks:'Botões de links',
  blockInfoDesc:'Embed com título, descrição e rodapé.',blockNoticeDesc:'Destaque um aviso importante.',blockCTADesc:'Embed de convite com link no título.',blockFieldsDesc:'Três campos compactos lado a lado.',blockTextDesc:'Texto Markdown independente.',blockHeaderDesc:'Título Markdown para organizar a mensagem.',blockGalleryDesc:'Uma imagem com URL editável.',blockSectionDesc:'Texto e miniatura lateral.',blockContainerDesc:'Caixa com cor, texto e separador.',blockDividerDesc:'Linha para separar informações.',blockLinksDesc:'Uma linha com botão de URL.',
  presetRules:'Regras',presetRulesDesc:'Exemplo de regras da comunidade, com aceite do Corvelius.',presetAnn:'Anúncio',presetAnnDesc:'Comunicado de atualização ou novidade.',presetWelcome:'Boas-vindas',presetWelcomeDesc:'Recepção estática para novos membros.',presetEvent:'Evento',presetEventDesc:'Convite com data, local e detalhes.',presetMaintenance:'Manutenção',presetMaintenanceDesc:'Aviso de indisponibilidade programada.',presetSupport:'Suporte',presetSupportDesc:'Orientações de atendimento em Components V2.',
  rulesNote:'O botão de aceite funciona apenas no template rules.json do módulo Messages, com cargo configurado. Não substitua suas regras atuais sem revisar.',welcomeNote:'Este exemplo é uma mensagem estática do módulo Messages, não o cartão animado do módulo Welcome.',
  invalidDraft:'Corrija o JSON antes de modificar visualmente a mensagem.',limitReached:'Limite de blocos atingido. Remova um item antes de adicionar outro.',
  authorGroup:'Autor',bodyGroup:'Corpo',imagesGroup:'Imagens',footerGroup:'Rodapé',fieldsGroup:'Campos',duplicate:'Duplicar',collapse:'Recolher',expand:'Expandir',
  previewDark:'Prévia escura',previewLight:'Prévia clara',botRuleButton:'Aceite das regras',blockUnavailable:'Incompatível com o formato atual.',exampleFile:'Exemplo JSON',componentUnknown:'Componente',
  formatHelp:'O formato V2 não aceita texto externo nem embeds clássicos.',
  buttonStyle:'Estilo',buttonDisabled:'Desativado',buttonEmoji:'Emoji Unicode (visual)',buttonRule:'Aceite de regras (reservado)',buttonLink:'Link',
  validationHint:'A validação final é feita pelo bot e pelo Discord.'
});
Object.assign(I18N.en, {
  tabConfig:'Settings',tabText:'Text',tabEmbeds:'Embeds',tabComponents:'Components',tabBlocks:'Blocks',tabPresets:'Presets',openPresets:'✦ Ready-made presets',
  lightTheme:'☀ Light theme',darkTheme:'☾ Dark theme',libraryIntro:'Add reusable blocks to the current composition. Choose a destination for V2 blocks.',presetIntro:'Choose a complete starting template. All text and colors remain editable.',
  applyPreset:'Use preset',downloadExample:'Download example',replacePreset:'Replace the current message with this preset?',presetApplied:'Preset loaded.',blockAdded:'Block added.',
  classicOnly:'Available only with classic embeds. Change the format in Settings.',v2Only:'Available only with Components V2. Change the format in Settings.',
  noEmbeds:'No embeds yet.',noComponents:'No components yet.',selectTarget:'Insert into',rootTarget:'Message (top level)',containerTarget:'Container',
  addBlock:'Add',blockInfo:'Information block',blockNotice:'Notice',blockCTA:'Call to action',blockFields:'Inline fields',blockText:'Formatted text',blockHeader:'Heading',blockGallery:'Image gallery',blockSection:'Thumbnail section',blockContainer:'Decorative container',blockDivider:'Divider',blockLinks:'Link buttons',
  blockInfoDesc:'Embed with a title, description and footer.',blockNoticeDesc:'Highlight an important notice.',blockCTADesc:'Invitation embed with a linked title.',blockFieldsDesc:'Three compact fields side by side.',blockTextDesc:'Standalone Markdown text.',blockHeaderDesc:'Markdown heading to organize your message.',blockGalleryDesc:'An image with an editable URL.',blockSectionDesc:'Text with a side thumbnail.',blockContainerDesc:'A colored box with text and divider.',blockDividerDesc:'A line to separate information.',blockLinksDesc:'A row with a URL button.',
  presetRules:'Rules',presetRulesDesc:'Sample community rules with Corvelius acceptance.',presetAnn:'Announcement',presetAnnDesc:'Update or news announcement.',presetWelcome:'Welcome',presetWelcomeDesc:'Static greeting for new members.',presetEvent:'Event',presetEventDesc:'Invitation with date, location and details.',presetMaintenance:'Maintenance',presetMaintenanceDesc:'Scheduled downtime notice.',presetSupport:'Support',presetSupportDesc:'Support instructions using Components V2.',
  rulesNote:'The acceptance button only works in the Messages rules.json template with a configured role. Review before replacing existing rules.',welcomeNote:'This is a static Messages template, not the animated Welcome module card.',
  invalidDraft:'Fix the JSON before making visual changes.',limitReached:'Block limit reached. Remove an item before adding another.',
  authorGroup:'Author',bodyGroup:'Body',imagesGroup:'Images',footerGroup:'Footer',fieldsGroup:'Fields',duplicate:'Duplicate',collapse:'Collapse',expand:'Expand',
  previewDark:'Dark preview',previewLight:'Light preview',botRuleButton:'Rules acceptance',blockUnavailable:'Not compatible with the current format.',exampleFile:'JSON example',componentUnknown:'Component',
  formatHelp:'V2 does not allow external text or classic embeds.',
  buttonStyle:'Style',buttonDisabled:'Disabled',buttonEmoji:'Unicode emoji (visual)',buttonRule:'Rules acceptance (reserved)',buttonLink:'Link',validationHint:'Final validation is performed by the bot and Discord.'
});
Object.assign(I18N['pt-BR'],{studioTitle:'Estúdio de mensagens',studioIntro:'Crie, personalize e exporte mensagens para o Discord.',expandAll:'Expandir tudo',collapseAll:'Recolher tudo',duplicate:'Duplicar',up:'Mover para cima',down:'Mover para baixo',authorGroup:'Autor',bodyGroup:'Corpo',imagesGroup:'Imagens',footerGroup:'Rodapé e data',fieldsGroup:'Campos',clearEmbeds:'Limpar embeds',clearFields:'Limpar campos',clearComponents:'Limpar componentes',confirmClear:'Remover todos os itens desta seção?',bold:'Negrito',italic:'Itálico',underline:'Sublinhado',strike:'Tachado',code:'Código',bullet:'Lista',quote:'Citação',embedChars:'caracteres de embeds',copyItem:'Duplicar item',clearText:'Limpar texto',hexColor:'Cor HEX',clearButtons:'Limpar botões',clearImages:'Limpar imagens'});
Object.assign(I18N.en,{studioTitle:'Message studio',studioIntro:'Create, customize and export Discord messages.',expandAll:'Expand all',collapseAll:'Collapse all',duplicate:'Duplicate',up:'Move up',down:'Move down',authorGroup:'Author',bodyGroup:'Body',imagesGroup:'Images',footerGroup:'Footer and date',fieldsGroup:'Fields',clearEmbeds:'Clear embeds',clearFields:'Clear fields',clearComponents:'Clear components',confirmClear:'Remove all items in this section?',bold:'Bold',italic:'Italic',underline:'Underline',strike:'Strikethrough',code:'Code',bullet:'List',quote:'Quote',embedChars:'embed characters',copyItem:'Duplicate item',clearText:'Clear text',hexColor:'HEX color',clearButtons:'Clear buttons',clearImages:'Clear images'});
const expanded=new WeakMap(), groupKeys=new WeakMap();
function groupKey(obj,k){let map=groupKeys.get(obj);if(!map){map=new Map();groupKeys.set(obj,map);}if(!map.has(k))map.set(k,{});return map.get(k);}
function iconButton(parent,txt,label,fn,cls=''){const b=action(parent,txt,fn,cls);b.title=label;b.setAttribute('aria-label',label);b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();});return b;}
function duplicateItem(arr,i,max,component=false){if(arr.length>=max||(component&&countComponents(raw.components)+countComponents([arr[i]])>40)){notify(t('limitReached'),true);return;}change(()=>{const copy=JSON.parse(JSON.stringify(arr[i]));arr.splice(i+1,0,copy);expanded.set(copy,true);});}
function clearList(arr){if(arr.length&&confirm(t('confirmClear')))change(()=>arr.splice(0,arr.length));}
const storage={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};

let lang = storage.get('corvelius-editor-lang') === 'en' ? 'en' : 'pt-BR';
let theme = storage.get('corvelius-editor-theme') === 'light' ? 'light' : 'dark';
let activeTab='config', targetIndex=-1;
const tabItems=[['config','tabConfig','⚙'],['text','tabText','≡'],['embeds','tabEmbeds','▣'],['components','tabComponents','◇'],['blocks','tabBlocks','⊞'],['presets','tabPresets','✦']];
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
  const l=el('label'); const caption=el('span','field-caption',label);l.append(caption);
  const n=el(kind==='textarea'?'textarea':'input');if(kind!=='textarea')n.type=kind;
  n.value=value??'';if(opts.max)n.maxLength=opts.max;if(opts.placeholder)n.placeholder=opts.placeholder;
  if(kind==='number'){n.min=opts.min??0;n.max=opts.max??16777215;}
  let count;if(opts.max&&['text','textarea'].includes(kind)){count=el('span','char-count');caption.append(count);}
  const sync=()=>{if(count)count.textContent=n.value.length+' / '+opts.max;};sync();
  const changed=()=>{onchange(n.value);sync();mark();};n.addEventListener('input',changed);
  if(kind==='textarea'){
    const bar=el('span','field-tools');
    for(const [label,symbol,a,z] of [['bold','B','**','**'],['italic','I','*','*'],['underline','U','__','__'],['strike','S','~~','~~'],['code','<>','`','`'],['bullet','•','- ',''],['quote','❯','> ','']]){
      const b=action(bar,symbol,()=>{const x=n.selectionStart,y=n.selectionEnd;const selected=n.value.slice(x,y);const insert=a+selected+z;if(opts.max&&n.value.length-y+x+insert.length>opts.max)return;n.setRangeText(insert,x,y,'end');n.focus();n.setSelectionRange(x+a.length,x+a.length+selected.length);changed();});b.title=t(label);b.setAttribute('aria-label',t(label));b.addEventListener('mousedown',e=>e.preventDefault());
    }l.append(bar);
  }
  l.append(n);parent.append(l);return n;
}
function selectField(parent,label,value,onchange,items){
  const l=el('label','',label), s=el('select');
  for(const [val,text] of items){ const o=el('option'); o.value=val; o.textContent=text; if(val===value)o.selected=true; s.append(o); }
  s.addEventListener('change',()=>onchange(s.value));
  l.append(s); parent.append(l); return s;
}
function check(parent,label,val,fn){ const l=el('label','check'),n=el('input'); n.type='checkbox'; n.checked=!!val; n.onchange=()=>{ fn(n.checked); mark(); }; l.append(n,document.createTextNode(label)); parent.append(l); }
function action(parent,label,fn,cls=''){ const b=el('button',cls,label); b.type='button'; b.onclick=fn; parent.append(b); return b; }
function block(parent,title,remove,moveUp,moveDown,opts={}){
 const outer=el('details','block '+(opts.cls||'')),head=el('summary'),h=el('h3','',title),buttons=el('span','actions');
 outer.open=opts.key&&expanded.has(opts.key)?expanded.get(opts.key):opts.open!==false;
 if(opts.key)outer.addEventListener('toggle',()=>expanded.set(opts.key,outer.open));
 head.append(h);if(moveUp)iconButton(buttons,'↑',t('up'),moveUp);if(moveDown)iconButton(buttons,'↓',t('down'),moveDown);if(opts.duplicate)iconButton(buttons,'⧉',t('duplicate'),opts.duplicate);if(remove)iconButton(buttons,'×',t('delete'),remove,'danger');head.append(buttons);
 const body=el('div','block-body');outer.append(head,body);parent.append(outer);return body;
}
function group(parent,obj,k,title,open=false){return block(parent,title,null,null,null,{key:groupKey(obj,k),open,cls:'group-card'});}
function change(fn){ fn(); render(); mark(); }
function reorder(arr,i,d){ const n=i+d; if(n<0||n>=arr.length)return; [arr[i],arr[n]]=[arr[n],arr[i]]; }
function optional(o,k,v){ if(v==='')delete o[k]; else o[k]=v; }
function color(parent,label,o,k){const row=el('div','color-inputs');parent.append(row);const hex=()=> '#'+(Number(o[k]??0xc9aa68)&0xffffff).toString(16).padStart(6,'0');let picker,code;const paint=()=>{const e=row.closest('.embed-editor');if(e)e.style.borderLeftColor=hex();};picker=field(row,label,hex(),v=>{o[k]=parseInt(v.slice(1),16);if(code)code.value=hex();paint();},'color');code=field(row,t('hexColor'),hex(),v=>{if(/^#?[0-9a-f]{6}$/i.test(v)){o[k]=parseInt(v.replace('#',''),16);picker.value=hex();paint();code.setAttribute('aria-invalid','false');}else code.setAttribute('aria-invalid','true');},'text',{max:7});code.addEventListener('blur',()=>{code.value=hex();code.setAttribute('aria-invalid','false');});}
function nestedField(parent,label,o,k,sub='url'){ field(parent,label,o[k]?.[sub]||'',v=>{ if(v){o[k]??={};o[k][sub]=v;} else if(o[k]){ delete o[k][sub]; if(!Object.keys(o[k]).length)delete o[k]; } }); }

function renderConfigControls(){
  const root=$('visualControls'); root.replaceChildren();
  const nameWrap=el('div','full'); field(nameWrap,t('cfgName'),filenameBase(),v=>{ templateName=v; current=filename()==='rules.json'?{key:'rules.json'}:null; },'text',{max:45,placeholder:t('cfgNamePh')}); nameWrap.querySelector('input').id='key'; root.append(nameWrap);
  const channelWrap=el('div','full'); field(channelWrap,t('cfgChannel'),raw.channelId||'',v=>raw.channelId=v.trim(),'text',{max:20,placeholder:t('cfgChannelPh')}); channelWrap.querySelector('input').id='channel'; root.append(channelWrap);
  const capsWrap=el('div','full'); check(capsWrap,t('cfgCaps'),raw.smallCaps!==false,v=>raw.smallCaps=v); root.append(capsWrap);
  const formatWrap=el('div',''); const s=selectField(formatWrap,t('cfgFormat'),isV2()?'v2':'classic',value=>{
    const v=value==='v2'; if(v===isV2())return; if(v && filename()==='rules.json'){notify(t('rulesNote'),true); s.value='classic';return;} if(!confirm(t('switchFormat'))){ s.value=isV2()?'v2':'classic'; return; }
    raw={channelId:raw.channelId||'',smallCaps:raw.smallCaps,flags:v?32768:0,content:'',embeds:v?[]:[{title:t('newEmbedTitle'),color:0xc9aa68,description:t('newEmbedDesc'),fields:[]}],components:v?[make(17)]:[]}; render(); mark();
  },[['classic',t('formatClassic')],['v2',t('formatV2')]]); s.id='format'; root.append(formatWrap);
}

function renderEmbed(parent,e,i){
 const heading=()=>`${t('embed')} ${i+1}${e.title?' · '+String(e.title).slice(0,80):''}`;const b=block(parent,heading(),()=>change(()=>raw.embeds.splice(i,1)),i?()=>change(()=>reorder(raw.embeds,i,-1)):null,i<raw.embeds.length-1?()=>change(()=>reorder(raw.embeds,i,1)):null,{key:e,open:i===0,cls:'embed-editor',duplicate:()=>duplicateItem(raw.embeds,i,10)});
 b.parentElement.style.borderLeftColor='#'+(Number(e.color??0xc9aa68)&0xffffff).toString(16).padStart(6,'0');
 const a=group(b,e,'author',t('authorGroup'));nestedField(a,t('authorName'),e,'author','name');nestedField(a,t('authorLink'),e,'author','url');nestedField(a,t('authorIcon'),e,'author','icon_url');
 const body=group(b,e,'body',t('bodyGroup'),true);field(body,t('title'),e.title,v=>{optional(e,'title',v);b.parentElement.querySelector('summary h3').textContent=heading();},'text',{max:256});field(body,t('description'),e.description,v=>optional(e,'description',v),'textarea',{max:4096});const r=el('div','field-row');body.append(r);field(r,t('titleUrl'),e.url,v=>optional(e,'url',v));color(r,t('sideColor'),e,'color');
 const images=group(b,e,'images',t('imagesGroup'));nestedField(images,t('image'),e,'image');nestedField(images,t('thumbnail'),e,'thumbnail');
 const footer=group(b,e,'footer',t('footerGroup'));nestedField(footer,t('footerText'),e,'footer','text');nestedField(footer,t('footerIcon'),e,'footer','icon_url');field(footer,t('isoDate'),e.timestamp,v=>optional(e,'timestamp',v),'text',{placeholder:t('isoPh')});
 const list=e.fields??=[],fgroup=group(b,e,'fields',`${t('fieldsGroup')} · ${list.length}/25`);
 list.forEach((f,j)=>{const n=block(fgroup,`${t('field')} ${j+1}${f.name?' · '+String(f.name).slice(0,70):''}`,()=>change(()=>list.splice(j,1)),j?()=>change(()=>reorder(list,j,-1)):null,j<list.length-1?()=>change(()=>reorder(list,j,1)):null,{key:f,open:false,duplicate:()=>duplicateItem(list,j,25)});field(n,t('name'),f.name,v=>f.name=v,'text',{max:256});field(n,t('value'),f.value,v=>f.value=v,'textarea',{max:1024});check(n,t('inline'),f.inline,v=>f.inline=v);});
 const actions=el('div','collection-actions');fgroup.append(actions);const add=action(actions,t('addField'),()=>change(()=>{const f={name:t('newFieldName'),value:t('newFieldValue'),inline:false};list.push(f);expanded.set(f,true);}));add.disabled=list.length>=25;action(actions,t('clearFields'),()=>clearList(list),'danger').disabled=!list.length;
}
function make(type){ switch(type){ case 1:return{type,components:[make(2)]}; case 2:return{type,style:5,label:t('openLink'),url:'https://example.com/'}; case 9:return{type,components:[make(10)],accessory:make(11)}; case 10:return{type,content:t('newText')}; case 11:return{type,media:{url:'https://example.com/image.png'}}; case 12:return{type,items:[{media:{url:'https://example.com/image.png'}}]}; case 14:return{type,divider:true,spacing:1}; case 17:return{type,accent_color:0xc9aa68,components:[make(10)]}; } }
function addTypes(parent,arr,types){ const r=el('div','actions'); const map={1:'addLineButton',2:'addLinkButton',9:'addSection',10:'addText',11:'addThumb',12:'addGallery',14:'addDivider',17:'addContainer'}; const max=arr===raw.components?(isV2()?40:5):types.length===1&&types[0]===2?5:types.length===1&&types[0]===10?3:10;for(const type of types){const item=make(type);const b=action(r,t(map[type]),()=>change(()=>arr.push(make(type))));b.disabled=arr.length>=max||countComponents(raw.components)+countComponents([item])>40;} parent.append(r); }
function renderComponent(parent,c,i,arr){
  const labels=typeLabels(), max=arr===raw.components?(isV2()?40:5):c.type===2?5:c.type===10&&arr.every(x=>x.type===10)?3:10; const b=block(parent,(labels[c.type]||`${t('componentUnknown')} ${c.type}`)+(c.label?' · '+c.label:''),()=>change(()=>arr.splice(i,1)),i?()=>change(()=>reorder(arr,i,-1)):null,i<arr.length-1?()=>change(()=>reorder(arr,i,1)):null,{key:c,open:i===0,duplicate:filename()==='rules.json'?null:()=>duplicateItem(arr,i,max,true)});
  if(c.type===17){ color(b,t('sideColor'),c,'accent_color'); const nest=el('div','nest'); b.append(nest); (c.components??[]).forEach((x,j)=>renderComponent(nest,x,j,c.components)); addTypes(nest,c.components,[10,14,12,9,1]); }
  else if(c.type===10) field(b,t('markdownText'),c.content,v=>c.content=v,'textarea',{max:4000});
  else if(c.type===14){ check(b,t('showLine'),c.divider!==false,v=>c.divider=v); check(b,t('largeSpacing'),c.spacing===2,v=>c.spacing=v?2:1); }
  else if(c.type===1){ (c.components??[]).forEach((x,j)=>renderComponent(b,x,j,c.components)); addTypes(b,c.components,[2]);if(filename()!=='rules.json')action(b,t('clearButtons'),()=>clearList(c.components),'danger').disabled=!c.components.length; }
  else if(c.type===2){ field(b,t('buttonLabel'),c.label,v=>c.label=v,'text',{max:80}); if(c.style===5){field(b,t('url'),c.url,v=>c.url=v);field(b,t('buttonEmoji'),c.emoji?.name,v=>{if(v)c.emoji={name:v};else delete c.emoji;});check(b,t('buttonDisabled'),c.disabled,v=>c.disabled=v);}else{b.append(el('p','muted',t('specialRulesOnly')));if(filename()==='rules.json')field(b,t('buttonEmoji'),c.emoji?.name,v=>{if(v)c.emoji={name:v};else delete c.emoji;});} }
  else if(c.type===12){ (c.items??=[]).forEach((item,j)=>{ const sub=block(b,`${t('galleryImage')} ${j+1}`,()=>change(()=>c.items.splice(j,1)),j?()=>change(()=>reorder(c.items,j,-1)):null,j<c.items.length-1?()=>change(()=>reorder(c.items,j,1)):null,{key:item,open:false,duplicate:()=>duplicateItem(c.items,j,10)}); field(sub,t('url'),item.media?.url,v=>item.media={url:v}); field(sub,t('description'),item.description,v=>optional(item,'description',v)); check(sub,t('spoiler'),item.spoiler,v=>item.spoiler=v); }); const add=action(b,t('addImage'),()=>change(()=>c.items.push({media:{url:'https://example.com/image.png'}})));add.disabled=c.items.length>=10;action(b,t('clearImages'),()=>clearList(c.items),'danger').disabled=!c.items.length; }
  else if(c.type===9){ (c.components??=[]).forEach((x,j)=>renderComponent(b,x,j,c.components)); addTypes(b,c.components,[10]); if(c.accessory?.type===2){ field(b,t('buttonButtonLabel'),c.accessory.label,v=>c.accessory.label=v); field(b,t('buttonButtonUrl'),c.accessory.url,v=>c.accessory.url=v); } else { field(b,t('thumbUrl'),c.accessory?.media?.url,v=>c.accessory={type:11,media:{url:v}}); } action(b,t('toggleAccessory'),()=>change(()=>c.accessory=make(c.accessory?.type===2?11:2))); }
  else b.append(el('p','muted',t('editInJson')));
}
const local=(pt,en)=>lang==='en'?en:pt;
const classic=(title,description,color=0xc9aa68,extra={})=>({channelId:'',smallCaps:false,content:'',embeds:[{title,description,color,...extra}],components:[]});
const presets=[
 {id:'rules',name:'presetRules',desc:'presetRulesDesc',icon:'⚖',file:'rules',note:'rulesNote',make:()=>({...classic(local('《 REGRAS DA COMUNIDADE 》','《 COMMUNITY RULES 》'),local('**1. Respeite todos os membros.** Não pratique assédio ou discriminação.\n**2. Evite spam e publicidade não autorizada.**\n**3. Use os canais apropriados.**\n**4. Proteja suas informações pessoais.**\n\nAo permanecer no servidor, respeite as orientações da equipe.','**1. Respect all members.** No harassment or discrimination.\n**2. Avoid spam and unauthorized advertising.**\n**3. Use the appropriate channels.**\n**4. Protect your personal information.**\n\nFollow staff instructions while using the server.'),0x1cb8ff,{footer:{text:local('Equipe da comunidade','Community team')}}),components:[{type:1,components:[{type:2,style:3,label:local('Aceitar','Accept'),emoji:{name:'✅'},custom_id:'tdt:rules:accept:v1'}]}]})},
 {id:'announcement',name:'presetAnn',desc:'presetAnnDesc',icon:'✧',file:'anuncio',make:()=>classic(local('✦ Novidades da comunidade','✦ Community news'),local('Uma nova atualização chegou!\n\n**O que mudou**\n• Novos recursos\n• Melhorias de qualidade\n• Correções gerais\n\nConfira os canais oficiais para mais informações.','A new update has arrived!\n\n**What changed**\n• New features\n• Quality improvements\n• General fixes\n\nCheck the official channels for more information.'),0xc9aa68,{footer:{text:'Corvelius'}})},
 {id:'welcome',name:'presetWelcome',desc:'presetWelcomeDesc',icon:'✷',file:'boas-vindas',note:'welcomeNote',make:()=>classic(local('✦ Bem-vindo(a)!','✦ Welcome!'),local('Sua jornada começa aqui.\n\nLeia as regras, conheça a comunidade e escolha seus canais favoritos. A equipe está à disposição para ajudar.','Your journey begins here.\n\nRead the rules, meet the community and explore your favorite channels. The team is here to help.'),0xc9aa68,{fields:[{name:local('Primeiros passos','First steps'),value:local('Leia as regras e apresente-se.','Read the rules and introduce yourself.'),inline:false}],footer:{text:'Travessa do Tranco'}})},
 {id:'event',name:'presetEvent',desc:'presetEventDesc',icon:'☽',file:'evento',make:()=>classic(local('✦ Evento mágico','✦ Magical event'),local('Prepare-se para uma nova aventura!','Prepare for a new adventure!'),0x8267b9,{fields:[{name:local('Data','Date'),value:local('A definir','To be announced'),inline:true},{name:local('Local','Location'),value:local('Canal do evento','Event channel'),inline:true},{name:local('Participação','Participation'),value:local('Confira os detalhes com a equipe.','Check the details with staff.'),inline:false}]})},
 {id:'maintenance',name:'presetMaintenance',desc:'presetMaintenanceDesc',icon:'⚒',file:'manutencao',make:()=>classic(local('⚠ Manutenção programada','⚠ Scheduled maintenance'),local('O serviço ficará temporariamente indisponível.\n\n**Previsão:** a definir.\nAgradecemos a compreensão.','The service will be temporarily unavailable.\n\n**Estimated time:** to be announced.\nThank you for your patience.'),0xe0a04e)},
 {id:'support',name:'presetSupport',desc:'presetSupportDesc',icon:'◇',file:'suporte',make:()=>({channelId:'',smallCaps:false,flags:32768,content:'',embeds:[],components:[{type:17,accent_color:0xc9aa68,components:[{type:10,content:local('## ✦ Central de atendimento','## ✦ Support center')},{type:14,divider:true,spacing:1},{type:10,content:local('**Como receber ajuda**\nDescreva sua dúvida ou problema no canal de suporte. Nunca compartilhe senhas ou credenciais.','**How to get help**\nDescribe your question or problem in the support channel. Never share passwords or credentials.')},{type:14,divider:true,spacing:1},{type:10,content:local('-# Equipe de atendimento','-# Support team')}]}]})}
];
const exampleName=p=>lang==='en'&&p.id!=='rules'?p.id:p.file;
function downloadData(data,name){const a=el('a'),u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}));a.href=u;a.download=name+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);}
function loadPreset(p){if(dirty&&!confirm(t('replacePreset')))return;load(p.make(),exampleName(p),p.id==='support'?'components':'embeds');dirty=true;$('dirty').textContent=t('draft');notify(t('presetApplied'));}
function renderPresets(parent){parent.append(el('p','muted library-intro',t('presetIntro')));const grid=el('div','library-grid');for(const p of presets){const card=el('article','library-card');card.append(el('span','library-icon',p.icon),el('h3','',t(p.name)),el('p','muted',t(p.desc)));const pill=el('span','format-chip',p.id==='support'?'Components V2':'Embed V1');card.append(pill);if(p.note)card.append(el('p','library-note',t(p.note)));const row=el('div','library-actions');action(row,t('applyPreset'),()=>loadPreset(p),'primary');action(row,t('downloadExample'),()=>downloadData(p.make(),exampleName(p)));card.append(row);grid.append(card);}parent.append(grid);}
const blocks=[
 {id:'info',name:'blockInfo',desc:'blockInfoDesc',icon:'▣',mode:'classic',make:()=>({title:local('Informações','Information'),description:local('Adicione os detalhes aqui.','Add your details here.'),color:0xc9aa68,footer:{text:'Corvelius'}})},
 {id:'notice',name:'blockNotice',desc:'blockNoticeDesc',icon:'⚠',mode:'classic',make:()=>({title:local('Aviso importante','Important notice'),description:local('Descreva o aviso.','Describe the notice.'),color:0xe0a04e})},
 {id:'cta',name:'blockCTA',desc:'blockCTADesc',icon:'↗',mode:'classic',make:()=>({title:local('Saiba mais','Learn more'),description:local('Acesse o link para mais detalhes.','Visit the link for more details.'),url:'https://example.com/',color:0x5865f2})},
 {id:'fields',name:'blockFields',desc:'blockFieldsDesc',icon:'▦',mode:'classic',make:()=>({title:local('Resumo','Summary'),color:0xc9aa68,fields:[1,2,3].map(n=>({name:local('Campo ','Field ')+n,value:local('Valor','Value'),inline:true}))})},
 {id:'links',name:'blockLinks',desc:'blockLinksDesc',icon:'↗',mode:'both',make:()=>make(1)},
 {id:'text',name:'blockText',desc:'blockTextDesc',icon:'≡',mode:'v2',make:()=>make(10)},
 {id:'heading',name:'blockHeader',desc:'blockHeaderDesc',icon:'H',mode:'v2',make:()=>({type:10,content:local('## ✦ Novo título','## ✦ New heading')})},
 {id:'divider',name:'blockDivider',desc:'blockDividerDesc',icon:'—',mode:'v2',make:()=>make(14)},
 {id:'gallery',name:'blockGallery',desc:'blockGalleryDesc',icon:'▧',mode:'v2',make:()=>make(12)},
 {id:'section',name:'blockSection',desc:'blockSectionDesc',icon:'◧',mode:'v2',make:()=>make(9)},
 {id:'container',name:'blockContainer',desc:'blockContainerDesc',icon:'◇',mode:'v2',make:()=>({type:17,accent_color:0xc9aa68,components:[{type:10,content:local('## ✦ Novo container','## ✦ New container')},make(14),make(10)]})}
];
function blockAllowed(b){return (b.mode==='both'||b.mode===(isV2()?'v2':'classic'))&&!(b.id==='links'&&filename()==='rules.json')&&!(b.id==='container'&&targetIndex>=0);}
function addLibraryBlock(b){if(!rawValid){notify(t('invalidDraft'),true);return;}if(!blockAllowed(b))return;const item=b.make();let arr;if(b.mode==='classic'){arr=raw.embeds??=[];if(arr.length>=10){notify(t('limitReached'),true);return;}}else{arr=targetIndex>=0&&isV2()?raw.components[targetIndex]?.components:raw.components;if(!Array.isArray(arr)){targetIndex=-1;arr=raw.components;}if((!isV2()&&arr.length>=5)||(targetIndex>=0&&arr.length>=10)||countComponents(raw.components)+countComponents([item])>40){notify(t('limitReached'),true);return;}}change(()=>arr.push(item));notify(t('blockAdded'));}
function renderLibrary(parent){parent.append(el('p','muted library-intro',t('libraryIntro')));if(isV2()){const options=[['-1',t('rootTarget')],...raw.components.flatMap((c,i)=>c.type===17?[[String(i),t('containerTarget')+' '+(i+1)]]:[])];if(!options.some(([v])=>v===String(targetIndex)))targetIndex=-1;selectField(parent,t('selectTarget'),String(targetIndex),v=>{targetIndex=Number(v);render();},options);}else targetIndex=-1;const grid=el('div','library-grid');for(const b of blocks){const card=el('article','library-card');card.append(el('span','library-icon',b.icon),el('h3','',t(b.name)),el('p','muted',t(b.desc)),el('span','format-chip',b.mode==='both'?'V1 / V2':b.mode==='classic'?'Embed V1':'Components V2'));const button=action(card,t('addBlock'),()=>addLibraryBlock(b),'primary');button.disabled=!blockAllowed(b);if(button.disabled)card.append(el('p','library-note',t('blockUnavailable')));grid.append(card);}parent.append(grid);}
function renderTabs(){const nav=$('editorTabs');nav.replaceChildren();for(const [id,label,icon] of tabItems){const b=action(nav,icon+' '+t(label),()=>{activeTab=id;render();setValid(rawValid,rawValid?'':t('invalidDraft'));},'editor-tab');b.dataset.tab=id;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(activeTab===id));b.setAttribute('aria-controls',id==='config'?'visualControls':'fields');b.classList.toggle('active',id===activeTab);} $('tabTitle').textContent=t(tabItems.find(([id])=>id===activeTab)?.[1]||'tabConfig');}
function render(){
  renderTabs(); $('sectionTools').hidden=!['text','embeds','components'].includes(activeTab); const cfg=$('visualControls'),p=$('fields');cfg.replaceChildren();p.replaceChildren();cfg.hidden=activeTab!=='config';p.hidden=activeTab==='config';
  if(activeTab==='config'){renderConfigControls();cfg.append(el('p','muted full',t('formatHelp')));}
  else if(activeTab==='text'){if(isV2())p.append(el('p','muted',t('classicOnly')));else{const b=block(p,t('classicContent'),null,null,null,{key:groupKey(raw,'content')});field(b,t('classicText'),raw.content,v=>raw.content=v,'textarea',{max:2000});action(b,t('clearText'),()=>{if(confirm(t('confirmClear')))change(()=>raw.content='');},'danger');}}
  else if(activeTab==='embeds'){if(!isV2()){const c=el('p','embed-total');c.id='embedTotal';p.append(c);}if(isV2())p.append(el('p','muted',t('classicOnly')));else{if(!raw.embeds.length)p.append(el('p','muted',t('noEmbeds')));raw.embeds.forEach((e,i)=>renderEmbed(p,e,i));const a=el('div','collection-actions');p.append(a);const add=action(a,t('addEmbed'),()=>change(()=>{const e={title:t('newEmbedTitle'),description:t('newEmbedDesc'),color:0xc9aa68,fields:[]};raw.embeds.push(e);expanded.set(e,true);}), 'primary');add.disabled=raw.embeds.length>=10;action(a,t('clearEmbeds'),()=>clearList(raw.embeds),'danger').disabled=!raw.embeds.length;}}
  else if(activeTab==='components'){const b=block(p,isV2()?t('componentsBlocks'):t('buttons'),null,null,null,{key:groupKey(raw,'components')});if(filename()==='rules.json')b.append(el('p','muted',t('rulesNote')));if(!raw.components.length)b.append(el('p','muted',t('noComponents')));raw.components.forEach((c,i)=>renderComponent(b,c,i,raw.components));if(filename()!=='rules.json'){addTypes(b,raw.components,isV2()?[17,10,14,12,9,1]:[1]);action(b,t('clearComponents'),()=>clearList(raw.components),'danger').disabled=!raw.components.length;}}
  else if(activeTab==='blocks')renderLibrary(p);
  else if(activeTab==='presets')renderPresets(p);
  preview();updateStats();
}

function image(parent,url,cls=''){ try{ const u=new URL(url); if(!['http:','https:'].includes(u.protocol))return; const img=el('img',cls); img.src=u.href; img.alt=''; img.loading='lazy'; img.referrerPolicy='no-referrer'; parent.append(img);}catch{} }
const caps = s => { if(raw.smallCaps===false)return String(s??''); const map='ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'; return String(s??'').split(/(```[\s\S]*?```|`[^`\n]*`|https?:\/\/[^\s<>]+|<[^>\n]+>|\b[^\s@]+@[^\s@]+\.[^\s@]+|\/[a-z][a-z0-9_-]*(?=\s|$))/g).map((v,i)=>i%2?v:v.replace(/[A-Za-zÀ-ÖØ-öø-ÿ]/g,c=>{ const n=c.normalize('NFD'); return (map[n[0].toLowerCase().charCodeAt(0)-97]||n[0])+n.slice(1); })).join(''); };
function inlineMd(parent,txt){
 const pattern=/(\*\*\*[^*\n]+\*\*\*|\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|\|\|[^|\n]+\|\||`[^`\n]+`|\*[^*\n]+\*|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>]+)/g;
 for(const part of txt.split(pattern)){
  if(!part)continue;
  const styles=[['***','strong','em'],['**','strong'],['__','u'],['~~','s'],['||','span','md-spoiler'],['`','code'],['*','em']];
  const m=styles.find(([token])=>part.startsWith(token)&&part.endsWith(token)&&part.length>token.length*2);
  if(m){const n=el(m[1],m[2]==='md-spoiler'?m[2]:'');const v=part.slice(m[0].length,-m[0].length);if(m[2]==='em')n.append(el('em','',v));else n.textContent=v;parent.append(n);continue;}
  const link=part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);if(link||/^https?:\/\//.test(part)){parent.append(el('span','md-link',link?link[1]:part));continue;}
  parent.append(document.createTextNode(part));
 }
}
function md(parent,s){const txt=caps(s);for(const [idx,part] of txt.split(/(```[\s\S]*?```)/g).entries()){
 if(idx%2){const code=el('pre','md-code',part.slice(3,-3).replace(/^\w+\n/,''));parent.append(code);continue;}
 const lines=part.split('\n');for(let i=0;i<lines.length;i++){const line=lines[i];if(i)parent.append(document.createElement('br'));const bullet=line.match(/^\s*[-*] (.*)$/),heading=line.match(/^(#{1,3}) (.*)$/),quote=line.match(/^> (.*)$/);if(bullet){parent.append(document.createTextNode('• '));inlineMd(parent,bullet[1]);}else if(heading||quote){const n=el('span',heading?'md-heading':'md-quote');inlineMd(n,heading?heading[2]:quote[1]);parent.append(n);}else inlineMd(parent,line);}
 }}
function prevComponent(p,c){ if(c.type===17){ const b=el('div','v2container'); b.style.borderLeftColor='#'+(Number(c.accent_color??0xc9aa68)&0xffffff).toString(16).padStart(6,'0'); p.append(b); (c.components||[]).forEach(x=>prevComponent(b,x)); }
 else if(c.type===10){ const b=el('div','v2text'); md(b,c.content); p.append(b); }
 else if(c.type===14){ p.append(el(c.divider===false?'div':'hr')); }
 else if(c.type===12){ const b=el('div','gallery'); (c.items||[]).forEach(x=>image(b,x.media?.url)); p.append(b); }
 else if(c.type===9){ const b=el('div','sectionpreview'); if(c.accessory?.type===11) image(b,c.accessory.media?.url,'thumb'); (c.components||[]).forEach(x=>prevComponent(b,x)); if(c.accessory?.type===2) prevComponent(b,c.accessory); p.append(b); }
 else if(c.type===1) (c.components||[]).forEach(x=>prevComponent(p,x)); else if(c.type===2){const b=el('span','linkpreview button-style-'+c.style,(c.emoji?.name?c.emoji.name+' ':'')+(c.label||t('previewButton'))+(c.style===5?' ↗':''));if(c.disabled)b.classList.add('disabled-preview');p.append(b);} }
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

function filenameBase(){ return ((templateName || t('defaultFile')).trim().replace(/\.json$/i,'').replace(/[^a-zA-Z0-9_-]/g,'-').slice(0,45)) || t('defaultFile'); }
function filename(){ return `${filenameBase()}.json`; }
function updateStats(){const count=(raw.embeds||[]).reduce((sum,e)=>sum+[e.title,e.description,e.author?.name,e.footer?.text,...(e.fields||[]).flatMap(f=>[f.name,f.value])].reduce((a,v)=>a+String(v??'').length,0),0);$('statEmbeds').textContent = String((raw.embeds||[]).length)+'/10';const counter=$('embedTotal');if(counter){counter.textContent=count.toLocaleString(lang)+' / '+(6000).toLocaleString(lang)+' '+t('embedChars');counter.classList.toggle('over-limit',count>6000);} $('statComponents').textContent = String(countComponents(raw.components||[])); $('statFormat').textContent = isV2()?t('formatV2Stat'):t('formatClassicStat'); }
function countComponents(list){ let total=0; for(const c of list){ total++; if(Array.isArray(c.components)) total += countComponents(c.components); if(c.accessory && typeof c.accessory==='object') total += countComponents([c.accessory]);  } return total; }
function updateStaticI18n(){ document.documentElement.lang = lang; document.querySelectorAll('[data-i18n]').forEach(node=>{ node.textContent=t(node.dataset.i18n); }); $('new').textContent=t('newMessage'); $('import').textContent=t('importJson'); document.title = `Corvelius · ${t('brandSubtitle')}`; document.querySelectorAll('.lang-btn').forEach(b=>{b.classList.toggle('active',b.dataset.lang===lang);b.setAttribute('aria-pressed',String(b.dataset.lang===lang));});applyTheme(); }
function updateControls(){ current = filename()==='rules.json'?{key:'rules.json'}:null; render(); }
function load(data,name=t('defaultFile'),tab='config'){ raw=normalizeImport(data); templateName=name; current=filename()==='rules.json'?{key:'rules.json'}:null; dirty=false; activeTab=tab; targetIndex=-1; rawValid=true; updateStaticI18n(); render(); $('raw').value=jsonText(); setValid(true); $('dirty').textContent=''; updateStats(); }
function exportText(){ if(!rawValid) throw Error(t('fixBeforeFormatting')); normalizeImport(raw); const text=jsonText(); $('raw').value=text; return text; }
function switchLanguage(next){ if(!I18N[next])return; $('notice').textContent=''; const valid=rawValid, draft=$('raw').value; lang=next; storage.set('corvelius-editor-lang',lang); updateStaticI18n(); render(); $('raw').value=draft; setValid(valid,valid?'':t('invalidDraft')); $('dirty').textContent=dirty?t('draft'):''; updateStats(); }

function applyTheme(){document.documentElement.dataset.theme=theme;$('themeToggle').textContent=t(theme==='dark'?'lightTheme':'darkTheme');$('themeToggle').setAttribute('aria-pressed',String(theme==='light'));}
$('expandAll').onclick=()=>document.querySelectorAll('#fields details').forEach(d=>d.open=true);$('collapseAll').onclick=()=>document.querySelectorAll('#fields details').forEach(d=>d.open=false);
$('themeToggle').onclick=()=>{theme=theme==='dark'?'light':'dark';storage.set('corvelius-editor-theme',theme);applyTheme();};
$('openPresets').onclick=()=>{activeTab='presets';render();setValid(rawValid,rawValid?'':t('invalidDraft'));$('editorTabs').scrollIntoView({block:'start',behavior:'smooth'});};
$('new').onclick=()=>{ if(canLeave()) load(empty(), t('defaultFile')); };
$('formatJson').onclick=()=>{ if(rawValid){ $('raw').value=jsonText(); notify(t('formatted')); } else notify(t('fixBeforeFormatting'),true); };
$('import').onclick=()=>{ if(canLeave()) $('importFile').click(); };
$('importFile').onchange=async()=>{ try{ const file=$('importFile').files[0]; if(!file)return; if(file.size>131072) throw Error(t('fileTooLarge')); const data=normalizeImport(JSON.parse((await file.text()).replace(/^\uFEFF/,''))); load(data,file.name.replace(/\.json$/i,'')); dirty=true; $('dirty').textContent=t('draft'); notify(t('imported')); } catch(e){ notify(e.message,true); } finally{ $('importFile').value=''; } };
$('copy').onclick=async()=>{ try{ const text=exportText(); try{ await navigator.clipboard.writeText(text); } catch { const ta=$('raw'); ta.value=text; ta.focus(); ta.select(); if(!document.execCommand('copy')) throw Error(t('copyFailed')); } notify(t('copied')); } catch(e){ notify(e.message,true); } };
$('export').onclick=()=>{ try{ const a=el('a'),u=URL.createObjectURL(new Blob([exportText()],{type:'application/json'})); a.href=u; a.download=filename(); document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),1000); notify(t('exported')); } catch(e){ notify(e.message,true); } };
$('raw').oninput=()=>{ dirty=true; $('dirty').textContent=t('draft'); try{ const value=$('raw').value; if(value.length>131072) throw Error(t('jsonTooLarge')); raw=normalizeImport(JSON.parse(value)); rawValid=true; updateControls(); setValid(true); } catch(e){ setValid(false, `${t('invalidJson')}${e.message}`); } };
$('raw').addEventListener('blur',()=>{ if(rawValid) $('raw').value=jsonText(); });
window.addEventListener('beforeunload',e=>{ if(dirty){ e.preventDefault(); e.returnValue=''; } });
document.querySelectorAll('.lang-btn').forEach(btn=>btn.addEventListener('click',()=>switchLanguage(btn.dataset.lang)));

updateStaticI18n();
load(empty(), t('defaultFile'),'embeds');
