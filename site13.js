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
 let currency='SGD';
 try{if(sessionStorage.getItem('academy-fees')==='MYR')currency='MYR'}catch{}
 function prices(){
  for(const el of document.querySelectorAll('[data-myr]:not([data-other])')){
   const price=el.dataset[currency.toLowerCase()];
   if(el.lastChild?.nodeType===Node.TEXT_NODE)el.lastChild.data=price;
  }
  for(const b of document.querySelectorAll('.money13 button'))b.setAttribute('aria-pressed',String(b.textContent===currency));
  for(const p of document.querySelectorAll('.money13 span'))p.textContent=cn()?'显示币种':'Show fees in';
  for(const img of document.querySelectorAll('[data-preview]'))img.src='/assets/preview-'+img.parentNode.dataset.guide+'-'+(cn()?'zh':'en')+'.webp'
 }
 for(const table of document.querySelectorAll('.routes8,#dates > .dates8')){
  const row=document.createElement('div');row.className='money13';row.append(document.createElement('span'));
  for(const code of ['SGD','MYR']){const b=document.createElement('button');b.type='button';b.textContent=code;b.onclick=()=>{currency=code;try{sessionStorage.setItem('academy-fees',code)}catch{}prices()};row.append(b)}
  table.before(row)
 }
 prices();toggle.addEventListener('click',prices)
})();
