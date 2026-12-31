const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1].split("document.addEventListener('click'")[0];
function makeApp(){
 const memory=new Map(),nodes=new Map();
 const document={getElementById(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',hidden:false,textContent:''});return nodes.get(id)}};
 const context=vm.createContext({localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)},document,window:{scrollTo(){}},console});
 vm.runInContext(script,context);
 const run=code=>vm.runInContext(code,context);
 const plain=code=>JSON.parse(JSON.stringify(run(code)));
 return {run,plain,markup:()=>document.getElementById('main').innerHTML};
}
test('120 distinct, sequential topics across five complete parts',()=>{
 const {plain}=makeApp();
 const parts=plain('topicParts'),topics=plain('topicBank');
 assert.deepEqual(parts.map(p=>p.topics.length),[15,25,25,25,30]);
 assert.equal(topics.length,120);assert.equal(new Set(topics.map(t=>t.title)).size,120);
 topics.forEach((t,i)=>{assert.equal(t.id,i+1);assert.ok(t.icon&&t.focus&&t.fi&&t.en&&t.practice&&t.answer&&t.keys.length>=3)});
});
test('home, five-part navigation, search in Finnish and English, and all lessons render',()=>{
 const {run,markup}=makeApp();run('render()');
 assert.match(markup(),/120 Learning Topics/);
 run("navigate('topics')");assert.equal((markup().match(/class="topic-part-card"/g)||[]).length,5);
 for(let i=0;i<5;i++){run("action('topic:part:"+i+"')");assert.equal((markup().match(/class="topic-item"/g)||[]).length,[15,25,25,25,30][i]);}
 run("action('topic:all')");assert.equal((markup().match(/class="topic-item"/g)||[]).length,120);
 run("topicState.query='alphabet'");assert.ok(run('topicMatches().some(t=>t.id===1)'));
 run("topicState.query='punainen'");assert.ok(run('topicMatches().some(t=>t.id===5)'));
 run("topicState.query='unmatchedqueryxyz'");assert.match(run('topicResults()'),/No topics/);
 assert.ok(run('topicBank.every(t=>{const h=topicLesson(t);return [t.title,t.fi,t.en,t.practice,t.answer].every(x=>h.includes(E(x)))})'));
});
test('topic navigation has boundaries and completion is saved and reversible',()=>{
 const {run,markup}=makeApp();run("navigate('topics');action('topic:open:1')");
 assert.match(markup(),/Show example answer/);
 run("action('topic:prev')");assert.equal(run('topicState.open'),1);
 run("action('topic:toggle')");assert.equal(run('topicsDone()'),1);
 assert.ok(run('JSON.parse(localStorage.getItem(KEY)).topics[1]'));
 run("action('topic:toggle')");assert.equal(run('topicsDone()'),0);
 run("action('topic:next')");assert.equal(run('topicState.open'),2);
 run("action('topic:open:120');action('topic:next')");assert.equal(run('topicState.open'),120);
 run("action('topic:list')");assert.equal(run('topicState.open'),null);
});
