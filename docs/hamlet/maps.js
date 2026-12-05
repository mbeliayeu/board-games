'use strict';
// Map symbols share the same terrain, road colours and direction markers.
// Each screen includes one set of definitions, even when it shows several maps.
const terrain = `<svg class="map-defs" width="0" height="0" aria-hidden="true"><defs>
 <g id="pine" stroke="#364e3a" stroke-linejoin="round" stroke-width="2">
  <path d="M0 2v-12" stroke="#684b34" stroke-width="4"/>
  <path fill="#44745a" d="M0-42 -12-19 -7-20 -17-5 0-8 17-5 7-20 12-19Z"/>
  <path fill="#739058" stroke="none" d="M0-38 -9-22 -3-23 -12-9 0-12Z"/>
 </g>
 <g id="grove"><use href="#pine" x="-10"/><use href="#pine" transform="translate(11 6) scale(.73)"/></g>
 <g id="tile">
  <path d="M0-121 105-60V60L0 121 -105 60V-60Z" fill="#ccda9f" stroke="#746e48" stroke-width="3"/>
  <path d="M-101-55 -66-77Q-49-40-20-39T25-92L100-50V-13Q68-33 33-15T-101-23Z" fill="#a5be80"/>
  <path d="M-102 40Q-58 6-20 53T101 24V58L0 116 -102 58Z" fill="#b4c787"/>
  <use href="#grove" transform="translate(-69 -21) scale(.82)"/>
  <use href="#grove" transform="translate(72 -24) scale(.7)"/>
  <path d="M-86 46l-4-8m4 8 4-10m153 12-4-9m4 9 5-6M-34-68l-3-7m3 7 4-8" stroke="#67804a" stroke-width="3" fill="none"/>
  <g fill="#fff2ab"><circle cx="77" cy="30" r="3"/><circle cx="85" cy="34" r="2"/><circle cx="-74" cy="30" r="3"/></g>
 </g>
 <g id="yes"><circle r="19" fill="#14664c" stroke="#fff9e5" stroke-width="3"/><path d="m-9 0 6 6 12-13" stroke="white" fill="none" stroke-width="5" stroke-linecap="round"/></g>
 <g id="no"><circle r="19" fill="#a43a29" stroke="#fff9e5" stroke-width="3"/><path d="m-7-7 14 14m0-14-14 14" stroke="white" stroke-width="5" stroke-linecap="round"/></g>
 <g id="arrow" fill="#14664c" stroke="#fffbea" stroke-width="2.5" stroke-linejoin="round"><path d="M-49-6H17V-17L48 0 17 17V6H-49Z"/></g>
</defs></svg>`;
Object.assign(art,{
 forest:'<path fill="#537959" d="M20 7 6 32h7L2 49h36L27 32h7Z"/><path fill="#759456" d="M44 16 32 36h5L27 52h34L51 36h5Z"/><path d="M20 49v8m24-5v6"/>',
 mountain:'<path fill="#8b9c99" d="m2 52 23-43 13 23 9-13 15 33z"/><path fill="#fff7da" d="m15 28 10-19 10 18-7-3-4 6-4-5z"/>',
 marker:'<ellipse fill="#31796d" cx="32" cy="39" rx="22" ry="14"/><path fill="#448a79" d="M10 39V25h44v14"/><ellipse fill="#79b399" cx="32" cy="25" rx="22" ry="14"/>',
 refined:'<path fill="#31796d" d="M10 25h44v14L43 52H21L10 39Z"/><polygon fill="#79b399" points="21,12 43,12 54,25 43,38 21,38 10,25"/><path d="M21 38v14m22-14v14"/>',
 part:'<path fill="#e5c18b" d="M13 54V27h38v27Z"/><path fill="#657d73" d="M7 28 32 8l25 20Z"/><path d="M26 54V39h12v15"/>',
 sale:'<rect x="12" y="5" width="40" height="54" rx="5" fill="#dca24c"/><path fill="#c54c39" d="M13 32V10h38v22Z"/><path d="M24 21h16M24 44h16"/>',
 brick:'<path fill="#ba6344" d="M6 26 39 12l19 11v18L25 55 6 44Z"/><path d="M6 26l19 11 33-14M25 37v18"/>',
 milk:'<path fill="#fff4ce" d="M23 7h18v13l8 10v25H15V30l8-10Z"/><path d="M23 15h18M16 36h32"/>',
 timber:'<path fill="#d39351" d="M5 38 42 9l16 12v9L21 58 5 47Z"/><path d="m5 38 16 11 37-28M21 49v9"/>',
 flour:'<path fill="#fff4cd" d="M22 13h20l-4 9q29 34-6 34T26 22Z"/><path d="M23 23h18M32 32v16m-5-13 5 5 5-5"/>'
});
const pieceNames={
 person:'Villager',donkey:'Donkey',hall:'Town Hall',part:'Church part',marker:'Player marker',
 sale:'Market Sale tile',scroll:'Blueprint',bag:'Building bag',cup:'Award',house:'Building',
 road:'Road marker',mill:'Windmill'
};
const pieceName=k=>pieceNames[k]||k[0].toUpperCase()+k.slice(1);
const at=(x,y,scale,body)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
const stamp=(id,x,y,s=1)=>at(x,y,s,`<use href="#${id}"/>`);
const labelAt=(x,y,text,size=16,color='#283c31')=>
 `<text x="${x}" y="${y}" text-anchor="middle" font-family="Lato, sans-serif" font-weight="bold" font-size="${size}" fill="${color}">${text}</text>`;
