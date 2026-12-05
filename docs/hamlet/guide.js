'use strict';
const $=s=>document.querySelector(s);
const main=$('main'), dialog=$('dialog'), content=$('#content');
const nav={setup:'Setup',play:'Play',scoring:'Scoring',reference:'Reference'};
const names={...nav,glossary:'Building glossary',book:'Rulebook'};
const url=id=>'#'+encodeURIComponent(id);
const title=id=>names[id]||topics[id]?.title;
const symbols={setup:'scroll',play:'donkey',reference:'book',glossary:'house',book:'book'};
let count=0;
try{count=Number(localStorage.getItem('hamlet.players'))}catch{}
if(![2,3,4].includes(count))count=0;
let current,step,zoom=100,focusArea;
let helpReturn=null;
let renderedHash;
let pendingSetupStep;
const progressByCount={};

function setupProgress(players){
 if(!Object.hasOwn(progressByCount,players)){
  try{progressByCount[players]=Number(localStorage.getItem('hamlet.setup.'+players))}catch{}
 }
 const value=progressByCount[players];
 return Number.isInteger(value)&&value>=1&&value<=16?value:0;
}
function saveSetupProgress(players,value){
 progressByCount[players]=value;
 try{localStorage.setItem('hamlet.setup.'+players,value)}catch{}
}
const pdf='hamlet-rulebook-retail-v1.5b.pdf';
const pdfLink=(page,label='Open the rulebook PDF')=>
 `<a href="${pdf}${page?'#page='+page:''}" target="_blank" rel="noopener">${label} ↗</a>`;
