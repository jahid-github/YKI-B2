const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const crypto=require('node:crypto');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1].split("document.addEventListener('click'")[0];
const context=vm.createContext({localStorage:{getItem:()=>null,setItem(){}},console});
vm.runInContext(script,context);
const run=code=>vm.runInContext(code,context);
const plain=code=>JSON.parse(JSON.stringify(run(code)));
const hash=value=>crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');

test('exactly 5,000 unique entries, including 4,391 appended entries',()=>{
 const words=plain('vocPool()');
 assert.equal(words.length,5000);
 assert.equal(new Set(words.map(w=>w.fi.normalize('NFC').trim().toLocaleLowerCase('fi'))).size,5000);
 assert.equal(run('ykiImported.length'),4391);
 for(const w of plain('ykiImported')){
   assert.ok(w.fi.trim()&&w.en.trim()&&w.pos&&w.category);
   assert.match(w.fi,/^[a-zåäöšž]+(?:-[a-zåäöšž]+)*$/u);
   assert.ok(!/[<>\uFFFD]/u.test(w.fi+w.en));
   if(w.forms){assert.equal(w.forms.length,6);assert.ok(w.forms.every(f=>typeof f==='string'&&f));}
   if(w.ex)assert.ok(w.tr);
 }
});
test('existing vocabulary keys and meanings remain stable; daily data is unchanged',()=>{
 assert.equal(hash(plain('vocPool().slice(0,609).map(w=>[w.key,w.fi,w.en])')),'937f2bcfcae5fdc858f0739679e61d73d81b28aa66bba59f98d9c6e8a76ef85e');
 assert.equal(hash(plain('dailyWords')),'7b00bcf0ed7240a08d3a2b011e00e565593a374e84a8dad8616b26bcbddadc43');
});
test('source totals and manifest match the imported dataset',()=>{
 const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'../vocabulary-manifest.json'),'utf8'));
 const imported=plain('ykiImported');
 assert.equal(manifest.entries.length,imported.length);
 assert.equal(imported.filter(w=>w.pages).length,3227);
 assert.equal(imported.filter(w=>!w.pages).length,1164);
 assert.deepEqual(manifest.entries.map(w=>w.fi),imported.map(w=>w.fi));
});
test('new verbs participate in the existing six-type filter and conjugation display',()=>{
 for(let i=1;i<=6;i++){
   run(`vocState.pos='verb-${i}'`);
   const words=plain('vocFiltered()');assert.ok(words.length>0);
   assert.ok(words.every(w=>run(`vocGrammarLabel(${JSON.stringify(w)})`).includes('type '+i)));
 }
 run("vocState.pos='all'");
 assert.equal(run("vocPool().find(w=>w.fi==='sairastua').forms[0]"),'sairastun');
 assert.equal(run("vocGrammarLabel(vocPool().find(w=>w.fi==='eri'))"),'adjective');
 assert.equal(run("vocGrammarLabel(vocPool().find(w=>w.fi==='paljon'))"),'adverb');
 assert.ok(run("vocConjugations(vocPool().find(w=>w.fi==='sairastua')).includes('sairastumme')"));
});
test('quiz choices are distinct and include the correct answer',()=>{
 run('vocStartQuiz()');
 const q=plain('vocState.quiz');assert.equal(q.questions.length,10);
 for(const item of q.questions){
   assert.equal(item.opts.length,4);
   assert.equal(new Set(item.opts.map(w=>item.reverse?w.fi:w.en)).size,4);
   assert.equal(item.opts.filter(w=>w.key===item.w.key).length,1);
 }
});
