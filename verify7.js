(()=>{
 const $=id=>document.getElementById(id),input=$('statement-ref'),result=$('lookup-result'),file=$('local-copy'),comparison=$('comparison'),pick=$('copy-check');
 const cn=()=>document.documentElement.lang.startsWith('zh'),t=(a,b)=>cn()?b:a;
 const enc=new TextEncoder(),hex=a=>Array.from(new Uint8Array(a),x=>x.toString(16).padStart(2,'0')).join(''),digest=async a=>hex(await crypto.subtle.digest('SHA-256',a));
 let record=null,phase='',ref='',sequence=0,compare='',pin='';
 function paint(){
 result.replaceChildren();pick.hidden=!record;result.hidden=!phase;
 const add=(tag,v)=>{const e=document.createElement(tag);e.textContent=v;result.append(e)};
 if(!record){
 const text={loading:t('Checking the register…','正在查询签发记录…'),empty:t('Enter the full statement number.','请输入完整的声明编号。'),missing:t('No matching public entry. This does not establish invalidity. Check the number or ask Enerstay.','没有匹配的公开记录。请核对编号或联系 Enerstay，未查到记录不代表声明无效。'),error:t('The register is unavailable. Please retry or request a written check.','暂时无法读取签发记录，请重试或申请书面核验。')};
 if(phase)add('p',text[phase]);return}
 const stale=pin&&pin!==record.hash.slice(0,16);
 const title={issued:t('Issued · restricted use','已签发 · 限定用途'),withdrawn:t('Withdrawn · do not rely on this statement','已撤回 · 请勿继续使用'),superseded:t('Superseded · request the replacement','已换版 · 请索取新版'),suspended:t('Suspended · do not use','已暂停 · 请勿使用'),review:t('Manual confirmation required','需人工核实')};
 result.dataset.status=stale?'review':record.status;
 add('h3',stale?t('The scanned version differs from the register. Check before use.','扫码版本与登记版本不同，请先人工核实。'):title[record.status]);
 add('p',t('Register snapshot as of ','台账记录截至 ')+record.asof+t('. For any later changes, request written confirmation.','。此后如有变更，请以书面确认为准。'));
 const dl=document.createElement('dl');
 for(const [name,value] of [[t('Statement','声明编号'),ref],[t('Version','版本'),record.version[+cn()]],[t('Statement date','签发日期'),record.date],[t('Verification scope','核查范围'),record.scope[+cn()]]]){
 for(const [tag,x] of [['dt',name],['dd',value]]){const e=document.createElement(tag);e.textContent=x;dl.append(e)}}
 result.append(dl);
 add('p',t('For authorised assessment use only. No public claims, certification, accreditation or Trustmark licence are granted. Refer to the full signed statement for limits and exclusions.','仅限获授权的评审用途，不得据此对外宣传。该记录不授予认证、认可或 Trustmark 使用权。完整限制与排除项见签署版声明。'));
 comparison.textContent=({match:t('Exact file match. This checks the file only. The status above still applies.','文件与登记原件完全一致。文件比对只核实内容，使用限制仍以上方状态为准。'),different:t('File differs. A resaved or scanned copy may differ. Please request the original.','文件与登记原件不同。重新保存或扫描也可能造成差异，请索取原件。'),error:t('Choose a readable PDF under 50 MB.','请选择小于 50 MB 的可读 PDF 文件。'),busy:t('Checking…','正在比对…')})[compare]||'';
 }
 function reset(){sequence++;record=null;phase='';compare='';file.value='';paint()}
 async function lookup(version=''){
 reset();const token=sequence;pin=version;ref=input.value.normalize('NFKC').trim().toUpperCase().replace(/[–—‑−]/g,'-');
 if(!ref){phase='empty';paint();return}phase='loading';paint();
 try{
 const key=await digest(enc.encode('enerstay-statement-v1:'+ref));
 const res=await fetch('/statement-index.json?ts='+Date.now(),{cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});
 if(!res.ok)throw Error();
 const json=await res.json();if(token!==sequence)return;
 if(json.version!==1||!json.entries)throw Error();
 const entry=json.entries[key];if(!entry){phase='missing';paint();return}
 const a=Uint8Array.from(atob(entry),x=>x.charCodeAt(0)),secret=await crypto.subtle.importKey('raw',enc.encode(ref),'PBKDF2',false,['deriveKey']);
 const aes=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:a.slice(0,16)},secret,{name:'AES-GCM',length:256},false,['decrypt']);
 const decoded=await crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(16,28),additionalData:enc.encode(key)},aes,a.slice(28));
 if(token!==sequence)return;
 const data=JSON.parse(new TextDecoder().decode(decoded));if(!['review','issued','withdrawn','superseded','suspended'].includes(data.status)||!data.scope||!data.version)throw Error();
 record=data;phase='found';paint()
 }catch{if(token===sequence){record=null;phase='error';paint()}}
 }
 file.onchange=async()=>{const f=file.files[0],r=record;if(!f||!r)return;compare='busy';paint();try{if(f.size>=50000000||!f.name.toLowerCase().endsWith('.pdf'))throw Error();const hash=await digest(await f.arrayBuffer());if(record!==r||file.files[0]!==f)return;compare=hash===r.hash?'match':'different'}catch{if(record!==r)return;compare='error'}paint()};
 $('lookup').onsubmit=e=>{e.preventDefault();lookup(pin)};input.addEventListener('input',()=>{pin='';reset()});
 new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 function linked(){
 const q=new URLSearchParams(location.hash.split('?')[1]||''),n=q.get('ref')||new URLSearchParams(location.search).get('ref');if(!n)return;
 input.value=n.slice(0,96);input.dispatchEvent(new Event('input'));lookup(q.get('v')||'');
 requestAnimationFrame(()=>$('statement').scrollIntoView({behavior:'instant'}))
 }
 window.addEventListener('hashchange',linked);linked()
})();
