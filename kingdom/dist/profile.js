'use strict';
let account=null,slot='falcon-v01',pending=false,offline=false,loaded=false,lastSave='',timer;
const alias=['Falcon','Knight','Wizard','Ranger','Adventurer'];
function layoutText(){
 $('profile').textContent=account?.handle||tr('Профиль','Profil');
 $('journal').textContent=tr('Квесты ','Kvestlar ')+state.done+'/36   ·   ◈ '+gold();
 $('swap').textContent=document.body.classList.contains('reading')?tr('К игре','O‘yinga'):tr('К заданию','Topshiriqqa');
 document.querySelector('[data-i=demo]').textContent=account?(offline?tr('Локально · повторить в профиле','Mahalliy · profilda qayta urining'):pending?tr('Сохранение…','Saqlanmoqda…'):tr('Облако · ','Bulut · ')+account.guild):tr('Гость · сохранение на устройстве','Mehmon · qurilmada saqlanadi')
}
function cloudSave(){
 if(!account)return;
 let b=payload(),sig=JSON.stringify(b);if(sig===lastSave)return;
 clearTimeout(timer);pending=true;layoutText();timer=setTimeout(async()=>{
 try{const r=await api(b);if(!r)throw Error();lastSave=sig;offline=false}catch{offline=true}finally{pending=false;layoutText()}
 },180)
}
const payload=()=>({done:state.done,loot:[...loot].reduce((v,i)=>v|(1<<i),0)});
async function api(data){
 const res=await fetch('/api/profile',data?{keepalive:true,method:'POST',headers:{'Content-Type':'application/json','X-Falcon':'game'},body:JSON.stringify(data)}:{cache:'no-store'});
 if(!res.ok)throw Error(String(res.status));return res.json()
}
function activate(a,importing=false){
 account=a;slot='falcon-03-'+a.handle;let cache={};try{cache=JSON.parse(localStorage.getItem(slot)||'{}')}catch{}
 state.done=Math.max(a.done,cache.done||0);state.name=a.handle.split('-')[0];state.q=Math.min(35,state.done);state.won=state.failed=false;strikes=0;state.tab='guide';state.health=5;
 loot.clear();for(let i=0;i<3;i++)if((a.loot&(1<<i))||cache.loot?.includes(i))loot.add(i);
 Object.keys(attempts).forEach(k=>delete attempts[k]);Object.assign(attempts,cache.attempts||{});lastSave=JSON.stringify({done:a.done,loot:a.loot});spawn();sync()
}
function profilePanel(){
 keys.clear();modal(tr('Профиль героя','Qahramon profili'),account?account.handle+' · '+account.guild+' · '+state.done+'/36':tr('Вход через аккаунт сайта. Для регистрации выбери игровой ник и учебную группу. ФИО не нужны.','Sayt hisobidan kirish. O‘yin nomi va guruhni tanla. Ism-familiya kerak emas.'));
 let el=$('modalBody');
 if(!loaded){btn(el,tr('Повторить подключение','Qayta ulanish'),()=>connect(true));return}
 if(account){
 btn(el,tr('Синхронизировать','Sinxronlash'),async()=>{try{let r=await api(payload());if(!r)throw Error();offline=false;activate(r);profilePanel()}catch{el.querySelector('p').textContent=tr('Сервер недоступен','Server mavjud emas')}});let a=document.createElement('a');a.href='/signout-with-chatgpt?return_to=/';a.target='_top';a.textContent=tr('Выйти из аккаунта сайта','Sayt hisobidan chiqish');el.append(a);return}
 function select(label,items){let row=document.createElement('label');row.textContent=label;let s=document.createElement('select');items.forEach(v=>s.add(new Option(v,v)));row.append(s);el.append(row);return s}
 let name=select(tr('Ник','O‘yin nomi'),alias),group=select(tr('Класс','Sinf'),[5,6,7,8,9,10,11].flatMap(n=>[...'ABCD'].map(x=>n+x)));name.value=state.name;
 let c=document.createElement('input');c.type='checkbox';let label=document.createElement('label');label.append(c,tr(' Перенести гостевой прогресс',' Mehmon natijasini ko‘chirish'));el.append(label);
 let b=btn(el,tr('Создать профиль','Profil yaratish'),async()=>{b.disabled=true;try{let r=await api({register:true,handle:name.value+'-'+Math.floor(1000+Math.random()*9000),guild:group.value,...(c.checked?payload():{done:0,loot:0})});activate(r);profilePanel()}catch{el.querySelector('p').textContent=tr('Повтори подключение или выбери другой ник.','Qayta ulan yoki boshqa nom tanla.');b.disabled=false}},'primary')
}
async function connect(show=false){try{let a=await api();loaded=true;if(a)activate(a);if(show)profilePanel()}catch{loaded=false;if(show)modal(tr('Гостевой режим','Mehmon rejimi'),tr('Вход недоступен. Прогресс сохраняется в этом браузере.','Kirish mavjud emas. Natija brauzerda saqlanadi.'))}}
function setup(){
 $('profile').onclick=profilePanel;
 $('journal').onclick=()=>{modal(tr('Журнал квестов','Kvestlar jurnali'),$('chapters').textContent);let el=$('modalBody');[...$('steps').children].forEach((b,i)=>{btn(el,b.textContent,()=>{$('modal').close();selectQuest(Math.floor(state.q/6)*6+i)},'option').disabled=b.disabled})};
 $('swap').onclick=()=>{keys.clear();document.body.classList.toggle('reading');layoutText()};
 $('changelog').onclick=()=>modal('v0.5 · Falcon Play',tr('Комната на 45 минут. Учитель видит прогресс и просьбы о помощи. Для входа нужен код урока.','45 daqiqalik dars. O‘qituvchi natija va yordam so‘rovlarini ko‘radi. Dars kodi bilan kiring.'));
 function fit(){let w=innerWidth,h=innerHeight,m=w<720&&h>w;document.body.classList.toggle('mobile',m);if(!m)document.body.classList.remove('reading');let scale=Math.min(1,w/(m?360:1090),h/(m?630:660));document.body.style.zoom=scale;document.body.style.height=Math.floor(h/scale)+'px';layoutText()}
 addEventListener('resize',fit);fit();connect()
}
