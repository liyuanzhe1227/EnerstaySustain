(() => {
'use strict';
const {fields,groups,services}=window.enquirySchema;
const form=document.querySelector('#enquiry-form');
const status=document.querySelector('#enquiry-status');
const nodes=new Map(), groupNodes=new Map();
const vvServices=new Set(['org','project','pcf','esg']);
let reference=null, urls=[];
const lang=()=>document.documentElement.lang==='zh-CN'?'zh':'en';
const text=(en,zh)=>lang()==='zh'?zh:en;
function translated(el,en,zh){el.dataset.en=en;el.dataset.zh=zh;el.textContent=text(en,zh);return el;}
for(const [key,titles] of Object.entries(groups)){
 const fieldset=document.createElement('fieldset');fieldset.dataset.group=key;
 const legend=translated(document.createElement('legend'),...titles);fieldset.append(legend);
 const grid=document.createElement('div');grid.className='enquiry-grid';fieldset.append(grid);
 if(['contact','service'].includes(key))document.querySelector('#enquiry-fields').append(fieldset);
 else{
  const details=document.createElement('details');details.className='enquiry-details';details.dataset.group=key;
  const summary=translated(document.createElement('summary'),...titles);details.append(summary,fieldset);legend.classList.add('visually-hidden');
  document.querySelector('#enquiry-fields').append(details);fieldset._details=details;
 }
 groupNodes.set(key,{fieldset,grid});
}
for(const f of fields){
 const label=document.createElement('label');label.dataset.field=f.key;
 if(f.type==='textarea')label.classList.add('enquiry-long-field');
 const span=translated(document.createElement('span'),f.en+(f.required?' *':''),f.zh+(f.required?' *':''));
 const input=document.createElement(f.type==='select'?'select':f.type==='textarea'?'textarea':'input');input.name=f.key;input.id='enquiry-'+f.key;label.htmlFor=input.id;
 if(f.type!=='select'&&f.type!=='textarea')input.type=f.type;
 input.required=Boolean(f.required);
 if(f.type==='select'){
  if(f.required){const o=document.createElement('option');o.value='';translated(o,'Please select','请选择');input.append(o);}
  for(const [value,en,zh] of f.options){const o=translated(document.createElement('option'),en,zh);o.value=value;input.append(o);}
 }else{
  input.maxLength=f.type==='textarea'?1200:300;
  if(!f.required){input.dataset.placeholderEn='Unknown / N/A if not known';input.dataset.placeholderZh='可填未知或不适用';}
 }
 const autocomplete={organisation:'organization',contact:'name',role:'organization-title',email:'email',phone:'tel',address:'street-address'};
 if(autocomplete[f.key])input.autocomplete=autocomplete[f.key];
 if(f.key==='phone')input.inputMode='tel';
 label.append(span,input);nodes.set(f.key,{label,input,field:f});groupNodes.get(f.group).grid.append(label);
}
const serviceNote=document.createElement('p');serviceNote.className='enquiry-selected-service';serviceNote.id='selected-service';groupNodes.get('service').fieldset.append(serviceNote);
const get=k=>nodes.get(k)?.input.value||'';
function condition(when){
 const isVV=vvServices.has(get('service')),type=get('statementType');
 if(!when)return true;
 if(when==='vv')return isVV;
 if(when==='second')return get('relationship')==='Second-party';
 if(['org','project','pcf'].includes(when))return isVV&&(type===when||type==='multiple');
 if(when.endsWith('Yes'))return get(when.slice(0,-3))==='Yes';
 return true;
}
function refresh(){
 for(const f of fields){const n=nodes.get(f.key),visible=condition(f.when);n.label.hidden=!visible;n.input.disabled=!visible;}
 for(const {fieldset,grid} of groupNodes.values())if(fieldset._details)fieldset._details.hidden=![...grid.children].some(n=>!n.hidden);
 const selected=services.find(s=>s[0]===get('service'));serviceNote.textContent=selected?text('Selected service: ','已选服务：')+selected[lang()==='zh'?2:1]:'';
 for(const {input} of nodes.values()){
  if(input.dataset.placeholderEn)input.placeholder=lang()==='zh'?input.dataset.placeholderZh:input.dataset.placeholderEn;
  if(input.tagName==='SELECT')input.title=input.selectedOptions[0]?.textContent||'';
 }
}
nodes.get('service').input.addEventListener('change',()=>{
 const key=get('service');nodes.get('statementType').input.value=['org','project','pcf'].includes(key)?key:vvServices.has(key)?'Unknown':'N/A';refresh();
});
form.addEventListener('change',refresh);
function clearLinks(){for(const u of urls)URL.revokeObjectURL(u);urls=[];document.querySelector('#enquiry-downloads').replaceChildren();}
function render(){
 document.querySelectorAll('[data-en][data-zh]').forEach(e=>{e.textContent=e.dataset[lang()];});
 document.title=text('Service enquiry ES-RF-14 | Enerstay Sustainability','服务咨询 ES-RF-14 | Enerstay Sustainability');refresh();
 if(status.dataset.record)status.textContent=text('Enquiry reference: ','咨询编号：')+status.dataset.record;
}
document.querySelector('[data-lang-toggle]').addEventListener('click',render);
form.addEventListener('input',e=>{
 if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)e.target.setCustomValidity('');
 clearLinks();
});
function validate(){
 for(const key of ['organisation','contact']){
  const el=nodes.get(key).input;
  el.setCustomValidity(/^(unknown|n\/?a|not known|not applicable|未知|不适用|-)$/i.test(el.value.trim())?text('Please enter your actual organisation or contact name.','请填写真实机构名称或联系人姓名。'):'');
 }
 const phone=nodes.get('phone').input;phone.setCustomValidity(phone.value.replace(/\D/g,'').length<6?text('Please enter a contact telephone number.','请填写有效联系电话。'):'');
 const declaration=form.elements.namedItem('declarant');if(!declaration.value.trim())declaration.value=get('contact');declaration.setCustomValidity(/^(unknown|n\/?a|not known|not applicable|未知|不适用|-)$/i.test(declaration.value.trim())?text('Please enter the name of the person submitting this enquiry.','请填写本次咨询提交人的姓名。'):'');
 return form.reportValidity();
}
const normalise=v=>{v=String(v||'').trim();if(!v)return 'Unknown';if(/^(n\/?a|not applicable|不适用)$/i.test(v))return 'N/A';if(/^(unknown|not known|未知|不确定)$/i.test(v))return 'Unknown';return v;};
function recordValues(){
 const d={};const isVV=vvServices.has(get('service')),st=get('statementType');
 for(const f of fields){
  let value=get(f.key);if(nodes.get(f.key).input.disabled)value=f.when&&['org','project','pcf'].includes(f.when)&&isVV&&st==='Unknown'?'Unknown':'N/A';
  const option=f.options?.find(o=>o[0]===value);d[f.key]=value==='Unknown'?'Unknown':value==='N/A'?'N/A':normalise(option?option[1]:value);
 }
 const files=[...form.elements.namedItem('supporting_documents').files];
 const now=new Date();reference??='ENQ-'+new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Singapore',year:'numeric',month:'2-digit',day:'2-digit'}).format(now).replaceAll('-','')+'-'+crypto.randomUUID().slice(0,8).toUpperCase();
 d.reference=reference;d.generated=now.toISOString();d.captureDate=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Singapore',day:'2-digit',month:'short',year:'numeric'}).format(now);
 d.instance='Unassigned — website enquiry '+reference;
 d.receivedDate='To be recorded by Enerstay on receipt';d.receivedBy='To be assigned by Enerstay';d.register='Not assigned — pending Enerstay review';
 d.mainContact=[d.contact,d.role,d.email,d.phone].join('\n');d.registrationAddress=[d.registration,d.address].join('\n');
 d.serviceLabel=services.find(s=>s[0]===get('service'))?.[1]||'Unknown';
 d.serviceSummary='Requested service: '+d.serviceLabel+'\nAdditional services: '+d.additional+(isVV?'\nV/V type: '+d.mode:'\nV/V type: N/A to the requested service');
 const typeNames={org:'Organisation GHG inventory (ISO 14064-1)',project:'GHG project (ISO 14064-2)',pcf:'Product carbon footprint (ISO 14067)',multiple:'Multiple scopes — organisation / project / product details below',other:'Other environmental information',Unknown:'Unknown','N/A':'N/A'};
 d.subjectSummary=isVV?(typeNames[st]||'Unknown'):'N/A — '+d.serviceLabel;
 for(const key of ['prior','consultancy','links'])d[key+'Summary']=d[key]+(get(key)==='Yes'?'\n'+d[key+'Details']:'');
 d.declarant=normalise(form.elements.namedItem('declarant').value);d.declarantRole=normalise(form.elements.namedItem('declarant_role').value||get('role'));
 d.confirmationRecord='[X] Confirmed online by '+d.declarant+' at '+d.generated;
 d.signatureRecord='Online confirmation by '+d.declarant+'; no handwritten signature supplied';
 d.attachmentNames=files.length?files.map(f=>f.name).join('\n'):'No supporting files attached';
 d.applicationFilename='ES-RF-14_'+reference+'.docx';d.declarationFilename='ES-RF-14-Declaration_'+reference+'.docx';
 for(let i=1;i<=12;i++)d['docNote'+i]=d['doc'+i]==='N/A'?'N/A':d.documentsNote!=='Unknown'?(i===12?d.documentsNote:'See document notes in the supplement'):d['doc'+i]==='To follow'?'To follow':'Unknown';
 return d;
}
function xmlEscape(value){return String(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\r\n?|\n/g,'</w:t><w:br/><w:t xml:space="preserve">');}
const encoder=new TextEncoder();
function crc32(bytes){let crc=0xffffffff;for(const byte of bytes){crc^=byte;for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return(crc^0xffffffff)>>>0;}
function zip(entries,type='application/zip'){
 const chunks=[],directory=[];let offset=0;
 for(const [path,bytes] of entries){
  const name=encoder.encode(path),crc=crc32(bytes),local=new Uint8Array(30),l=new DataView(local.buffer);
  l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x800,true);l.setUint32(14,crc,true);l.setUint32(18,bytes.length,true);l.setUint32(22,bytes.length,true);l.setUint16(26,name.length,true);
  const central=new Uint8Array(46),c=new DataView(central.buffer);c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint32(16,crc,true);c.setUint32(20,bytes.length,true);c.setUint32(24,bytes.length,true);c.setUint16(28,name.length,true);c.setUint32(42,offset,true);
  chunks.push(local,name,bytes);directory.push(central,name);offset+=local.length+name.length+bytes.length;
 }
 const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,directory.length/2,true);e.setUint16(10,directory.length/2,true);e.setUint32(12,directory.reduce((n,p)=>n+p.length,0),true);e.setUint32(16,offset,true);
 return new Blob([...chunks,...directory,end],{type});
}
function buildDocument(template,values){
 const entries=[];
 for(const [path,b64] of Object.entries(template)){
  let bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
  if(path==='word/document.xml'){
   let xml=new TextDecoder().decode(bytes);
   const optional=['additional','relationship','commissioning','supplier','objectives','scope','documentsNote'];
   const parsed=new DOMParser().parseFromString(xml,'application/xml');
   for(const row of [...parsed.getElementsByTagNameNS('http://schemas.openxmlformats.org/wordprocessingml/2006/main','tr')]){
    if(optional.some(key=>row.textContent.includes('ENQFIELD_'+key+'_END')&&['Unknown','N/A'].includes(values[key])))row.remove();
   }
   xml=new XMLSerializer().serializeToString(parsed);
   bytes=encoder.encode(xml.replace(/ENQFIELD_([A-Za-z0-9_]+?)_END/g,(_,key)=>xmlEscape(values[key]??'Unknown')));
  }
  entries.push([path,bytes]);
 }
 return zip(entries,'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
}
let templatesPromise;
function getTemplates(){
 templatesPromise??=(async()=>{
  const packed=Uint8Array.from(atob(window.enquiryTemplatePayload),c=>c.charCodeAt(0));
  return new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
 })();return templatesPromise;
}
async function generate(){
 if(!validate())throw new Error('Please complete the contact information and client declaration.');
 const values=recordValues(),templates=await getTemplates();const application=buildDocument(templates.application,values),declaration=buildDocument(templates.declaration,values);
 const files=[new File([application],values.applicationFilename,{type:application.type}),new File([declaration],values.declarationFilename,{type:declaration.type})];
 const bundle=zip(await Promise.all(files.map(async f=>[f.name,new Uint8Array(await f.arrayBuffer())])));
 return{values,files,bundle};
}
function showDownloads(result){
 clearLinks();const box=document.querySelector('#enquiry-downloads');
 result.files.forEach((file,i)=>{const a=document.createElement('a');a.className='button secondary';a.href=URL.createObjectURL(file);urls.push(a.href);a.download=file.name;translated(a,i===0?'RF-14 Word':'Declaration Word',i===0?'RF-14 Word 表格':'声明页 Word');box.append(a);});
}
form.addEventListener('submit',async event=>{
 event.preventDefault();if(!validate())return;
 const support=[...form.elements.namedItem('supporting_documents').files];
 if(support.reduce((n,f)=>n+f.size,0)>8*1024*1024){status.textContent=text('Supporting files must total 8 MB or less.','支持文件总大小不能超过 8 MB。');return;}
 const buttons=[...form.querySelectorAll('button[type=submit]')];buttons.forEach(b=>b.disabled=true);status.textContent=text('Preparing your two Word documents…','正在生成两份 Word 文件……');
 try{
  const result=await generate();showDownloads(result);status.dataset.record=result.values.reference;status.textContent=text('Enquiry reference: ','咨询编号：')+result.values.reference;
  if(event.submitter?.value==='download'){
   const a=document.createElement('a');a.href=URL.createObjectURL(result.bundle);urls.push(a.href);a.download=result.values.reference+'_Word-documents.zip';a.click();
  }else{
   for(let i=0;i<2;i++){const t=new DataTransfer();t.items.add(result.files[i]);form.elements.namedItem(i===0?'attachment':'declaration_attachment').files=t.files;}
   form.elements.namedItem('_subject').value='Service enquiry | '+result.values.reference+' | '+result.values.serviceLabel;
   form.elements.namedItem('_replyto').value=get('email');form.elements.namedItem('Enquiry reference').value=result.values.reference;
   form.elements.namedItem('Declaration confirmation').value=result.values.confirmationRecord;
   HTMLFormElement.prototype.submit.call(form);
  }
 }catch(error){status.textContent=text('The documents could not be prepared. Your answers remain on this page; please try again.','文件生成失败，已填内容仍保留在本页，请重试。');}
 finally{buttons.forEach(b=>b.disabled=false);}
});
window.EnerstayEnquiry={generate,recordValues};
render();
})();
