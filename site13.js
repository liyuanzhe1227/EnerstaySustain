(()=>{
 const root=document.documentElement, toggle=document.getElementById('lang'),cn=()=>root.lang.startsWith('zh');
 function sync(){
  const alt=cn()?'en':'zh',url=new URL(location.href);
  url.pathname=url.pathname.replace(/^\/(en|zh)\//,'/'+alt+'/');url.searchParams.delete('lang');
  toggle.href=url.href;toggle.lang=alt;toggle.textContent=cn()?'English':'中文';toggle.removeAttribute('aria-label')
 }
 sync();window.addEventListener('hashchange',sync);window.addEventListener('pageshow',sync);toggle.addEventListener('pointerdown',sync);
 new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['lang']});
 if(!document.querySelector('.routes8'))return;
 const saved=new WeakMap();let currency='SGD';
 function prices(){
  for(const el of document.querySelectorAll('.routes8 td:nth-child(4),.dates8 td:last-child')){
   const nodes=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
   while(nodes.nextNode()){
    const x=nodes.currentNode;if(!saved.has(x))saved.set(x,x.data);
    x.data=saved.get(x).replace(/(SGD [\d,–]+)\s*\/\s*(MYR [\d,–]+)/g,currency==='SGD'?'$1':'$2')
   }
  }
  for(const b of document.querySelectorAll('.money13 button'))b.setAttribute('aria-pressed',String(b.textContent===currency));
  for(const p of document.querySelectorAll('.money13 span'))p.textContent=cn()?'仅以新元或欧元报价的课程保留原币种。':'SGD-only and EUR fees stay in their original currency.';
  for(const img of document.querySelectorAll('[data-preview]'))img.src='/assets/preview-'+img.parentNode.dataset.guide+'-'+(cn()?'zh':'en')+'.webp'
 }
 for(const table of document.querySelectorAll('.routes8,#dates > .dates8')){
  const row=document.createElement('div');row.className='money13';row.append(document.createElement('span'));
  for(const code of ['SGD','MYR']){const b=document.createElement('button');b.type='button';b.textContent=code;b.onclick=()=>{currency=code;prices()};row.append(b)}
  table.before(row)
 }
 prices();toggle.addEventListener('click',prices)
})();
