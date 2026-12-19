(()=>{
 const root=document.documentElement, toggle=document.getElementById('lang'),cn=()=>root.lang.startsWith('zh');
 function sync(){
  const alt=cn()?'en':'zh',url=new URL(location.href);
  url.pathname=url.pathname.replace(/^\/(en|zh)\//,'/'+alt+'/');url.searchParams.delete('lang');
  toggle.href=url.href;toggle.lang=alt;toggle.textContent=cn()?'English':'中文';toggle.removeAttribute('aria-label')
 }
 sync();window.addEventListener('hashchange',sync);window.addEventListener('pageshow',sync);toggle.addEventListener('pointerdown',sync);
 new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['lang']});
 const read=()=>{try{return sessionStorage.getItem('academy-fees')==='MYR'?'MYR':'SGD'}catch{return 'SGD'}};
 let currency=read();
 const fee=(v,c=currency)=>v.fees.find(p=>p.startsWith(c+' '))||v.fees[0]||'';
 const url=(source,c=currency)=>source.replace(/factsheets\/(?:SGD\/|MYR\/)?/,'factsheets/'+c+'/');
 window.academyFees={fee,url,current:()=>currency};
 const main=document.querySelector('main');
 function apply(box){
  for(const el of box.querySelectorAll('[data-myr]:not([data-other])')){
   const n=el.lastChild;
   if(n?.nodeType===Node.TEXT_NODE)n.data=el.dataset[currency.toLowerCase()];
  }
  for(const el of box.querySelectorAll('.amount8')){
   const n=el.firstChild;
   if(n?.nodeType!==Node.TEXT_NODE)continue;
   const m=n.data.match(/^(SGD [\d,–]+) \/ (MYR [\d,–]+)$/);
   if(m){el.dataset.localSgd=m[1];el.dataset.localMyr=m[2]}
   if(el.dataset.localSgd)n.data=currency==='MYR'?el.dataset.localMyr:el.dataset.localSgd;
  }
  for(const a of box.querySelectorAll('a.pdf[data-key]')){
   if(a.dataset.market||a.closest('article')?.querySelector('[data-local-myr],.amount8 [data-myr]')||main.querySelector('.course8 [data-myr]')){
    a.dataset.market=currency;a.href=url(a.href)
   }
  }
 }
 function prices(){
  apply(main);
  const cards=document.getElementById('cards')?.content;if(cards)apply(cards);
  for(const b of document.querySelectorAll('.money13 button'))b.setAttribute('aria-pressed',String(b.textContent===currency));
  for(const p of document.querySelectorAll('.money13 span'))p.textContent=cn()?'显示币种':'Show fees in';
  for(const img of document.querySelectorAll('[data-preview]'))img.src='/assets/preview-'+img.parentNode.dataset.guide+'-'+(cn()?'zh':'en')+'.webp';
  document.dispatchEvent(new Event('academyfees'));
 }
 for(const h of main.querySelectorAll('#learning-routes>h2,#dates>h2,.heading.title8 h1,.course8>.eyeline')){
  const wrap=document.createElement('div');wrap.className='feehead15';h.before(wrap);wrap.append(h);
  const row=document.createElement('div');row.className='money13';row.append(document.createElement('span'));
  for(const code of ['SGD','MYR']){
   const b=document.createElement('button');b.type='button';b.textContent=code;
   b.onclick=()=>{currency=code;try{sessionStorage.setItem('academy-fees',code)}catch{}prices()};
   row.append(b)
  }
  wrap.append(row)
 }
 prices();toggle.addEventListener('click',prices);
 window.addEventListener('pageshow',e=>{if(e.persisted){currency=read();prices()}});
})();
