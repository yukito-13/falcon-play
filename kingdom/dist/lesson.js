'use strict';
(()=>{
 const launch=$('lesson'),box=$('modalBody'),dialog=$('modal'),key='falcon-lesson-05';
 let session=null,page=0,busy=false,queued=false,unsent=false,revision=0;
 const count=n=>n.toString(2).split('1').length-1;
 try{session=JSON.parse(sessionStorage.getItem(key))}catch{}
 const store=()=>{try{sessionStorage.setItem(key,JSON.stringify(session))}catch{}};
 function clock(){
  if(!session)return '';
  const t=Math.max(0,Math.ceil((session.until-Date.now())/1000));
  return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
 }
 function label(){
  launch.classList.toggle('live',!!session);
  launch.textContent=session?(unsent?'⚠ ':session.help?'✋ ':'● ')+clock():L(translations.lesson);
  if($('lessonTime'))$('lessonTime').textContent=clock()
 }
 function clear(){session=null;unsent=false;queued=false;page=0;store();label()}
 function panel(title,detail){
  keys.clear();modal(title,detail);box.querySelector('h2').id='lessonTitle';revision++;
 }
 const visible=()=>dialog.open&&$('lessonTitle');
 function note(msg){if(visible())box.querySelector('p').textContent=msg}
 function msg(code){
  if(code==='closed')return tr('Урок завершён или код неверный.','Dars tugagan yoki kod noto‘g‘ri.');
  if(code==='full')return tr('Все 50 мест заняты.','50 ta joy band.');
  if(code==='signin')return tr('Для создания урока войди в аккаунт сайта.','Dars yaratish uchun saytga kir.');
  return tr('Нет связи. Повтори попытку.','Aloqa yo‘q. Qayta urin.')
 }
 async function call(action,data={}){
  const res=await fetch('/api/lesson',{method:'POST',headers:{'X-Falcon':'game','Content-Type':'application/json'},body:JSON.stringify({action,...data}),signal:AbortSignal.timeout(8000)});
  const r=await res.json();if(!res.ok)throw r.error;return r
 }
 function lobby(message){
  panel(tr('Урок в королевстве','Qirollikda dars'),message||tr('Введи код учителя. Игра выдаст номер вместо имени. Учителю видны квест, результат и запрос помощи.','Ustoz kodini kirit. Ism o‘rniga raqam beriladi. Ustoz kvest, natija va yordam so‘rovini ko‘radi.'));
  const input=document.createElement('input');input.placeholder=tr('6 цифр','6 raqam');input.maxLength=6;input.inputMode='numeric';input.autocomplete='off';input.setAttribute('aria-label',tr('Код урока','Dars kodi'));input.oninput=()=>input.value=input.value.replace(/\D/g,'');
  box.append(input);
  const join=btn(box,tr('Войти по коду','Kod bilan kirish'),async()=>{
   if(!/^\d{6}$/.test(input.value))return note(tr('Введи 6 цифр.','6 ta raqam kirit.'));
   join.disabled=teach.disabled=true;
   const token=crypto.randomUUID();
   try{
    const r=await call('join',{code:input.value,token,quest:state.q+1});
    session={code:r.code,goal:r.goal,token,number:r.number,solved:0,help:false,quest:state.q+1,until:Date.now()+r.ends-r.now};
    store();label();if(visible())student()
   }catch(e){note(msg(e))}finally{join.disabled=teach.disabled=false}
  },'primary');
  input.onkeydown=e=>{if(e.key==='Enter')join.click()};
  const teach=btn(box,tr('Я учитель','Men o‘qituvchiman'),teacher)
 }
 async function teacher(){
  panel(tr('Панель учителя','Ustoz paneli'),tr('Проверяю активный урок…','Dars tekshirilmoqda…'));
  const id=revision;
  try{const r=await call('board');if(visible()&&id===revision)activate(r);return}
  catch(e){if(!visible()||id!==revision)return;if(e!=='closed'){note(msg(e));btn(box,tr('Назад','Orqaga'),()=>lobby());return}}
  note(tr('45 минут · до 50 мест. Каждый решает разные квесты со своего уровня. Повтор одного квеста засчитывается один раз.','45 daqiqa · 50 joy. Har kim o‘z bosqichidan davom etadi. Har bir kvest faqat bir marta sanaladi.'));
  const row=document.createElement('label'),goal=document.createElement('select');row.textContent=tr('Цель за урок','Dars maqsadi');
  for(let i=1;i<=6;i++)goal.add(new Option(i+tr(' квест.',' kvest'),i));goal.value=3;row.append(goal);box.append(row);
  const start=btn(box,tr('Начать урок','Darsni boshlash'),async()=>{
   start.disabled=true;
   try{const r=await call('start',{goal:+goal.value});activate(r)}catch(e){note(msg(e));start.disabled=false}
  },'primary');
  btn(box,tr('Назад','Orqaga'),()=>lobby())
 }
 function activate(r){
  session={host:true,code:r.code,goal:r.goal,until:Date.now()+r.ends-r.now};
  store();label();if(visible()){board(r.rows||[]);if(!r.rows)poll()}
 }
 function board(rows){
  panel(tr('Код урока ','Dars kodi ')+session.code,'');
  const stats=box.querySelector('p');stats.className='roomStats';
  const t=document.createElement('strong');t.id='lessonTime';t.textContent=clock();
  stats.append(t,' · '+rows.length+'/50 · '+tr('Цель ','Maqsad ')+session.goal+' · ✓ '+rows.filter(x=>count(x.solved)>=session.goal).length+' · ✋ '+rows.filter(x=>x.help).length);
  const table=document.createElement('div');table.id='seats';box.append(table);
  if(!rows.length)table.textContent=tr('Покажи код классу. Здесь появятся участники.','Kodni sinfga ko‘rsat. Ishtirokchilar shu yerda chiqadi.');
  const pages=Math.max(1,Math.ceil(rows.length/6));page=Math.min(page,pages-1);
  for(const s of rows.slice(page*6,page*6+6)){
   const line=document.createElement('div');line.className=s.help?'asking':'';
   const done=count(s.solved);
   for(const text of ['№ '+s.number,tr('Квест ','Kvest ')+s.quest,done+'/'+session.goal,s.help?'✋':done>=session.goal?'✓':'·']){
    const cell=document.createElement('span');cell.textContent=text;line.append(cell)
   }
   table.append(line)
  }
  const controls=document.createElement('div');box.append(controls);
  btn(controls,'‹',()=>{page--;board(rows)}).disabled=!page;
  controls.append(' '+(page+1)+' / '+pages+' ');
  btn(controls,'›',()=>{page++;board(rows)}).disabled=page===pages-1;
  btn(controls,tr('Обновить','Yangilash'),poll);
  btn(box,tr('Завершить урок','Darsni tugatish'),()=>{
   panel(tr('Завершить урок?','Dars tugatilsinmi?'),tr('Список участников исчезнет. Прогресс в игре останется.','Ro‘yxat o‘chadi. O‘yin natijalari saqlanadi.'));
   btn(box,tr('Вернуться','Qaytish'),()=>board(rows));
   btn(box,tr('Завершить','Tugatish'),async()=>{try{await call('end',{code:session.code});clear();dialog.close()}catch(e){note(msg(e))}},'primary')
  })
 }
 let polling=false;
 async function poll(){
  if(polling||!session?.host||!visible()||!$('seats'))return;
  const id=revision;polling=true;
  try{const r=await call('board');if(id===revision&&visible()){unsent=false;board(r.rows)}}
  catch(e){if(visible()&&id===revision){if(e==='closed'){clear();lobby(msg(e))}else{unsent=true;note(msg(e))}}}
  finally{polling=false;label()}
 }
 function student(){
  panel(tr('Участник № ','Ishtirokchi № ')+session.number,tr('Код ','Kod ')+session.code+' · '+tr('Решено за урок ','Darsda yechildi ')+count(session.solved)+'/'+session.goal+(count(session.solved)>=session.goal?' ✓':'')+(unsent?' · '+msg('offline'):''));
  btn(box,session.help?tr('Помощь больше не нужна','Yordam kerak emas'):tr('✋ Нужна помощь','✋ Yordam kerak'),()=>{session.help=!session.help;store();label();student();syncSeat()});
  btn(box,tr('К игре','O‘yinga'),()=>{dialog.close();view('game')},'primary')
 }
 async function syncSeat(){
  const s=session;if(!s||s.host)return;
  if(busy){queued=true;return}busy=true;
  try{await call('progress',{code:s.code,token:s.token,solved:s.solved,help:s.help,quest:s.quest});if(s===session)unsent=false}
  catch(e){if(s===session){if(e==='closed'){clear();if(visible())lobby(msg(e))}else unsent=true}}
  finally{busy=false;label();if(s===session&&visible())student();if(queued){queued=false;syncSeat()}}
 }
 window.lessonUpdate=i=>{
  label();if(!session||session.host)return;
  if(i===undefined&&session.quest===state.q+1)return;
  if(i!==undefined&&Math.floor(session.solved/2**i)%2===0)session.solved+=2**i;
  session.quest=state.q+1;store();syncSeat()
 };
 launch.onclick=()=>{if(!session)lobby();else if(session.host)teacher();else{student();syncSeat()}};
 setInterval(()=>{if(session&&session.until<=Date.now()){clear();if(visible())lobby(tr('Время урока вышло.','Dars vaqti tugadi.'))}label()},1000);
 setInterval(poll,5000);
 setInterval(()=>{if(!document.hidden)syncSeat()},30000);
 label();if(session&&!session.host)syncSeat()
})();
