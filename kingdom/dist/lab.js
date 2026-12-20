'use strict';
missions.forEach(([task,starter,cases,title,theory,example,out],i)=>{
 if(i<18)return;
 const who=zoneOf(i)*3+Math.floor(i%6/2);
 quests.push({title,story:task,theory,example,npc:actors[who],icon:quests[who*2]?.icon||'⚔'});
 wiki.push([...title,theory,example,out])
});
quests[2].story=['Часть досок исчезла. Восстанови мост для каравана.','Taxtalar yo‘qoldi. Karvon uchun ko‘prikni tikla.'];
quests[17].theory=['max(a,b) выбирает большее число. Обработай каждый удар отдельно и сложи урон.','max(a,b) katta sonni tanlaydi. Har zarbani alohida hisoblab, zararni qo‘sh.'];
quests[17].example='print(max(0, 1 - 4))';
for(let i=3;i<18;i++)quests[i].story=missions[i][0];
const drafts=new Map();
let runtime;
async function files(){
 if(!runtime)runtime=Promise.all(['micropython.mjs','micropython.wasm'].map(async(path,i)=>{
  const r=await fetch(path);if(!r.ok)throw Error(path);
  return i?r.arrayBuffer():r.text()
 })).catch(e=>{runtime=null;throw e});
 return runtime
}
// Opaque origin, no site storage or network. Each run gets a disposable worker.
function sandbox(){
 onmessage=({data:{src,bytes,code,inputs}})=>{
  const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));
  const w=new Worker(url);
  w.onmessage=e=>{parent.postMessage(e.data,'*');w.terminate()};
  w.onerror=e=>parent.postMessage({error:e.message||"worker"},'*');
  w.postMessage({bytes,code,inputs});
  setTimeout(()=>w.terminate(),4000)
 }
}
function runner(){
 self.onmessage=async({data:{bytes,code,inputs}})=>{
  self.fetch=async()=>new Response(bytes,{headers:{'Content-Type':'application/wasm'}});
  let output='',results=[];
  try{
   const mp=await loadMicroPython({url:'https://runtime.invalid/mp.wasm',stdout:s=>{if(output.length<500)output+=s+'\n'}});
   for(const pre of inputs){
    output='';
    try{mp.runPython('exec('+JSON.stringify(pre+'\n'+code)+', {})');results.push(output.trim())}
    catch(e){return postMessage({error:String(e).trim().split('\n').pop().slice(0,90)})}
   }
   postMessage({results})
  }catch(e){postMessage({error:String(e).slice(0,170)})}
 }
}
async function execute(code,cases){
 const [mod,bytes]=await files();
 const src=mod.replace('export default _createMicroPythonModule;','').replaceAll('export async function','async function').replaceAll('import.meta.url','"https://runtime.invalid/mp.mjs"')+'\n;('+runner.toString()+')()';
 return new Promise(resolve=>{
  const frame=document.createElement('iframe');frame.hidden=true;frame.setAttribute('sandbox','allow-scripts');
  frame.srcdoc=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:; worker-src blob:; connect-src 'none'"><script>(${sandbox.toString()})()<\/script>`;
  function finish(result){clearTimeout(timer);removeEventListener('message',receive);frame.remove();resolve(result)}
  function receive(e){if(e.source===frame.contentWindow)finish(e.data)}
  const timer=setTimeout(()=>finish({timeout:true}),4200);
  addEventListener('message',receive);
  frame.onload=()=>frame.contentWindow.postMessage({src,bytes,code,inputs:cases.map(c=>c[0])},'*');
  document.body.append(frame)
 })
}
function question(){
 const i=state.q,key=slot+'/'+i,[task,starter,cases]=missions[i],el=$('options'),feedback=$('feedback');
 el.replaceChildren();$('retry').hidden=true;$('next').hidden=!state.won||i===35;
 $('question').textContent=L(task);
 feedback.textContent='';
 if(state.won){
  feedback.textContent='✓ '+cases.length+'/'+cases.length+' · '+(i===35?tr('Кодекс восстановлен!','Kodeks tiklandi!'):tr('Испытание пройдено!','Sinovdan o‘tding!'));
  btn(el,tr('К моему коду','Kodimga qaytish'),()=>{state.won=false;question()});return
 }
 const info=document.createElement('small');
 info.textContent=tr('Уже задано, например ','Misol uchun berilgan ')+cases[0][0]+' → '+cases[0][1].replaceAll('\n','↵');
 const editor=document.createElement('textarea');editor.value=drafts.get(key)??starter;editor.spellcheck=false;editor.autocapitalize='off';editor.maxLength=2048;editor.placeholder=tr('# Напиши код на Python','# Python kodini yoz');editor.setAttribute('aria-label','Python');
 editor.oninput=()=>{drafts.set(key,editor.value);feedback.textContent=''};
 editor.onfocus=()=>keys.clear();
 editor.onkeydown=e=>{
  if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();editor.setRangeText('    ',editor.selectionStart,editor.selectionEnd,'end');editor.oninput()}
  if(e.key==='Enter'&&e.ctrlKey){e.preventDefault();run.click()}
 };
 el.append(info,editor);
 const bar=document.createElement('div');bar.className='runbar';el.append(bar);
 const run=btn(bar,'▶ '+tr('Проверить','Tekshirish')+' · '+cases.length,async()=>{
  const code=editor.value;if(!code.trim())return editor.focus();
  run.disabled=true;feedback.textContent=tr('Запускаю…','Bajarilmoqda…');
  const r=await execute(code,cases).catch(()=>({fault:true}));
  run.disabled=false;if(!editor.isConnected||editor.value!==code)return;
  if(r?.fault||!r)return feedback.textContent=tr('Python не загрузился. Повтори запуск.','Python yuklanmadi. Qayta urin.');
  if(r.timeout)return feedback.textContent=tr('Лимит времени. Проверь цикл.','Vaqt tugadi. Siklni tekshir.');
  const bad=cases.findIndex((c,j)=>c[1]!==r.results?.[j]);
  if(r.error||bad>=0){
   const short=s=>String(s||'∅').replaceAll('\n','↵').slice(0,23);
   feedback.textContent=r.error||cases[bad][0]+tr(' · нужно ',' · kerak ')+short(cases[bad][1])+tr(', вышло ',', natija ')+short(r.results?.[bad]);
   if(i===17||i===35) strikes=r.error?0:Math.floor(3*bad/cases.length);attempts[i]=(attempts[i]||0)+1;save();return
  }
  if(i===17||i===35)strikes=3;window.lessonUpdate?.(i);state.won=true;if(i===state.done)state.done++;burst=1;refresh();question();renderMap()
 },'primary');
 btn(bar,tr('Сброс','Tiklash'),()=>{editor.value=starter;editor.oninput();editor.focus()});
}
spawn();sync();requestAnimationFrame(loop);setup()