function named(name,body){
 return `<g class="map-piece" tabindex="0" role="img" aria-label="${name}" data-piece="${name}">${body}</g>`;
}
function piece(key,x,y,size=48,name=pieceName(key)){
 return named(name,at(x-size/2,y-size/2,size/64,`<rect width="64" height="64" fill="transparent"/><g fill="none" stroke="#403529" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${art[key]}</g>`));
}
function mapSvg(w,h,name,body){
 return `<svg class="map-svg" viewBox="0 0 ${w} ${h}" role="group" aria-label="${name}">${body}</svg>`;
}
function mapFrame(body){
 return terrain+'<div class="map-frame">'+body+'</div>';
}
function roadLine(path){
 return ['#977345','#f3d28d','#b88f51'].map((color,i)=>
  `<path d="${path}" stroke="${color}" stroke-width="${[17,13,1.5][i]}" ${i===2?'stroke-dasharray="4 6"':''} fill="none"/>`).join('');
}
const arrowAt=(x,y,angle=0,s=.6)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})"><use href="#arrow"/></g>`;
const land=(x,y)=>stamp('tile',x,y,4/7);
const building=(k,x,y,name)=>piece(k,x,y-9,46,name)+labelAt(x,y+26,name,15);
const qty=(n,k,x,y,name)=>labelAt(x-24,y+6,n+'×',20)+piece(k,x+12,y,42,name);
function movementMap(isVillager){
 const worker=isVillager?'person':'donkey';
 const far=isVillager?'Reachable':'Two roads away';
 const rule=isVillager?'A Villager can move any distance to any tile, as long as they can follow a road that leads there.':
  'You may move each of your available Donkeys to an adjacent tile connected by a road. You may only take this action once per turn.';
 const tiles=[[70,80],[190,80],[310,80],[430,80],[250,184]];
 return mapFrame('<p class="map-rule">'+rule+'</p>'+mapSvg(500,270,pieceName(worker)+' movement example',
  tiles.map(([x,y])=>land(x,y)).join('')+roadLine('M70 80H430')+
  arrowAt(130,80,180)+arrowAt(250,80)+(isVillager?arrowAt(370,80):'')+
  building('house',70,80,'Farm')+building('market',310,80,'Market')+building('mill',430,80,'Windmill')+
  '<circle cx="190" cy="67" r="32" fill="#ffefba" stroke="#aa7627" stroke-width="2"/>'+
  piece(worker,190,67,56)+labelAt(190,119,'Start')+
  stamp('grove',218,140,.72)+building('stone',250,184,'Quarry')+
  stamp('yes',70,125,.7)+stamp('yes',310,125,.7)+stamp(isVillager?'yes':'no',430,125,.7)+
  labelAt(430,165,far,15,isVillager?'#14664c':'#913427')+
  stamp('no',250,229,.7)+labelAt(250,263,'No road',16,'#913427')));
}
// The shared edge is the important feature here. Use bare rock on mountain sides.
function edgeTile(x,type){
 if(type==='forest')return land(x,82);
 return at(x,82,1,'<path d="M0-69 60-34V34L0 69 -60 34V-34Z" fill="#d3d2bc" stroke="#736e5b" stroke-width="1.7"/>'+
  '<path d="M-50-22l14-15 9 14zM24-30l9-10 18 21zM-39 25l10-6 6 12zM25 34l7-15 11 8z" fill="#939b8d"/>');
}
const crossings=[
 ['Path','forest','forest','stone'],
 ['Bridge','mountain','mountain','wood'],
 ['Cliff','forest','mountain',null]
];
function roadMap(){
 const panels=crossings.map(([name,left,right,cost])=>{
  const pair=pieceName(left)+' to '+pieceName(right).toLowerCase();
  const crossing=cost?roadLine('M65 82H185')+
   named('Road marker','<rect x="96" y="75" width="58" height="14" rx="4" fill="#428578" stroke="#303e30" stroke-width="2"/>'):'';
  return '<section><h3>'+name+'</h3>'+mapSvg(250,232,pair,
   edgeTile(65,left)+edgeTile(185,right)+crossing+
   piece(left,65,80,58)+piece(right,185,80,58)+
   stamp(cost?'yes':'no',125,111,.82)+labelAt(125,178,pair,17)+
   (cost?qty(2,cost,99,207)+labelAt(163,213,pieceName(cost),18):labelAt(125,213,'No road',20,'#913427')))+
   '</section>';
 }).join('');
 return mapFrame('<div class="crossings">'+panels+'</div><p class="map-rule">To build a road, your Villager must be on one of the two tiles you would like to connect. You may not build a road if the two tiles are already directly connected to each other.</p>');
}
function villageMap(stock,players){
 const village=[[190,178,'church','Church'],[70,178,'house','Woodcutter'],[130,74,'stone','Quarry'],
  [250,74,'wheat','Farm'],[310,178,'market','Market'],[250,282,'hall','Town Hall']];
 return mapSvg(380,356,'Starting village, simplified tile shapes',
  village.map(([x,y])=>land(x,y)).join('')+
  roadLine('M70 178H310M130 74L190 178 250 74M190 178 250 282')+
  village.map(([x,y,k,name])=>building(k,x,y,name)).join('')+
  (stock?[[70,178,'wood'],[130,74,'stone'],[250,74,'wheat']].map(([x,y,k])=>
    at(x,y+39,1,'<rect x="-34" y="-13" width="68" height="28" rx="14" fill="#fff7d8" stroke="#9a7237"/>'+labelAt(-11,7,'2×')+piece(k,14,0,29))).join(''):'')+
  labelAt(310,222,players===2?'2p':'3–4p',13));
}
function toTile(items,key,name,caption=''){
 const sources=items.map(([n,k,label],i)=>{
  const y=items.length===1?85:53+i*66;
  return qty(n,k,85,y,label)+arrowAt(187,y+(85-y)*.55,items.length===1?0:i?-14:14,.9);
 }).join('');
 return mapSvg(380,175,'Place on '+name,land(295,85)+building(key,295,85,name)+sources+
  (caption?labelAt(295,128,caption,14):''));
}
function supplies(items){
 return '<div class="supplies">'+items.map(([n,key,name])=>
  mapSvg(140,95,name,qty(n,key,72,33,name)+labelAt(70,79,name,15))).join('')+'</div>';
}
function setupMap(n,players){
 let body;
 switch(n){
  case 1:body=supplies([[8,'refined','Refined tokens'],[5,'road','Roads'],[6,'marker','Markers'],[6,'flag','Flags'],[6,'donkey','Donkeys'],[4,'person','Villagers']]);break;
  case 2:body=toTile([[players===2?2:1,'part']],'church','Church',players===2?'1–2 side':'3–4 side');break;
  case 3:body='<small>Each player</small>'+toTile([[1,'person'],[1,'donkey']],'church','Church');break;
  case 4:case 5:body=villageMap(n===5,players);break;
  case 6:body=mapSvg(380,140,'Bag-marked buildings into the bag',piece('scroll',80,60,74,'Starting building tiles')+piece('bag',105,80,31,'Bag symbol')+arrowAt(190,64)+piece('bag',298,60,85)+labelAt(80,122,'Bag symbol')+labelAt(298,122,'Building bag'));break;
  case 7:body=supplies(['timber','milk','brick','flour'].map(k=>[4,k,pieceName(k)+' tiles']));break;
  case 8:body=mapSvg(380,122,'One marker per player at zero',qty(1,'marker',66,48)+labelAt(66,96,'Each player')+arrowAt(143,48)+[0,1,2].map(i=>at(210+i*58,48,1,'<rect x="-28" y="-27" width="56" height="54" fill="#b8cf9c" stroke="#73603a"/>'+(i?labelAt(0,6,i):piece('marker',0,0)))).join('')+labelAt(268,96,'Scoreboard'));break;
  case 9:body=mapSvg(380,140,'Four blueprints in price order',piece('bag',40,55,56)+arrowAt(95,55,0,.45)+[0,1,2,3].map(i=>piece('scroll',150+i*64,55,52)+labelAt(150+i*64,112,i+' gold')).join(''));break;
  case 10:body=mapSvg(380,124,'Starting player token',piece('hammer',83,47,60,'Starting player token')+labelAt(83,103,'Starting token')+arrowAt(190,51)+piece('person',290,47,60,'Starting player')+labelAt(290,103,'Starting player'));break;
  case 11:body=supplies(Array.from({length:players},(_,i)=>[i===players-1||players===4&&i===2?4:3,'gold','Player '+(i+1)]));break;
  case 12:body=mapSvg(380,125,'Public objectives',piece('cup',112,48,64)+labelAt(112,106,'Awards')+piece('flag',268,48,64,'Milestone')+labelAt(268,106,'Milestones'));break;
  case 13:body='<small>Remove at random</small>'+supplies([[players===2?2:1,'sale','Tier 2'],[5-players,'sale','Tier 3']]);break;
  case 14:body=mapSvg(380,160,'Face-down sale stack',[1,2,3].map((tier,i)=>at(190,35+i*45,1,'<rect x="-60" y="-19" width="120" height="38" rx="5" fill="#b7d2ba" stroke="#385846"/>'+labelAt(0,6,'Tier '+tier)+labelAt(-95,6,['Top','','Bottom'][i]))).join(''));break;
  case 15:body=mapSvg(380,160,'Stack beside Market',land(252,80)+building('market',252,80,'Market')+[0,1,2].map(i=>piece('sale',127+i*6,75-i*4,53)).join('')+labelAt(135,125,'Sale stack'));break;
  case 16:body=toTile([[3,'sale']],'market','Market');break;
 }
 return mapFrame(body);
}
function constructionMap(){
 const examples=[
  [219,151,'Wood · on your tile','Spend wood already on the Woodcutter tile with your villager.'],
  [159,47,'Stone · one road','Bring stone from the neighboring Quarry. No donkey is needed.'],
  [39,255,'Timber · donkey relay','Bring timber from the Sawmill. Your donkey relays it across the middle tile without moving.'],
  [159,255,'Brick · Market','Pay the Market price for brick and bring it to your villager over the road.'],
  [341,47,'Wheat · blocked','The Farm touches your villager’s tile, but there’s no road between them and no other route.']
 ];
 const tiles=[[190,78],[310,78],[130,182],[250,182],[370,182],[70,286],[190,286]];
 const markers=examples.map(([x,y],i)=>at(x,y,1,
  `<circle r="13" fill="${i===4?'#93452b':'#133e35'}" stroke="#fff9e5" stroke-width="2"/>`+
  labelAt(0,5,i+1,15,'#fff9e5'))).join('');
 const map=mapSvg(440,358,'Construction supply map. Four usable resources and one blocked resource are keyed to the list below.',
  tiles.map(([x,y])=>land(x,y)).join('')+
  roadLine('M190 78L250 182M70 286L130 182H250M190 286L250 182')+
  arrowAt(217,125,60,.41)+arrowAt(102,231,-60,.41)+arrowAt(184,182,0,.41)+arrowAt(220,234,-60,.41)+
  stamp('no',280,130,.75)+
  building('stone',190,78,'Quarry')+building('wheat',310,78,'Farm')+
  building('donkey',130,182,'Your donkey')+building('timber',70,286,'Sawmill')+
  piece('wood',230,179,34)+piece('person',265,173,41)+labelAt(250,211,'Woodcutter',15)+
  building('mill',370,182,'New tile')+piece('scroll',398,153,29)+
  piece('market',174,277,39)+piece('brick',207,277,31)+labelAt(190,312,'Market',15)+markers);
 return mapFrame(`<h2 class="build-map-heading">Get materials to your villager</h2>${map}
  <ol class="build-map-key" role="list">${examples.map(([, , label, detail],i)=>`<li>
   <span class="build-map-number" aria-hidden="true">${i+1}</span><div><strong>${label}</strong> ${detail}</div>
  </li>`).join('')}</ol>
  <p class="build-map-note">Use the materials shown on your blueprint. Spend them on your villager’s tile, then place the new tile beside it.</p>`);
}
// These are examples. The captions identify what is happening on this map.
function actionMap(id){
 if(id==='donkeys'||id==='villager')return movementMap(id==='villager');
 if(id==='road'||id==='roads')return roadMap();
 if(id==='build')return constructionMap();
 if(id==='adjacent'){
  return mapFrame(mapSvg(400,185,'Build beside your villager',
   land(132,85)+land(252,85)+building('house',132,85,'Current tile')+
   piece('person',101,61,39)+building('mill',252,85,'New tile')+
   piece('scroll',350,36,40)+arrowAt(306,58,155,.52)+labelAt(350,78,'Plan',14)+
   labelAt(200,178,'Match the touching segments')));
 }
 if(id==='hire'){
  return mapFrame('<div class="paired">'+toTile([[1,'person']],'church','Church','Lay down')+
   toTile([[1,'donkey']],'house','By road','From Church')+'</div><p>Example hire · Villagers cost 5, 7, then 9 gold. Donkeys cost 3 gold each.</p>');
 }
 if(id==='produce'){
  return mapFrame(mapSvg(400,167,'Farm example',qty(2,'wheat',59,78)+arrowAt(126,78,0,.52)+land(200,78)+
   building('house',200,78,'Farm')+piece('person',165,55,36)+arrowAt(272,78,0,.52)+qty(2,'gold',340,78))+
   '<p>Example · Fill two empty Farm slots and collect the reward once.</p>');
 }
 if(id==='refine'){
  return mapFrame(mapSvg(400,170,'Sawmill example',qty(1,'wood',55,80)+arrowAt(127,80,0,.5)+land(200,80)+
   building('house',200,80,'Sawmill')+piece('person',165,55,36)+arrowAt(274,80,0,.5)+qty(1,'timber',344,80))+
   '<p>Example · Leave the timber at the Sawmill. Its maker earns the reward when it is consumed.</p>');
 }
 const destinations={
  sale:['market','Market','bag','Sale goods','sale','Claim sale'],
  deliver:['church','Church','bag','Delivery','part','Add part'],
  beg:['church','Church','person','Beg','gold','1 gold'],
  blueprint:['hall','Town Hall','gold','0–3 gold','scroll','Take plan'],
  hall:['hall','Town Hall','scroll','Buy a plan','person','Hire workers'],
  buy:['market','Market','gold','Pay','bag','Transport']
 };
 if(!Object.hasOwn(destinations,id))return '';
 const [tile,name,left,l,right,r]=destinations[id];
 const both=id==='hall';
 return mapFrame(mapSvg(400,170,name+' action',land(200,80)+building(tile,200,80,name)+
  (id==='buy'?'':piece('person',163,52,36))+
  piece(left,58,72,52,l)+labelAt(58,123,l)+arrowAt(121,78,both?180:0,.49)+
  arrowAt(280,78,0,.49)+piece(right,344,72,52,r)+labelAt(344,123,r))+
  (both?'<p>Either or both, in this order.</p>':''));
}
function transportMap(){
 return mapFrame(mapSvg(500,168,'One connected road between each pair of tiles',
  [70,190,310,430].map(x=>land(x,80)).join('')+roadLine('M70 80H430')+
  [130,250,370].map(x=>arrowAt(x,80,0,.47)).join('')+
  building('wood',70,80,'Wood')+building('person',430,80,'Villager')+
  labelAt(190,114,'First')+labelAt(310,114,'Second'))+
  '<button class="relay first" data-hop aria-label="Donkey on first middle tile" aria-pressed="true">'+icon('donkey')+'</button>'+
  '<button class="relay second" data-hop aria-label="Donkey on second middle tile" aria-pressed="false">+</button>');
}