const imageRecovery=page=>`<p class="image-recovery" hidden>The page image could not load. <button data-retry-image>Retry image</button> ${pdfLink(page)}</p>`;
const source=p=>'pages/'+p+'.webp';
function crop([p,x,y,w,h],label){
 return `<figure style="aspect-ratio:${w}/${h}"><img alt="${label}, original rulebook page ${p}" src="${source(p)}" style="width:${60000/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></figure>${imageRecovery(p)}`;
}
const pageLink=(p,area=[])=>`<button data-area="${area.join(',')}" class="paperlink" data-page="${p}">${icon('book')} Rulebook · p. ${p} ↗</button>`;
function excerpts(rows){
 return rows.map(([label,...areas])=>areas.map(area=>crop(area,label)+pageLink(area[0],area)).join('')).join('');
}
function card(id,caption=''){
 return `<a class="card" href="${url(id)}">${icon(symbols[id]||topics[id].icon)}<span>${title(id)}${caption?'<small>'+caption+'</small>':''}</span><svg class="arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></a>`;
}
const grid=ids=>'<div class="grid">'+ids.map(id=>card(id)).join('')+'</div>';
function heading(context,text,help=true,trail=''){
 const crumbs=trail?`<div class="trail">${trail}</div>`:'';
 const note=context?`<div class="context">${context}</div>`:'';
 const button=help?`<button data-panel="help" class="help">${icon('book')} Help</button>`:'';
 return `<div class="heading"><div>${crumbs}<h1>${text}</h1>${note}</div>${button}</div>`;
}
// The landscape is the original cover illustration from the bundled retail rulebook.
function banner(){
 return `<section class="hero">
 <img src="village.webp" alt="" width="1565" height="1472" fetchpriority="high">
 <div><h1>Hamlet</h1><p>A village building game</p><span>Table guide for 2–4 players</span></div>
 </section>`;
}
function home(){
 return banner()+'<div class="grid home">'+card('setup','Prepare the table')+card('play','Choose any action')+card('scoring','Finish the game')+card('reference','Buildings, rules and pages')+'</div>';
}
function tablePreview(){
 if(step<6)return '';
 return `<details ${step===16?'open':''}><summary>Starting village · ${count} players</summary>
 <p>Each player starts with one villager and one donkey on the Church. The map simplifies tile shapes. See page 4 for the exact layout.</p>
 ${villageMap(true,count)}${pageLink(4,layout)}</details>`;
}
function setupView(){
 const choice=[2,3,4].map(n=>`<button data-count="${n}" aria-pressed="${count===n}">${n} players</button>`).join('');
 const index='<details class="index"><summary>All 16 steps</summary>'+setup.map((s,i)=>`<a href="#setup/${i+1}">${i+1}. ${s[1]}</a>`).join('')+'</details>';
 if(!step||!count){
  const saved=setupProgress(count);
  const actions=saved>1
   ? `<div class="row"><a class="primary" href="#setup/${saved}">Resume step ${saved} →</a><a href="#setup/1">Restart setup</a></div>`
   : '<a class="primary" href="#setup/1">Begin setup →</a>';
  return heading('Before play','Set up the village',false)+'<section class="sheet"><h2>How many players?</h2><div class="row">'+choice+'</div>'+
   (count?actions:'<p>Choose the size of your table to see the matching instructions.</p>')+'</section>'+index;
 }
 const [,label,hint]=setup[step-1];
 const layoutNote=count===2?'Use the Market marked for two players and the Church face marked 1–2.':
  `For ${count} players, use the Market marked 3–4 and the Church face marked 3–4, as shown in the map above. The printed example uses the two-player faces.`;
 const diagram=step===4?`<details><summary>Printed layout · two-player example</summary><p>${layoutNote}</p>${crop(layout,'Starting village')}${pageLink(4,layout)}</details>`:'';
 return heading(`Setup · ${count} players · Step ${step} of 16`,label)+`<progress max="16" value="${step}" aria-label="Setup progress"></progress>
 <section class="sheet">${setupMap(step,count)}<p class="hint">${typeof hint==='function'?hint(count):hint}</p>
 <details><summary>Printed instructions</summary>${excerpts([[label,setupCrop(step-1)]])}</details>${diagram}${tablePreview()}
 <div class="between"><a href="#setup${step>1?'/'+(step-1):''}">← Back</a><a class="primary" href="#${step===16?'play':'setup/'+(step+1)}">${step===16?'Start playing':'Done, next'} →</a></div></section>${index}<a href="#setup">Change player count</a>`;
}
function play(){
 const choices=['activate','build','road'].map(id=>`<li>${card(id)}</li>`).join('');
 return heading('','Play a turn')+`<section class="turn-diagram" aria-labelledby="turn-order">
 <div class="turn-order">
  <h2 id="turn-order"><a href="#turn">Turn order</a></h2>
  <ol class="turn-seats">
   <li>Starting player</li>
   <li>Next player</li>
   <li>Around the table</li>
  </ol>
  <p>One player at a time, clockwise. Each player takes one turn per round.</p>
 </div>
 <div class="turn-body">
  <h2>Your turn</h2>
  <div class="turn-actions">
   <section class="turn-donkeys" aria-labelledby="turn-donkeys">
    ${icon('donkey')}
    <h3 id="turn-donkeys"><a href="#donkeys">Move donkeys</a></h3>
    <strong>Optional · once per turn</strong>
    <p>In that one action, each of your donkeys may stay put or cross one road.</p>
    <p>Move them before, between, or after your villager actions.</p>
   </section>
   <section class="turn-villagers" aria-labelledby="turn-villagers">
    <h3 id="turn-villagers">${icon('person')} <a href="#villager">Activate a villager</a></h3>
    <p>Move an available villager along connected roads, or stay on its tile.</p>
    <strong class="turn-choose">Choose one action for this villager</strong>
    <ul class="turn-branches">${choices}</ul>
    <p class="turn-spent"><strong>Lay that villager down.</strong> Repeat with another available villager if you wish.</p>
   </section>
  </div>
 </div>
 <div class="turn-pass">
  ${icon('end')}
  <p><a href="#end">End your turn</a> and pass to the player on your left.</p>
 </div>
 </section>
 <details class="first-turn">
 <summary>Example first turn</summary>
 <ol>
  <li><a href="#donkeys">Move your donkey</a> from the Church across one road, for example to the Farm. You can also move it after your villager acts or leave it in place.</li>
  <li><a href="#villager">Move your villager</a> to the Town Hall along connected roads. Take the leftmost blueprint for free if you have room, then lay the villager down.</li>
  <li><a href="#end">End your turn</a> and pass to your left. In later turns, you can act with any other available villagers before passing.</li>
 </ol>
 </details>`+
 '<h2>Building shortcuts</h2>'+grid(['produce','refine','hall','market','church'])+
 '<h2>At the table</h2>'+grid(['transport','buy']);
}
function transport(){
 return `<section class="sheet"><h2>Try a delivery</h2><p>Tap either middle tile to add or remove your donkey.</p>
 ${transportMap()}<p role="status" id="delivery">Blocked at the second middle tile.</p></section>`;
}
function topicView(id,selectedRule){
 const t=topics[id],score=id==='scoring',entry=glossary.some(([name])=>name===id);
 const parent=entry?'glossary':['adjacent','roads','materials','milestones'].includes(id)?'reference':'play';
 const path={produce:'activate',refine:'activate',hall:'activate',market:'activate',church:'activate',blueprint:'hall',hire:'hall',sale:'market',beg:'church',deliver:'church',activate:'villager',build:'villager',road:'villager'};
 const trail=[];
 for(let k=path[id];k;k=path[k])trail.unshift(k);
 const back=[parent,...trail].map(k=>`<a href="${url(k)}">${title(k)}</a>`).join(' / ');
 const steps=t.steps.map(([label,...areas],i)=>`<details class="rule" id="rule-${i+1}" ${i===(selectedRule||1)-1?'open':''}>
 <summary><span class="number">${i+1}</span>${label}</summary>
 <p class="rule-answer">${answers[id][i]}</p>
 <details class="source-excerpt"><summary>Original rulebook excerpt</summary>${excerpts([[label,...areas]])}</details>
 </details>`).join('');
 const links=grid(t.related),first=['villager','activate','hall','market','church'].includes(id);
 return heading(score?'End of game':'',t.title,true,score?'':back)+actionMap(id)+
 (first?links:'')+(id==='transport'?transport():'')+
 '<section class="rules">'+(t.steps.length>1?'<button data-expand>Show all rules</button>':'')+steps+'</section>'+(first?'':links)+'<a class="back" href="#play">← All actions</a>';
}
const buildingList=[['hall','Starting building'],['market','Starting building'],['church','Starting building'],...glossary];
function searchBox(label){
 return `<div class="rule-search">
 <input type="search" placeholder="${label}…" aria-label="${label}">
 <button data-clear-search hidden>Clear search</button>
 </div><p id="result-count" class="search-count" role="status"></p>`;
}
function reference(){
 return heading('Look something up','Reference',false)+searchBox('Find a rule, action or building')+
 '<div id="reference-browse"><h2>Find a building or page</h2>'+grid(['glossary','book'])+
 '<h2>Move and build</h2>'+grid(['transport','adjacent','roads','turn'])+
 '<h2>Materials, purchases and scoring</h2>'+grid(['materials','milestones','buy','scoring'])+
 '</div><ul id="rule-results" class="rule-results" hidden></ul>'+
 '<p id="empty" hidden>No matching rules. Try a building name or a term like “bridge” or “award”.</p>'+
 '<h2>Original rulebook</h2>'+pdfLink(null,'Open retail v1.5b PDF');
}
function library(){
 return heading('','Building glossary',false,'<a href="#reference">Reference</a>')+searchBox('Find a building')+
 '<div class="grid library">'+buildingList.map(([id,g])=>card(id,g)).join('')+
 '</div><p id="empty" hidden>No matching buildings. Try a shorter name or a category such as “refinery”.</p>';
}
function book(){
 return heading('','Rulebook',false,'<a href="#reference">Reference</a>')+'<div class="pages">'+pages.map((name,i)=>`<button data-page="${i+1}"><img loading="lazy" src="${source(i+1)}" alt="">${i+1} · ${name}</button>`).join('')+'</div>';
}
function render(restore=true){
 if(dialog.open)dialog.close();
 helpReturn=null;
 focusArea=null;
 renderedHash=location.hash;
 let route;
 try{route=decodeURIComponent(location.hash.slice(1))}catch{route='home'}
 const match=route.match(/^setup\/(\d+)$/);
 step=match&&+match[1]>=1&&+match[1]<=16?+match[1]:0;
 const ruleRoute=route.match(/^([^/]+)\/(\d+)$/);
 const selectedRule=ruleRoute&&Object.hasOwn(topics,ruleRoute[1])&&+ruleRoute[2]>=1&&
  +ruleRoute[2]<=topics[ruleRoute[1]].steps.length?+ruleRoute[2]:0;
 current=match?'setup':selectedRule?ruleRoute[1]:route;
 pendingSetupStep=current==='setup'&&!count?step:0;
 if(current==='setup'&&step&&count)saveSetupProgress(count,step);
 const views={home,setup:setupView,play,reference,glossary:library,book};
 if(!Object.hasOwn(views,current)&&!Object.hasOwn(topics,current))current='home';
 const section=Object.hasOwn(nav,current)?current:current==='home'?'':['book','glossary','materials','adjacent','roads','milestones'].includes(current)||glossary.some(([id])=>id===current)?'reference':'play';
 $('nav').innerHTML=Object.entries(nav).map(([id,label])=>`<a href="#${id}" ${section===id?'aria-current="page"':''}>${label}</a>`).join('');
 main.innerHTML=views[current]?views[current]():topicView(current,selectedRule);
 document.title=(title(current)||'Table guide')+' · Hamlet';
 main.focus({preventScroll:true});
 const saved=window.history?.state?.guide;
 if(restore&&saved?.hash===renderedHash){
  const input=$('.rule-search input');
  if(input){input.value=saved.query;updateSearch(input);}
  const disclosures=main.querySelectorAll('details');
  disclosures.forEach((detail,i)=>{detail.open=Boolean(saved.disclosures[i]);});
  focusableLinks()[saved.link]?.focus({preventScroll:true});
  window.scrollTo(0,saved.scroll);
 }else if(selectedRule){
  const summary=$('#rule-'+selectedRule+' summary');
  summary.focus({preventScroll:true});
  summary.scrollIntoView({block:'start'});
 }else window.scrollTo(0,0);
}
function show(label,html,wide=false){
 $('#panelTitle').textContent=label;
 dialog.classList.toggle('wide',wide);
 content.innerHTML=html;
 if(!dialog.open)dialog.showModal();
 content.scrollTop=0;$('#close').focus();
}
function panel(kind){
 helpReturn=null;
 if(kind==='music')return show('The Village Bard','<p>Open music in a new tab. Streaming requires internet access.</p>'+music.map(([name,service,mood,link])=>`<a class="track" target="_blank" rel="noopener noreferrer" href="${link}">${icon('lute')}<span>${name} ↗<small>${service} · ${mood}</small></span></a>`).join(''));
 const id=current==='play'?'turn':current;
 const t=topics[id];
 if(current==='setup'&&step){
  const [,label,hint]=setup[step-1];
  show(label,`<p class="rule-answer">${typeof hint==='function'?hint(count):hint}</p>`+
   excerpts([[label,setupCrop(step-1)],...(step===4?[['Layout',layout]]:[])]));
 }else if(t){
  show(t.title,t.steps.map(([label,...areas],i)=>
   `<section class="help-rule"><h2>${label}</h2><p>${answers[id][i]}</p>
   <details><summary>Original rulebook excerpt</summary>${excerpts([[label,...areas]])}</details></section>`).join(''));
 }
}
function viewerCenter(viewer){
 const canvas=$('.pageCanvas');
 return [(viewer.scrollLeft+viewer.clientWidth/2)/canvas.offsetWidth,
  (viewer.scrollTop+viewer.clientHeight/2)/canvas.offsetHeight];
}
function setZoom(value,center){
 zoom=Math.max(100,Math.min(500,value));
 const viewer=$('.viewer');
 const canvas=$('.pageCanvas');
 canvas.style.width=zoom+'%';
 $('.controls output').textContent=zoom+'%';
 $('[data-zoom="-50"]').disabled=zoom===100;
 $('[data-zoom="50"]').disabled=zoom===500;
 viewer.scrollLeft=center[0]*canvas.offsetWidth-viewer.clientWidth/2;
 viewer.scrollTop=center[1]*canvas.offsetHeight-viewer.clientHeight/2;
}
function openPage(n){
 const [p,x,y,w,h]=focusArea||[];
 const cited=p===n;
 const mark=cited?`<div class="highlight" style="left:${x/6}%;top:${y/6}%;width:${w/6}%;height:${h/6}%"></div>`:'';
 show('Page '+n+' · '+pages[n-1],`<div class="controls">${helpReturn?'<button data-return>← Help</button>':''}
 <button data-page="${n-1}" ${n===1?'disabled':''} aria-label="Previous page">‹</button>
 <button data-zoom="-50" aria-label="Zoom out">−</button><output>100%</output>
 <button data-zoom="50" aria-label="Zoom in">+</button>
 <button data-page="${n+1}" ${n===12?'disabled':''} aria-label="Next page">›</button></div>
 <div class="viewer" tabindex="0" aria-label="Rulebook page ${n}"><div class="pageCanvas">${mark}<img alt="Rulebook page ${n}" src="${source(n)}"></div></div>${imageRecovery(n)}`,true);
 const viewer=$('.viewer');
 const fit=cited?Math.floor(Math.min(600/w,600*viewer.clientHeight/(h*viewer.clientWidth))*2)*50:100;
 setZoom(fit,cited?[(x+w/2)/600,(y+h/2)/600]:[.5,0]);
}
function focusableLinks(){
 return Array.from(main.querySelectorAll('a, summary, input, button')).filter(el=>el.getClientRects().length);
}
function saveEntry(){
 const history=window.history;
 if(!history||location.hash!==renderedHash)return;
 history.replaceState({...history.state,guide:{
  hash:renderedHash,query:$('.rule-search input')?.value||'',
  disclosures:Array.from(main.querySelectorAll('details'),el=>el.open),
  scroll:window.scrollY,link:focusableLinks().indexOf(document.activeElement)
 }},'');
}
function updateSearch(input){
 const query=input.value.trim().toLowerCase();
 const words=query.split(/\s+/);
 const matches=text=>words.every(word=>text.toLowerCase().includes(word));
 const clear=$('[data-clear-search]');
 clear.hidden=!input.value;
 let countMatches=0;
 if(current==='glossary'){
  main.querySelectorAll('.library a').forEach(el=>{
   el.hidden=!matches(el.textContent);
   if(!el.hidden)countMatches++;
  });
 }else{
  const results=$('#rule-results');
  $('#reference-browse').hidden=Boolean(query);
  results.hidden=!query;
  results.innerHTML=query?Object.entries(topics).flatMap(([id,topic])=>
   topic.steps.flatMap(([label],i)=>{
    const prefix=topic.title===label?'':topic.title+' · ';
    const summary=answers[id][i];
    return matches(prefix+label+' '+summary)
     ? [`<li><a href="${url(id)}/${i+1}">${prefix}${label}</a><p>${summary}</p></li>`] : [];
   })
  ).join(''):'';
  countMatches=results.children.length;
 }
 $('#empty').hidden=!query||countMatches>0;
 $('#result-count').textContent=query?`${countMatches} ${countMatches===1?'result':'results'}`:'';
}
$('.brand').insertAdjacentHTML('afterbegin',icon('church'));
$('#music').insertAdjacentHTML('afterbegin',icon('lute'));
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(e.target===dialog||btn?.id==='close')dialog.close();
 if(!btn)return;
 const d=btn.dataset;
 if(d.count){
  count=+d.count;try{localStorage.setItem('hamlet.players',count)}catch{}
  if(pendingSetupStep){render(false);}
  else if(setupProgress(count)>1){render(false);}
  else if(step===1){render(false);}
  else location.hash='setup/1';
 }else if(d.panel)panel(d.panel);
 else if(d.page){
  if(!dialog.open||!dialog.classList.contains('wide')){
   helpReturn=dialog.open?{
    scroll:content.scrollTop,
    link:Array.from(content.querySelectorAll('[data-page]')).indexOf(btn),
    disclosures:Array.from(content.querySelectorAll('details'),detail=>detail.open)
   }:null;
   focusArea=d.area?d.area.split(',').map(Number):null;
  }
  openPage(+d.page);
 }
 else if('return' in d&&helpReturn){
  const {scroll,link,disclosures}=helpReturn;
  panel('help');
  content.querySelectorAll('details').forEach((detail,i)=>{detail.open=disclosures[i];});
  const sourceButton=content.querySelectorAll('[data-page]')[link];
  if(sourceButton){
   sourceButton.closest('details')?.setAttribute('open','');
   sourceButton.focus({preventScroll:true});
  }
  content.scrollTop=scroll;
 }
 else if(d.zoom){setZoom(zoom+Number(d.zoom),viewerCenter($('.viewer')));}
 else if('clearSearch' in d){
  const input=$('.rule-search input');
  input.value='';
  updateSearch(input);
  input.focus();
  saveEntry();
 }
 else if('retryImage' in d){
  const image=btn.closest('.image-recovery').previousElementSibling.querySelector('img');
  btn.closest('.image-recovery').hidden=true;
  image.src=image.getAttribute('src');
 }
 else if('expand' in d){
  const all=[...main.querySelectorAll('.rule')],open=!all.every(el=>el.open);
  all.forEach(el=>el.open=open);btn.textContent=open?'Collapse rules':'Show all rules';
 }else if('hop' in d){
  const on=btn.getAttribute('aria-pressed')!=='true';
  btn.setAttribute('aria-pressed',on);btn.innerHTML=on?icon('donkey'):'+';
  const gap=[...main.querySelectorAll('[data-hop]')].findIndex(el=>el.getAttribute('aria-pressed')==='false');
  $('#delivery').textContent=gap<0?'Delivery possible. Both middle tiles have your donkeys.':'Blocked at the '+['first','second'][gap]+' middle tile.';
 }
});
document.addEventListener('error',e=>{
 if(e.target.tagName!=='IMG')return;
 const container=e.target.closest('figure,.viewer');
 const recovery=container?.nextElementSibling;
 if(recovery?.classList.contains('image-recovery')){
  recovery.hidden=false;
 }
},true);
dialog.addEventListener('close',()=>{
 if(!dialog.open){helpReturn=null;focusArea=null;}
});
main.addEventListener('input',e=>{
 if(e.target.type==='search'){updateSearch(e.target);saveEntry();}
});
main.addEventListener('toggle',()=>{
 const btn=$('[data-expand]');
 if(btn)btn.textContent=$('.rule:not([open])')?'Show all rules':'Collapse rules';
 saveEntry();
},true);
document.addEventListener('click',e=>{
 if(e.target.closest('a[href^="#"]'))saveEntry();
},true);
if(window.history){
 window.history.scrollRestoration='manual';
 window.addEventListener('scrollend',saveEntry);
 window.addEventListener('pagehide',saveEntry);
}
window.addEventListener('hashchange',()=>render());
render();

