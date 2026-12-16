const subjects={"audit": ["Audit & assurance", "审核与鉴证"], "carbon": ["Carbon & climate", "碳管理与气候"], "product": ["Products & industry", "产品与工业"], "online": ["Online learning", "在线学习"], "esg": ["ESG & procurement", "ESG 与采购"], "safety": ["Workplace safety", "职业安全健康"], "study": ["Study programmes", "研学课程"], "partner": ["Partner pathways", "合作课程"]};
(()=>{
 const doc=document.documentElement, storage='enerstay-language-v3',cache='academy-public-counts-v1';
 const read=(k)=>{try{return localStorage.getItem(k)}catch{return null}},write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const params=new URLSearchParams(location.search);
 const el=id=>document.getElementById(id),list=[...document.querySelectorAll('.catalogitem')],ranking=el('ranking'),topic=el('topic'),query=el('query');
 let zh=(params.get('lang')||read(storage))==='zh', counts=null,failed=false;
 const tr=(en,cn)=>zh?cn:en;
 const slug=a=>a.pathname.split('/').pop().split('.')[0];
 const fmt=n=>Number(n).toLocaleString(zh?'zh-CN':'en');
 function filter(){
  if(!list.length)return;
  let visible=0; const clean=v=>v.toLowerCase().replace(/[\s/._:-]/g,'');const needle=clean(query.value);
  for(const a of list){a.hidden=!!(topic.value&&a.dataset.topic!==topic.value)||!clean(a.textContent+' '+slug(a)).includes(needle);if(!a.hidden)visible++}
  el('total').textContent=tr(visible+' courses',visible+' 门课程');
 }
 function renderStats(){
  const label=n=>tr(fmt(n)+' downloads','已下载 '+fmt(n)+' 次');
  const wait=failed?tr('Download counts are temporarily unavailable.','下载数据暂时不可用。'):tr('Loading download counts…','正在加载下载统计…');
  document.querySelectorAll('[data-count]').forEach(e=>{const n=counts?.[e.dataset.count];e.textContent=n==null?wait:tr(label(n)+' across both PDFs', '中英文 PDF 合计'+label(n))});
  if(!ranking)return;
  ranking.replaceChildren();
  const best=counts?list.filter(a=>counts[slug(a)]>0).sort((a,b)=>counts[slug(b)]-counts[slug(a)]).slice(0,3):[];
  if(!best.length){const p=document.createElement('p');p.textContent=counts?tr('The first downloads will appear here.','有下载记录后，这里会显示热门课程。'):wait;ranking.append(p);return}
  best.forEach((a,i)=>{const link=document.createElement('a'),pos=document.createElement('b'),name=document.createElement('span'),score=document.createElement('small');link.href=a.href;pos.textContent='0'+(i+1);name.textContent=a.querySelector('h3 .'+(zh?'zh':'en')).textContent;score.textContent=label(counts[slug(a)]);name.append(score);link.append(pos,name);ranking.append(link)})
 }
 function language(){
  doc.lang=zh?'zh-CN':'en';
  document.title=document.querySelector('h1 .'+(zh?'zh':'en')).textContent+' | Enerstay Academy';
  if(topic){const last=topic.value;topic.replaceChildren(new Option(tr('All subjects','全部主题'),''));for(const [k,v] of Object.entries(subjects))topic.add(new Option(v[zh?1:0],k));topic.value=last;filter()}
  renderStats();
 }
 el('lang').onclick=()=>{zh=!zh;write(storage,zh?'zh':'en');const url=new URL(location.href);if(url.searchParams.has('lang')){url.searchParams.set('lang',zh?'zh':'en');history.replaceState(null,'',url)}language()};
 if(query){query.oninput=filter;topic.onchange=filter}
 language();
 async function load(){
  let last;try{last=JSON.parse(read(cache))}catch{}
  if(last?.values&&Date.now()-last.time<300000){counts=last.values;renderStats();return}
  const endpoint='https://api.github.com/repos/liyuanzhe1227/EnerstaySustain/releases/';
  async function get(path){const r=await fetch(endpoint+path,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)});if(!r.ok)throw Error();return r.json()}
  try{
   const release=await get('tags/academy-factsheets-v1');
   let assets=release.assets;
   if(assets.length<112){assets=[];for(let i=1;i<=3;i++){const page=await get(release.id+'/assets?per_page=100&page='+i);assets.push(...page);if(page.length<100)break}}
   const values={},seen=new Set();
   for(const asset of assets){const m=/^Enerstay-([a-z0-9-]+)-(EN|ZH)\.pdf$/.exec(asset.name);if(!m||seen.has(asset.name)||!Number.isSafeInteger(asset.download_count))continue;seen.add(asset.name);values[m[1]]=(values[m[1]]||0)+asset.download_count}
   if(seen.size<112)throw Error();
   counts=values;write(cache,JSON.stringify({time:Date.now(),values}));
  }catch{failed=true}
  renderStats();
 }
 load();
})();
