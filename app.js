/* =========================================================
   app.js — page orchestration (zerve pbix-aligned charts)
   ========================================================= */
(function(){
const S=window.ZERVE, C=window.CHARTS, g=window.gsap;
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const STATIC=/[?&]static\b/.test(location.search);
window.__STATIC=STATIC;
const fmt=C.thousands;
const BLUE=C.C.blue, AMBER=C.C.amber, MUTED=C.C.muted, GREEN=C.C.green;

if(g && window.ScrollTrigger) g.registerPlugin(window.ScrollTrigger);

const tip=document.getElementById('tip');
window.tipShow=(x,y,html)=>{tip.innerHTML=html;tip.style.left=x+'px';tip.style.top=y+'px';tip.style.opacity=1;};
window.tipHide=()=>{tip.style.opacity=0;};
window.addEventListener('error',()=>{document.querySelectorAll('.reveal').forEach(e=>e.style.opacity=1);});

/* SQL highlight */
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
const KW=/(--[^\n]*)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|GROUP|ORDER|BY|HAVING|LIMIT|JOIN|LEFT|RIGHT|INNER|OUTER|ON|AS|AND|OR|NOT|IN|IS|NULL|WITH|CASE|WHEN|THEN|ELSE|END|OVER|PARTITION|ROWS|RANGE|BETWEEN|UNBOUNDED|PRECEDING|FOLLOWING|CURRENT|ROW|DISTINCT|DESC|ASC|CAST|DECIMAL|UNION|ALL|INTERVAL|EXISTS)\b|\b(SUM|COUNT|AVG|MIN|MAX|ROUND|DATE_FORMAT|STR_TO_DATE|DATEDIFF|TIMESTAMPDIFF|TIMESTAMPADD|ROW_NUMBER|RANK|PERCENT_RANK|LAG|LEAD|SUBSTRING_INDEX|GROUP_CONCAT|CONCAT|COALESCE|IFNULL|DATE_ADD|DATE_SUB|GREATEST|LEAST)\b(?=\s*\()|\b(\d+(?:\.\d+)?)\b/g;
document.querySelectorAll('pre.sql').forEach(pre=>{
  const raw=pre.textContent;let out='',last=0,m;KW.lastIndex=0;
  while((m=KW.exec(raw))){out+=esc(raw.slice(last,m.index));const t=m[0];let cls='';
    if(m[1])cls='k-com';else if(m[2])cls='k-str';else if(m[3])cls='k-sql';else if(m[4])cls='k-fn';else if(m[5])cls='k-num';
    out+=cls?`<span class="${cls}">${esc(t)}</span>`:esc(t);last=m.index+t.length;}
  out+=esc(raw.slice(last));pre.innerHTML=out;
});

/* copy */
document.querySelectorAll('.code').forEach(box=>{const btn=box.querySelector('.copy-btn');if(!btn)return;
  btn.addEventListener('click',()=>{const t=box.querySelector('pre').innerText;
    navigator.clipboard?.writeText(t).then(()=>{btn.textContent='已复制';setTimeout(()=>btn.textContent='复制',1400);}).catch(()=>{});});});

/* progress + nav */
const prog=document.querySelector('.progress');const links=[...document.querySelectorAll('.nav-links a')];
const secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
function onScroll(){const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);if(prog)prog.style.width=(p*100)+'%';}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id));}});},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>io.observe(s));}

function reveal(){const els=[...document.querySelectorAll('.reveal')];
  if(reduce||STATIC||!g){els.forEach(e=>e.style.opacity=1);return;}
  if(window.ScrollTrigger){window.ScrollTrigger.batch('.reveal',{start:'top 88%',once:true,onEnter:b=>g.to(b,{opacity:1,y:0,duration:.6,stagger:.06,ease:'power2.out',overwrite:true})});g.set(els,{y:18});}
  else els.forEach(e=>e.style.opacity=1);}
function counter(el,to,dec,suffix){if(reduce||STATIC||!g){el.textContent=to.toLocaleString('en-US',{maximumFractionDigits:dec||0})+(suffix||'');return;}
  const o={v:0};const st=window.ScrollTrigger?{scrollTrigger:{trigger:el,start:'top 92%',once:true}}:{};
  g.to(o,{v:to,duration:1.3,ease:'power2.out',...st,onUpdate(){el.textContent=o.v.toLocaleString('en-US',{maximumFractionDigits:dec||0})+(suffix||'');}});}
function legend(id,items){const host=document.getElementById(id);if(!host)return;const d=document.createElement('div');d.className='legend';
  d.innerHTML=items.map(([c,t])=>`<span><i style="background:${c}"></i>${t}</span>`).join('');host.insertAdjacentElement('afterend',d);}
const $=id=>document.getElementById(id);
const TWO=[{name:'发布作品者',color:BLUE},{name:'跑通计算者',color:AMBER}];

