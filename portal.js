(()=>{
const folders=[...document.querySelectorAll('.navfolder')];
document.addEventListener('click',e=>{for(const f of folders)if(!f.contains(e.target)||e.target.closest('a'))f.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){for(const f of folders)if(f.open){f.open=false;f.querySelector('summary').focus()}}});
document.addEventListener('focusin',e=>folders.forEach(f=>{if(!f.contains(e.target))f.open=false}));
const summary=document.querySelector('#filterSummary');
if(summary){
 const update=()=>{const cn=document.documentElement.lang.startsWith('zh'),v=['route','topic','mode','level','partner'].map(k=>document.getElementById(k)).filter(s=>s?.value).map(s=>s.selectedOptions[0]?.textContent);let q=document.querySelector('#query').value.trim();if(q)v.push(q);summary.textContent=(cn?'当前筛选　':'Showing · ')+(v.join(' / ')||(cn?'全部课程':'All courses'))};
 new MutationObserver(update).observe(document.getElementById('total'),{childList:true,subtree:true});update()
}
})();
(()=>{
 const dock=document.querySelector('.mobile.dock'),hero=document.querySelector('.catalog-hero');
 if(dock&&hero)new IntersectionObserver(([entry])=>dock.classList.toggle('ready',entry.boundingClientRect.bottom<0)).observe(hero);
 const lang=new URLSearchParams(location.search).get('lang');
 if(!document.documentElement.dataset.edition&&['en','zh'].includes(lang)&&typeof renderLanguage==='function'&&!document.body.classList.contains('academy-page'))renderLanguage(lang)
})();
(()=>{
 const ref=document.querySelector('#statement-ref'),mail=document.querySelector('#check-mail');
 if(!ref||!mail)return;
 ref.value=(new URLSearchParams(location.search).get('ref')||'').replace(/[\x00-\x1F\x7F]/g,'').slice(0,96);
 const update=()=>{
  const cn=document.documentElement.lang.startsWith('zh'),id=ref.value.trim(),
   subject=(cn?'申请核验声明 ':'Statement check ')+id,
   body=cn?'声明编号 '+id+'\n主体或持有人姓名 \n签发日期 \n请确认声明的版本、适用范围、当前状态和标志使用许可。':'Statement reference '+id+'\nEntity or holder \nIssue date \nPlease confirm the version, scope, current status and any permission to display the mark.';
  mail.href='mailto:enquiries@enerstaysustainability.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 };
 ref.addEventListener('input',update);
 new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});update()
})();
if(typeof translations!=='undefined'&&translations.zh){
 const rewrite={
 '连接可持续证据准备与独立决定的清晰路径':'从提交证据到独立评审，了解 Trustmark 试点',
 '合作伙伴与试点体系':'SEC 合作与 Trustmark 试点',
 'Enerstay 已与 Singapore Environment Council（SEC）签署可持续发展相关服务合作协议。ENERSTAY TRUSTMARK™ 仍为独立治理的自有试点体系。':'Enerstay 已与新加坡环境理事会（SEC）签署可持续发展服务合作协议。ENERSTAY TRUSTMARK™ 是由 Enerstay 独立管理的试点项目。',
 'SEC 合作协议已签署 · Trustmark 试点治理持续推进':'已与 SEC 签约 · Trustmark 试点规则仍在评审中',
 'Trustmark 重要状态说明':'Trustmark 目前处于什么阶段？',
 '拟定流程由明确职能分别承担受理、评估、技术复核、批准与持续控制。':'按拟定流程，申请受理、证据评估、技术复核、批准和后续监督由不同团队分工负责。',
 '独立技术复核与获授权批准职能':'独立技术复核人员与授权审批人',
 '个受控流程步骤':'个评审与管理步骤',
 '多专业协同的交付团队':'认识我们的跨专业团队',
 '应用科研与技术洞见':'应用研究与技术分析',
 '国际标准与本地项目路径':'国际标准与本地项目指南',
 '用清晰角色保障独立工作的可信度':'我们如何划分职责、保持独立',
 '面向专业实践的审核指导书':'审核实务指南'
 };
 for(const [key,value] of Object.entries(translations.zh))if(Object.hasOwn(rewrite,value))translations.zh[key]=rewrite[value];
 if(document.documentElement.lang.startsWith('zh'))document.querySelectorAll('[data-i18n]').forEach(el=>{if(Object.hasOwn(rewrite,el.textContent))el.textContent=rewrite[el.textContent]});
}
