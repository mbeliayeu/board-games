// Offline content and navigation checks. No browser or third-party packages.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
process.chdir(path.join(__dirname, '..', 'docs', 'hamlet'));
const elements = new Map();
function element(selector) {
  if (!elements.has(selector)) elements.set(selector, {
    style: {}, scrollIntoView() {}, focus() {}, addEventListener() {}, insertAdjacentHTML() {},
    classList: { toggle(k,v) { this[k]=v }, contains(k) { return !!this[k] } }, showModal() { this.open = true }, close() { this.open = false }
  });
  return elements.get(selector);
}
const context = vm.createContext({
  document: {querySelector: element, addEventListener() {}},
  window: {addEventListener() {}, scrollTo() {}}, location: {hash: ''},
  assert, fs, console
});
for (const file of ['art.js','maps.js','rules.js','guide.js']) {
  vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(`(
${function check() {
  const ids = ['home','setup','play','reference','book','glossary',...Object.keys(topics)];
  const links = new Map();
  function visit(id) {
    location.hash = url(id);
    render();
    const html = main.innerHTML;
    assert(!html.includes('undefined'),id);
    const targets = [...html.matchAll(/<a [^>]*href="#([^"]+)"/g)].map(m=>decodeURIComponent(m[1]));
    for (const target of targets) assert(ids.includes(target)||/^setup\/([1-9]|1[0-6])$/.test(target),target);
    for(const [,ref] of html.matchAll(/<use href="#([^"]+)"/g)){
      assert(html.includes('id="'+ref+'"'),'Missing map symbol '+ref);
    }
    links.set(id,targets);
    if(html.includes('data-panel="help"')){
      panel('help');
      assert(content.innerHTML.includes('data-page='),id);
      dialog.close();
    }
    return html;
  }
  for(const id of ids) visit(id);
  for(const [id, topic] of Object.entries(topics)){
    assert.equal(answers[id].length,topic.steps.length,id);
    assert(answers[id].every(text=>typeof text==='string' && text.trim()),id);
  }
  location.hash='#scoring/8';
  render();
  assert(main.innerHTML.includes('id="rule-8" open'));
  assert(main.innerHTML.includes('Break ties by Church deliveries'));
  saveSetupProgress(3,10);
  assert.equal(setupProgress(3),10);

  const roads=visit('road');
  assert.deepEqual(crossings.map(row=>row.slice(1)),[
    ['forest','forest','stone'],['mountain','mountain','wood'],['forest','mountain',null]
  ]);
  assert.equal((roads.match(/>2×</g)||[]).length,2);
  assert(roads.includes('No road'));
  assert(visit('donkeys').includes('Two roads away'));
  assert(visit('villager').includes('Reachable'));
  const seen=new Set(['home']);
  for(const id of seen) for(const target of links.get(id)||[]) seen.add(target);
  for(const id of ids) assert(seen.has(id),'Unreachable: '+id);
  for(const n of [2,3,4]){
    count=n;
    for(let i=1;i<=16;i++){
      const html=visit('setup/'+i);
      assert(html.includes('Step '+i+' of 16'));
      assert(html.includes(i===16?'Start playing':'#setup/'+(i+1)));
      if(i===3){
        for(const name of ['Villager','Donkey','Church'])assert(html.includes('data-piece="'+name+'"'));
        assert.equal((html.match(/>1×</g)||[]).length,2);
      }
      if(i===11)assert(html.includes(['3 and 4','3, 3 and 4','3, 3, 4 and 4'][n-2]));
      if(i===13)assert(html.includes(['2 from tier 2 and 3','1 from tier 2 and 2','1 from tier 2 and 1'][n-2]));
    }
  }
  const areas=Object.values(topics).flatMap(t=>t.steps.flatMap(s=>s.slice(1))).concat(setup.map((_,i)=>setupCrop(i)),[layout]);
  for(const [p,x,y,w,h] of areas){
    assert(pages[p-1]&&x>=0&&y>=0&&w>0&&h>0&&x+w<=600&&y+h<=600);
  }
  for(let p=1;p<=12;p++){
    assert(fs.existsSync(source(p)));
    openPage(p);
    assert(content.innerHTML.includes(source(p)));
  }
  panel('music');
  assert.equal(music.length,5);
  console.log(ids.length+' routes, 48 setup variants, '+areas.length+' excerpt bounds and 12 page references passed.');
}}
)()`,context);