/* ================= BUILD ================= */
try{
const M=S.meta;

/* ---- funnel ---- */
C.funnel($('chart-funnel'),{stages:S.funnel.stages,h:430,ml:138,mr:142,aria:'用户触达漏斗'});

/* ---- profile quad ---- */
function profile(id,key,ml,aria,xMax){
  const d=S.profile[key];
  C.hgrouped($(id),{
    items:d.labels.map(l=>({label:l})),
    series:[{name:'发布作品者',color:BLUE,values:d.pub},{name:'跑通计算者',color:AMBER,values:d.run}],
    ml:ml,rowH:28,xMax:xMax,xFmt:v=>v+'%',fmt:v=>v.toFixed(1)+'%',aria
  });
}
profile('chart-country','country',128,'国家/地区事件占比');
profile('chart-os','os',104,'操作系统事件占比（客户端）',100);
profile('chart-device','device',96,'设备类型事件占比',100);
profile('chart-tool','tool',178,'Agent 工具调用结构');
legend('chart-country',[[BLUE,'发布作品者'],[AMBER,'跑通计算者']]);

/* ---- behavior ---- */
function behaviorChart(id,key,aria,fmtFn,xFmt){
  C.hgrouped($(id),{
    items:S.behavior.labels.map((l,i)=>({label:l,sub:S.behavior.raw[i]})),
    series:[{name:'发布作品者',color:BLUE,values:S.behavior[key].pub},{name:'跑通计算者',color:AMBER,values:S.behavior[key].run}],
    ml:196,rowH:27,xFmt:xFmt,fmt:fmtFn,aria
  });
}
behaviorChart('chart-behavior-pct','pct','Top 行为事件占比对比',v=>v.toFixed(1)+'%',v=>v+'%');
behaviorChart('chart-behavior-perperson','perperson','Top 行为人均次数对比',v=>fmt(v),v=>fmt(v));
legend('chart-behavior-pct',[[BLUE,'发布作品者'],[AMBER,'跑通计算者']]);
legend('chart-behavior-perperson',[[BLUE,'发布作品者'],[AMBER,'跑通计算者']]);

/* ---- layer 1: action depth ---- */
C.lineChart($('chart-action'),{
  labels:S.depth.action.labels,h:330,every:1,tip:true,yMin:0,yMax:36,
  yFmt:v=>v+'%',labelFmt:v=>v.toFixed(1)+'%',dataLabels:true,
  series:[{name:'发布率',color:BLUE,values:S.depth.action.rate,area:true}],
  aria:'手动动作个数与发布率'
});

/* ---- layer 2 ---- */
C.groupedBars($('chart-sessions-group'),{
  labels:S.depth.group.labels,h:290,every:1,tip:true,
  colors:[MUTED,BLUE],yFmt:v=>v.toFixed(1),
  series:[{name:'人均会话',color:BLUE,values:S.depth.group.sessions}],
  aria:'零动作组与有动作组人均会话'
});
C.groupedBars($('chart-single-visit'),{
  labels:S.depth.group.labels,h:290,every:1,tip:true,
  colors:[MUTED,AMBER],yFmt:v=>v+'%',
  series:[{name:'单次来访占比',color:AMBER,values:S.depth.group.single}],
  aria:'零动作组与有动作组单次来访占比'
});
C.lineChart($('chart-session-rate'),{
  labels:S.depth.sessions.labels,h:300,every:1,tip:true,yMin:0,yMax:8.6,
  yFmt:v=>v+'%',labelFmt:v=>v.toFixed(2)+'%',dataLabels:true,
  series:[{name:'发布率',color:AMBER,values:S.depth.sessions.rate,area:true}],
  aria:'发布率与会话数'
});

/* ---- layer 3 ---- */
C.hgrouped($('chart-first'),{
  items:S.depth.first.labels.map(l=>({label:l})),
  series:[{name:'回访率（会话≥2次）',color:BLUE,values:S.depth.first.revisit},{name:'发布率',color:AMBER,values:S.depth.first.publish}],
  ml:196,rowH:36,xFmt:v=>v+'%',fmt:v=>v.toFixed(1)+'%',aria:'首次会话行为与回访率发布率'
});
legend('chart-first',[[BLUE,'回访率（会话≥2次）'],[AMBER,'发布率']]);
C.hbars($('chart-exits'),{
  items:S.depth.exits.labels.map((l,i)=>({label:l,value:S.depth.exits.values[i],color:i===0?AMBER:BLUE})),
  rowH:28,ml:142,h:300,fmt:fmt,aria:'单次会话结束前最后事件'
});

}catch(e){console.error('chart build failed',e);}

document.querySelectorAll('[data-count]').forEach(el=>{const to=+el.getAttribute('data-count'),dec=+(el.getAttribute('data-dec')||0),suf=el.getAttribute('data-suffix')||'';counter(el,to,dec,suf);});
reveal();
if(window.ScrollTrigger)setTimeout(()=>window.ScrollTrigger.refresh(),600);
window.addEventListener('load',()=>{if(window.ScrollTrigger)window.ScrollTrigger.refresh();});
})();