// Keep names outside the SVG so they remain legible on a small screen.
const tip=$('#piece-tip');
function hidePiece(){tip.hidden=true}
function showPiece(target){
 const item=target.closest('[data-piece]');
 if(!item){hidePiece();return}
 tip.textContent=item.dataset.piece;
 tip.hidden=false;
 const box=item.getBoundingClientRect();
 const x=box.left+box.width/2-tip.offsetWidth/2;
 tip.style.left=Math.max(6,Math.min(x,window.innerWidth-tip.offsetWidth-6))+'px';
 tip.style.top=(box.top>tip.offsetHeight+12?box.top-tip.offsetHeight-7:box.bottom+7)+'px';
}
for(const event of ['pointerover','focusin','click']){
 document.addEventListener(event,e=>showPiece(e.target));
}
main.addEventListener('pointerleave',hidePiece);
main.addEventListener('focusout',hidePiece);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hidePiece()});
for(const event of ['scroll','resize','hashchange'])window.addEventListener(event,hidePiece);

// Registration also runs on localhost. A hosted copy needs HTTPS.
if(window.isSecureContext && 'serviceWorker' in navigator){
 const serviceWorker=navigator.serviceWorker;
 const status=$('#offline-status');
 const showReady=()=>{
  if(serviceWorker.controller)status.textContent='Guide and rulebook ready offline. Music needs internet.';
 };
 serviceWorker.addEventListener('controllerchange',showReady);
 serviceWorker.register('offline.js').then(()=>serviceWorker.ready).then(showReady).catch(()=>{
  status.textContent='Offline setup did not finish. Reload while connected to retry.';
 });
}
