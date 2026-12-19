const opts={"route": {"audit": ["Become an internal auditor", "成为内审员"], "carbon": ["Carbon accounting & MRV", "碳核算与 MRV"], "cpa": ["Singapore carbon pricing", "新加坡碳定价合规"], "cbam": ["CBAM export readiness", "CBAM 出口合规"], "esg": ["ESG & reporting", "ESG 与报告"], "safety": ["Workplace safety", "职业安全健康"], "study": ["China–Singapore study", "中新研学"]}, "topic": {"audit": "Management systems & audit|管理体系与审核", "carbon": "Carbon & climate|碳管理与气候", "cpa": "Singapore carbon pricing|新加坡碳定价 CPA", "product": "Products & life cycles|产品与全生命周期", "esg": "ESG, reporting & procurement|ESG、报告与采购", "safety": "Workplace safety & health|职业安全健康", "industry": "Industry & technology|行业与技术", "study": "Study programmes|研学与游学"}, "mode": {"online": "Self-paced|在线自学", "public": "Public class|公开班", "team": "In-house|企业内训", "study": "Study programme|研学"}, "level": {"start": "Foundation|基础", "practice": "Applied|实务", "advanced": "Professional|专业"}, "partner": {"apex": "Apex Nexus|Apex Nexus", "iase": "IASE|IASE", "applus": "Applus+ Assurance Beijing|Applus+ Assurance Beijing", "sp": "Singapore Polytechnic|Singapore Polytechnic", "cumt": "CUMT|CUMT", "siso": "SISO|SISO", "bwg": "BWG Academy|BWG Academy", "nexus": "One Nexus|One Nexus", "aei": "Asia Education Institution|Asia Education Institution"}, "role": {"work": "Professionals|职场人士", "team": "Team training|企业内训", "school": "Students & faculty|学生和老师"}, "goal": {"cert": "Certificate|了解证书路径", "project": "Deliver a project|做项目", "trend": "Explore a topic|了解趋势"}, "time": {"online": "Self-paced online|线上自学", "short": "1–2 days|短期 1–2 天", "long": "3 days or more|长期 3 天以上"}},paths={"audit": ["AUD", "EMS", "QM", "OH"], "carbon": ["GHG", "PCF", "LCA", "CERT"], "cpa": ["CPA1", "CPA2", "CPA3"], "cbam": ["CBAM", "APM", "APD", "APQ"], "esg": ["ESG", "ISB1", "ISB2", "REP"], "safety": ["OH", "WSHO"], "study": ["IMM", "IMM9"]};
const el=id=>document.getElementById(id),root=document.documentElement,params=new URLSearchParams(location.search),store='enerstay-language-v3';
function read(k){try{return localStorage.getItem(k)}catch{}}
let zh=(root.dataset.edition||params.get('lang')||read(store))==='zh',counts=null,picked=false;
const t=(a,b)=>zh?b:a, cards=[...(el('cards')?.content||document).querySelectorAll('.catalogitem')],byKey=k=>cards.find(a=>a.dataset.id===k);
opts.route.assurance=['Verification & assurance','核查与鉴证'];paths.assurance=['VER','CAS'];
const keys=['topic','route','mode','level','partner'],lib=el('query');
let expanded8=false;
const courses8=['OH','QM','GHG','CBAM','PCF','EMS','AUD','EPD','LCA','CPA1','CERT','VER','ESG','ISB1','WSHO','REP','AI','IMM'];
const top8=()=>cards.filter(a=>counts?.[a.dataset.slug]>0&&!['SISO','BWG'].includes(a.dataset.id)).sort((a,b)=>counts[b.dataset.slug]-counts[a.dataset.slug]).slice(0,18);
let matches=(params.get('match')||'').split(',').filter(id=>cards.some(a=>a.dataset.id===id));
function filter(save=false){
 if(!lib)return;
 const tidy=s=>s.toLowerCase().replace(/[\s/._:-]/g,'');
 let n=0,order=paths[el('route').value],active=matches.length||keys.some(k=>el(k).value)||lib.value.trim();
 const front=[...new Set([...top8().map(a=>a.dataset.id),...courses8,...cards.map(a=>a.dataset.id)])];
 for(const a of cards){
  const index=front.indexOf(a.dataset.id);
  a.hidden=matches.length&&!matches.includes(a.dataset.id)||keys.some(k=>el(k).value&&!a.dataset[k].split(' ').includes(el(k).value))||!tidy(a.dataset.title+' '+a.textContent).includes(tidy(lib.value))||(!active&&!expanded8&&index>=18);
  if(!a.hidden)n++;
  a.style.order=matches.length?matches.indexOf(a.dataset.id):order?order.indexOf(a.dataset.id):index
 }
 el('total').textContent=(matches.length?t('Quiz picks · ','测验推荐 · '):'')+t(n+' of '+cards.length+' courses','显示 '+n+' / '+cards.length+' 门课程');
 el('empty').hidden=!!n;el('expand8').hidden=!!active||expanded8;
 if(save){const u=new URL(location.href);for(const k of [...keys,'q']){const v=k==='q'?lib.value:el(k).value;v?u.searchParams.set(k,v):u.searchParams.delete(k)}history.replaceState(null,'',u)}
}
function draw(box,arr){box.replaceChildren();arr.forEach(([a,reason])=>{const b=a.cloneNode(true);b.hidden=false;b.style.order=0;b.querySelector('.choose')?.remove();const r=document.createElement('div');r.className='reason';r.textContent=reason;b.prepend(r);box.append(b)})}
function recommend(){
 picked=true;let [role,goal,time]=['role','goal','time'].map(k=>el(k).value);
 const bank={online:{cert:'EMS AUD TRANS',project:'QUAL AUD COM',trend:'AI TRANS COM'},short:{cert:'OH QM PCF',project:'PCF OH CBAM',trend:'ESG CCUS CMT'},long:{cert:'CERT GHG EPD',project:'GHG EPD CERT',trend:'CERT GHG'}};
 let list=bank[time][goal].split(' ');
 if(role==='school'&&time!=='online')list=[...(time==='short'?['IMM','JK','SCU']:['IMM9']),...list];
 if(role==='team'&&time==='short')list.unshift(goal==='project'?'CPA2':goal==='cert'?'QM':'SEMI');
 if(role==='team'&&time==='online')list.unshift(goal==='cert'?'COM':'QUAL');
 if(role==='school'&&time==='online')list.unshift(goal==='cert'?'AUD':'AI');
 const why={IMM9:['Develop a student research question over nine days.','用九天完成从研究问题到海报答辩的全过程。'],IMM:['Compare two sites in a short group workshop.','用短期团组工作坊练习两地比较。'],JK:['Use campus data in a short classroom exercise.','用校园数据完成短期实操。'],SCU:['Practise defending your research choices.','适合准备研究展示和答辩。'],EMS:['Practise an environmental audit online, with an exam.','线上练习环境内审，含考试。'],AUD:['Learn sampling and interviews before choosing an audit standard.','先学抽样和访谈，再选体系方向。'],GHG:['Build a reviewable inventory over three days.','三天完成可复核的温室气体清单。'],CERT:['Build a transition plan over five days.','五天完成从核算到转型方案的实操。'],AI:['Explore AI management in short audio lessons.','用音频短课了解 AI 管理体系。'],QUAL:['Evaluate a quality improvement trial at your own pace.','按自己的进度评估改进试点。'],PCF:['Build a product footprint calculation in two days.','用两天完成产品足迹计算。'],OH:['Practise interviews and corrective action review over two days.','两天练习访谈与整改验证。'],QM:['Practise sampling and product traceability over two days.','两天练习抽样和产品追溯。']};
 let arr=[...new Set(list)].slice(0,3).map(k=>{let a=byKey(k);return [a,t('Why it fits · ','推荐理由 · ')+(why[k]?t(...why[k]):a.querySelector('.length8 .'+t('en','zh')).textContent)]});
 draw(el('result'),arr);
 const open=document.createElement('a');open.href='/'+t('en','zh')+'/course-library/?match='+arr.map(([a])=>a.dataset.id).join(',');open.className='quiz13';open.textContent=t('Compare these courses in the library','在课程库对比推荐课程');el('result').append(open);
 if(goal==='cert'&&time!=='online'){const p=document.createElement('p');p.style.gridColumn='1/-1';p.textContent=t('These match your time. Confirm assessment and issuer before enrolling.','以下符合所选时长。证书类型、考核和颁发方需另行确认。');el('result').prepend(p)}
}
function rank(){
 if(!counts)return;
 document.querySelectorAll('[data-count]').forEach(a=>{const n=counts[a.dataset.count];if(n>0)a.textContent=t(n+' PDF downloads','PDF 下载 '+n+' 次')});
 const best=top8().slice(0,3);
 for(const a of cards){
  let mark=a.querySelector('.popular8');
  if(best.includes(a)){
   if(!mark){mark=document.createElement('span');mark.className='popular8';a.querySelector('.eyeline').append(mark)}
   mark.textContent=t('Top downloads','热门下载')
  }
 }
 for(const tr of document.querySelectorAll('tr[data-route8]')){
  const k=tr.dataset.route8;
  if(!best.some(a=>(paths[k]||["VER","CAS"]).includes(a.dataset.id)))continue;
  let badge=tr.querySelector('.popular8');if(!badge){badge=document.createElement('span');badge.className='popular8';tr.querySelector('strong').after(badge)}
  badge.textContent=t('Top downloads','热门下载')
 }
 if(lib)filter();
}
function language(){
 document.querySelectorAll('.'+t('en','zh')+'[data-other]').forEach(x=>{x.innerHTML=x.dataset.other;x.removeAttribute('data-other')});
 root.lang=t('en','zh-CN');try{renderLanguage(t('en','zh'))}catch{};document.title=(el('quiz')?t('Audit, carbon, ESG and safety training','审核、碳管理、ESG 与职业安全培训'):document.querySelector('h1 .'+t('en','zh')).textContent);
 for(const [k,o] of Object.entries(opts)){const e=el(k);if(!e)continue;let v=e.options.length?e.value:params.get(k);e.replaceChildren();if(lib)e.add(new Option(t('All','全部'),''));for(let [key,label] of Object.entries(o)){if(typeof label==='string')label=label.split('|');e.add(new Option(t(...label),key))}if(Object.hasOwn(o,v))e.value=v}
 filter();if(picked)recommend();rank()
}
if(lib){lib.value=params.get('q')||'';lib.oninput=()=>filter(true);keys.forEach(k=>el(k).onchange=()=>filter(true));el('reset').onclick=()=>{matches=[];const url=new URL(location.href);url.searchParams.delete('match');history.replaceState(null,'',url);lib.value='';keys.forEach(k=>el(k).value='');filter(true)};el('filters').onclick=()=>document.querySelector('.drawer').classList.add('open');el('done').onclick=()=>document.querySelector('.drawer').classList.remove('open')}
if(el('quiz')){el('recommend').onclick=recommend;for(let k of ['time','role','goal'])el(k).onchange=()=>{if(picked)recommend()};if(location.hash==='#roles')location.replace('/'+root.dataset.edition+'/academy-partners/#roles');document.querySelectorAll('a[href$="#roles"]').forEach(a=>a.onclick=()=>el('roles').open=true)}
el('lang').onclick=()=>{zh=!zh;language();const u=new URL(location.href);u.searchParams.set('lang',t('en','zh'));history.replaceState(null,'',u)};
language();try{localStorage.setItem(store,t('en','zh'))}catch{}
el('lang').addEventListener('click',()=>{try{localStorage.setItem(store,t('en','zh'))}catch{}})
const repo='liyuanzhe1227/EnerstaySustain',tag='academy-download-events-v1';
async function loadCounts(){
 const cache='academy-pdf-counts3';
 try{
 const last=JSON.parse(read(cache)||'null');if(last&&Date.now()-last.time<300000){counts=last.values;rank();return}
 const r=await fetch('https://raw.githubusercontent.com/'+repo+'/academy-metrics/counts.json',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(7500)});
 if(!r.ok)return;const a=await r.json();
 if(Object.keys(a).length<56||!Object.values(a).every(n=>Number.isSafeInteger(n)&&n>=0))return;
 counts=a;rank();localStorage.setItem(cache,JSON.stringify({time:Date.now(),values:counts}))
 }catch{}
}
if(!matchMedia('print').matches)loadCounts();
document.addEventListener('click',async e=>{
 const a=e.target.closest('.pdf');if(!a||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();if(a.ariaBusy==='true')return;a.ariaBusy='true';
 try{
 const r=await fetch(a.href);if(!r.ok||!r.headers.get('content-type')?.includes('application/pdf'))throw Error();
 const blob=await r.blob();if(!blob.size)throw Error();const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=a.pathname.split('/').pop();document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000);
 try{sessionStorage.setItem('academy-recent-pdf',link.download)}catch{};const slug=a.closest('[data-slug]')?.dataset.slug||document.querySelector('[data-count]')?.dataset.count;
 if(slug&&location.hostname==='www.enerstaysustainability.com')fetch('https://github.com/'+repo+'/releases/download/'+tag+'/'+slug+'.txt',{cache:'no-store',mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
 }catch{location.assign(a.href)}finally{a.ariaBusy='false'}
})
if(el('quiz')){
 const legacy={'#online-learning':'mode=online','#carbon-mrv':'route=carbon','#iase-programmes':'partner=iase','#cpa-programmes':'route=cpa','#industry-practice':'topic=industry','#markets-immersion':'route=study','#collaboration':'partner=applus','#sp-programmes':'partner=sp','#study-programmes':'route=study','#bwg-programmes':'partner=bwg','#wsh-professional-community':'topic=safety','#academy-catalog':'','#standards-lineage':'q=14068'};
 if(Object.hasOwn(legacy,location.hash))location.replace('/'+root.dataset.edition+'/course-library/?'+legacy[location.hash])
}
const pickedCourse=params.get('course'),src=params.get('src');
const cleanCode=v=>/^[A-Za-z0-9-]{1,40}$/.test(v||'')?v:'';
const form=el('interest');
if(form){
 const tr=byKey(pickedCourse);if(tr)form.elements.course.value=tr.querySelector('h3 .'+t('en','zh')).textContent;
 form.elements.source.value=cleanCode(src)||'training';
 const lastPDF=()=>{try{return sessionStorage.getItem('academy-recent-pdf')||''}catch{return ''}};
 form.addEventListener('submit',()=>form.elements.recent_pdf.value=lastPDF());
 document.querySelectorAll('a[href="training.html#register"]').forEach(a=>a.setAttribute('href','#register'));
}
if(src)document.querySelectorAll('a[href*="/training/?course="]').forEach(a=>{const u=new URL(a.href);u.searchParams.set('src',cleanCode(src));a.href=u.href});
document.querySelectorAll('a[href*="downloads/guides/"]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.setItem('academy-recent-pdf',a.pathname.split('/').pop())}catch{}}));
function guideLanguage(){
 document.querySelectorAll('a[data-guide]').forEach(a=>{a.href='/downloads/guides/'+a.dataset.guide+'-'+t('EN','ZH')+'.pdf';a.hreflang=t('en','zh')})
 if(el('quiz'))document.querySelector('meta[name=description]').content=t('Try a shift audit, compare eight learning paths and plan your next course with fees, certificates and downloadable guides.','试做一份替班审核底稿，比较八条学习路径的天数、费用与证书安排，下载个人选课、企业预算和研学审批手册。')
}
guideLanguage();el('lang').addEventListener('click',guideLanguage);

if(form){
 const courseField=form.elements.course;
 const updateCourse=()=>{
  const match=cards.find(card=>[...card.querySelectorAll('h3 span')].some(s=>s.textContent.trim()===courseField.value.trim()));
  form.elements.course_code.value=match?.querySelector('.eyeline')?.textContent.split('·')[0].trim()||'';
 };
 updateCourse();courseField.addEventListener('input',updateCourse);
 form.addEventListener('submit',updateCourse);
}

if(lib){
 el('expand8').onclick=()=>{expanded8=true;filter();const first=cards.find(x=>Number(x.style.order)===18);first?.querySelector('h3 a')?.focus()};
 if(params.get('partner')||params.get('route'))el('morefilters').open=true;
}
if(form){
 document.querySelectorAll('a[href*="?course="][href$="#register"]').forEach(a=>a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return;
  const url=new URL(a.href),k=url.searchParams.get('course'),c=byKey(k);if(!c)return;
  e.preventDefault();form.elements.course.value=c.querySelector('h3 .'+t('en','zh')).textContent;
  form.elements.course.dispatchEvent(new Event('input'));history.pushState(null,'',url);el('register').scrollIntoView()
 }));
}
if(location.hash==='#quiz'&&el('quiz'))el('quiz').open=true;
if(location.hash==='#credential-example'&&el('credential-example'))el('credential-example').open=true;

if(form)el('lang').addEventListener('click',()=>{
 const field=form.elements.course;
 const c=cards.find(card=>[...card.querySelectorAll('h3 span')].some(x=>x.textContent.trim()===field.value.trim()));
 if(c){field.value=c.querySelector('h3 .'+t('en','zh')).textContent;field.dispatchEvent(new Event('input'))}
});
if(lib)for(const label of document.querySelectorAll('.listing .choose')){
 const box=label.closest('.card7');box.append(label)
}

if(form&&params.has('courses')){
 const selected10=[...new Set(params.get('courses').split(','))].map(byKey).filter(Boolean);
 if(selected10.length){
 const input=form.elements.course;
 const names=()=>selected10.map(c=>c.querySelector('h3 .'+t('en','zh')).textContent.trim()).join(' / ');
 let value=names();input.value=value;
 const codes=()=>{if(input.value===value)form.elements.course_code.value=selected10.map(c=>c.querySelector('.eyeline').textContent.split('·')[0].trim()).join(',')};
 codes();input.addEventListener('input',codes);form.addEventListener('submit',codes);
 el('lang').addEventListener('click',()=>{if(input.value===value){value=names();input.value=value;codes()}});
 }
}

const meta11={"en": ["Practical training in auditing, carbon, ESG and workplace safety", "Learn online or join a class in Singapore or Malaysia. English and Mandarin options vary by course.", "https://www.enerstaysustainability.com/en/training/"], "zh": ["审核、碳管理、ESG 与职业安全实操培训", "在新加坡、马来西亚参加培训，或在线自学。中文和英文授课安排见各门课程。", "https://www.enerstaysustainability.com/zh/training/"]};
if(el('audience11')){
 const who=el('audience11'),goal=form.elements.course;
 const labels={individual:['Myself','个人'],team:['A company team','企业团队'],school:['A school','学校']};
 const prompts={individual:['Help choosing a course','个人选课咨询'],team:['In-house training quote','企业内训报价'],school:['Study programme enquiry','学校研学咨询']};
 function audience11(){
  for(const o of who.options)o.textContent=t(...labels[o.value]);
  if(!goal.value.trim()||Object.values(prompts).flat().includes(goal.value)){goal.value=t(...prompts[who.value]);goal.dispatchEvent(new Event('input'))}
 }
 function edition11(){
  const [title,desc,url]=meta11[t('en','zh')];
  document.title=title;
  document.querySelector('[property="og:title"]').content=title;
  document.querySelector('[property="og:url"]').content=url;
  document.querySelector('link[rel=canonical]').href=url;
  document.querySelectorAll('meta[name=description],meta[property="og:description"]').forEach(x=>x.content=desc);
  if(root.dataset.edition){const u=new URL(location.href);u.pathname=new URL(url).pathname;u.searchParams.delete('lang');history.replaceState(null,'',u);root.dataset.edition=t('en','zh')}
  for(const a of document.querySelectorAll('a[href^="courses/"],a[href^="training.html"],a[href^="course-library.html"]'))a.setAttribute('href','/'+a.getAttribute('href'));
  audience11()
 }
 who.onchange=audience11;
 document.querySelector('.team9').onclick=()=>{who.value='team';audience11()};
 el('lang').addEventListener('click',edition11);
 edition11()
}

(()=>{
const toggle=el('lang'),lang=()=>t('en','zh');
if(!form){
 const sync=()=>{let url=new URL(location.href);url.pathname=url.pathname.replace(/^\/(zh|en)\//,'/'+t('zh','en')+'/');url.searchParams.delete('lang');toggle.href=url.href};
 sync();toggle.addEventListener('click',e=>{sync();e.stopImmediatePropagation()},true);
}else{
 toggle.addEventListener('click',e=>e.preventDefault(),true);
 const tab=el('classroom').querySelector('.tabs12'),buttons=[...tab.children];
 const show=b=>buttons.forEach(a=>{a.setAttribute('aria-pressed',a===b);el(a.getAttribute('aria-controls')).hidden=a!==b});
 tab.hidden=false;buttons.forEach(b=>b.onclick=()=>show(b));show(buttons[0]);
 const identity=el('audience11');
 function fields(){
 for(const [parent,visible] of [['size12',identity.value!=='individual'],['school12',identity.value==='school']]){
  const field=el(parent);field.hidden=!visible;field.querySelector('input').disabled=!visible
 }}
 identity.addEventListener('change',fields);document.querySelector('.team9').addEventListener('click',fields);fields();
 function update(){
 const ll=lang();
 for(const a of [...document.querySelectorAll('a[href]'),...el('cards').content.querySelectorAll('a[href]')]){
  let h=a.getAttribute('href');
  if(h.startsWith('mailto:')&&h.includes('subject=')){a.href=h.split('?')[0]+'?subject='+encodeURIComponent(t('Training enquiry','培训咨询')+' · Enerstay Academy');continue}
  if(h.startsWith('#')||a.origin!==location.origin||a===toggle)continue;
  let u=new URL(a.href);
  if(/^\/(en|zh)\//.test(u.pathname))u.pathname=u.pathname.replace(/^\/(en|zh)\//,'/'+ll+'/');
  else if(/^\/(courses\/[^/]+|training|course-library|academy-guides|academy-partners)\.html$/.test(u.pathname))u.pathname='/'+ll+'/'+u.pathname.slice(1,-5)+'/';
  else if(u.pathname.endsWith('.html')||u.pathname.endsWith('/'))u.searchParams.set('lang',ll);
  a.href=u.href
 }
 toggle.href='/'+t('zh','en')+'/training/'+location.search+location.hash;
 toggle.setAttribute('aria-label',t('切换到中文','Switch to English'));
 document.querySelector('.catalog-hero-media img').alt=t('A presenter leads a workshop with learners at shared tables','讲师在工作坊中与学员交流');
 document.querySelector('#credential-example img').alt=t('Redacted sample certificate','课程证书脱敏示例');
 form.elements._subject.value=t('Academy intake enquiry','学院课程咨询')
 }
 update();toggle.addEventListener('click',update)
}
})();
