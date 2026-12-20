'use strict';
const $=x=>document.getElementById(x);
const translations={
world:['Королевство','Qirollik'],map:['Карта королевства','Qirollik xaritasi'],chapter:['ГЛАВА I · ФАЛЬКОНИЯ','I BOB · FALKONIYA'],village:['Деревня Рассвета','Tong qishlog‘i'],solo:['Одиночное приключение','Yakka sarguzasht'],move:['Движение','Harakat'],talk:['Взаимодействовать','Muloqot'],bag:['Инвентарь','Inventar'],guide:['Гайд','Qo‘llanma'],task:['Задание','Topshiriq'],start:['Начать задание','Topshiriqni boshlash'],next:['Следующий квест','Keyingi kvest'],retry:['Повторить гайд','Qo‘llanmani takrorlash'],progress:['ПРОГРЕСС КАМПАНИИ','KAMPANIYA JARAYONI'],gold:['золота','oltin'],library:['Библиотека Кодекса','Kodeks kutubxonasi'],back:['Вернуться в деревню','Qishloqqa qaytish'],demo:['Тестовая сборка · Прогресс хранится на устройстве','Sinov versiyasi · Natijalar qurilmada saqlanadi'],updates:['Обновления','Yangilanishlar']};
let saved={};try{saved=JSON.parse(localStorage.getItem(slot)||'{}')||{}}catch{}
const state={lang:saved.lang===1?1:0,done:Math.min(18,Math.max(0,Number(saved.done)||0)),name:['Adventurer','Falcon','Knight','Wizard','Ranger'].includes(saved.name)?saved.name:'Adventurer',view:'game',tab:'guide',q:0,failed:false,won:false,variant:0,health:5};
state.q=Math.min(17,state.done);
const tr=(ru,uz)=>state.lang?uz:ru;
const quests=[
{title:['Зов хранителя','Qo‘riqchining chaqiruvi'],npc:['Хранитель Алрик','Qo‘riqchi Alrik'],icon:'🧙',story:['Кодекс расколот. Произнеси первое заклинание, чтобы разбудить его силу.','Kodeks parchalanib ketdi. Kuchini uyg‘otish uchun ilk afsunni ayt.'],theory:['Функция print() выводит текст на экран. Строки заключаются в кавычки.','print() funksiyasi matnni ekranga chiqaradi. Satrlar qo‘shtirnoq ichida yoziladi.'],example:'print("Falcon")',questions:[{code:'print("Magic")',a:['Magic','"Magic"','print'],correct:0},{code:'print("Knight")',a:['print','Knight','"Knight"'],correct:1},{code:'print("Gold")',a:['"Gold"','print','Gold'],correct:2}]},
{title:['Золото кузнеца','Temirchining oltini'],npc:['Кузнец Бран','Temirchi Bran'],icon:'⚒',story:['Помоги подсчитать золото для новых инструментов.','Yangi asboblar uchun oltinni hisoblashga yordam ber.'],theory:['Переменная хранит значение. Оператор = присваивает его. Знак + складывает числа.','O‘zgaruvchi qiymat saqlaydi. = qiymat beradi, + sonlarni qo‘shadi.'],example:'gold = 10\ngold = gold + 5\nprint(gold)',questions:[{code:'coins = 7\ncoins = coins + 3\nprint(coins)',a:['7','10','73'],correct:1},{code:'coins = 8\ncoins = coins + 4\nprint(coins)',a:['12','84','8'],correct:0},{code:'coins = 5\ncoins = coins + 9\nprint(coins)',a:['59','5','14'],correct:2}]},
{title:['Мост через реку','Daryo ustidagi ko‘prik'],npc:['Плотник Эдгар','Duradgor Edgar'],icon:'🪵',story:['Пять досок исчезли. Восстанови мост магией цикла, и путь откроется.','Beshta taxta yo‘qolgan. Sikl yordamida ko‘prikni tikla va yo‘l ochiladi.'],theory:['Цикл for повторяет команду. range(5) даёт пять повторений. Отступ обозначает тело цикла.','for sikli buyruqni takrorlaydi. range(5) besh marta takrorlaydi. Chekinish sikl tanasini belgilaydi.'],example:'for i in range(3):\n    print("Wood")',questions:[{code:'for i in range(5):\n    print("Wood")',a:['4','5','6'],correct:1},{code:'for i in range(5):\n    print("Plank")',a:['5','0','4'],correct:0},{code:'for i in range(5):\n    print(i)',a:['6','4','5'],correct:2}]}
];
const wiki=[
['print()','print()',['Выводит числа, строки и другие значения. Строки передаются в кавычках.','Son, satr va boshqa qiymatlarni chiqaradi. Matn qo‘shtirnoq ichida yoziladi.'],'print("Hello")\nprint(42)','Hello\n42'],
['Переменные','O‘zgaruvchilar',['Имя переменной позволяет сохранить значение и использовать его позже.','O‘zgaruvchi qiymatni saqlash va keyin ishlatish imkonini beradi.'],'coins = 10\nprint(coins)','10'],
['Типы данных','Ma’lumot turlari',['int — целое число, float — дробное, str — строка, bool — логическое значение.','int — butun son, float — kasr, str — satr, bool — mantiqiy qiymat.'],'print(type(7).__name__)','int'],
['Операторы','Operatorlar',['+ складывает, - вычитает, * умножает, / делит, % возвращает остаток.','+ qo‘shadi, - ayiradi, * ko‘paytiradi, / bo‘ladi, % qoldiqni beradi.'],'print(5 + 3)\nprint(10 % 3)','8\n1'],
['Условия','Shartlar',['if выполняет блок, когда условие истинно. else выполняется иначе.','if shart rost bo‘lsa blokni bajaradi. Aks holda else bajariladi.'],'gold = 20\nif gold >= 10:\n    print("Open")\nelse:\n    print("Locked")','Open'],
['Цикл for','for sikli',['range(n) создаёт последовательность от 0 до n-1. Цикл обходит её и повторяет тело.','range(n) 0 dan n-1 gacha ketma-ketlik yaratadi. Sikl tanasini takrorlaydi.'],'for i in range(3):\n    print(i)','0\n1\n2'],
['Списки','Ro‘yxatlar',['Список хранит несколько значений. Индекс первого элемента — 0.','Ro‘yxat bir nechta qiymat saqlaydi. Birinchi element indeksi 0.'],'items = ["Sword", "Shield"]\nprint(items[0])','Sword'],
['Функции','Funksiyalar',['def определяет функцию. return возвращает результат.','def funksiyani aniqlaydi. return natijani qaytaradi.'],'def add(a, b):\n    return a + b\nprint(add(2, 3))','5']
];
function showTab(tab){document.body.classList.toggle('answering',tab==='task');state.tab=tab;$('guide').hidden=tab!=='guide';$('task').hidden=tab!=='task';$('guideTab').classList.toggle('selected',tab==='guide');$('taskTab').classList.toggle('selected',tab==='task')}
function view(name){state.view=name;document.querySelectorAll('.view').forEach(v=>v.hidden=v.id!==name);document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.view===name));keys.clear();if(name==='wiki')renderWiki();if(name==='map')renderMap()}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>view(b.dataset.view));$('brand').onclick=e=>{e.preventDefault();view('game')};$('language').onclick=()=>{state.lang=1-state.lang;sync()};
let articleIndex=0,page=0;function renderWiki(){const f=$('search').value.toLowerCase();const list=$('articles');list.replaceChildren();wiki.forEach((w,i)=>{if(f&&!w[0].toLowerCase().includes(f)&&!w[1].toLowerCase().includes(f)&&!w[3].toLowerCase().includes(f))return;const b=document.createElement('button');b.textContent=w[state.lang];b.onclick=()=>{articleIndex=i;list.closest('.wikiwrap').classList.add('detail');renderWiki()};list.append(b)});let all=[...list.children],count=Math.max(1,Math.ceil(all.length/5));page=Math.min(count-1,page);all.forEach((b,i)=>{b.hidden=Math.floor(i/5)!==page;b.classList.toggle('current',b.textContent===wiki[articleIndex][state.lang])});let pg=$('pages');pg.replaceChildren();btn(pg,'−',()=>{page--;renderWiki()}).disabled=!page;pg.append(' '+(page+1)+' / '+count+' ');btn(pg,'+',()=>{page++;renderWiki()}).disabled=page>=count-1;if(!all.length)list.textContent=tr('Нет совпадений','Natija yo‘q');const w=wiki[articleIndex];const a=$('article');a.replaceChildren();btn(a,tr('Все статьи','Barcha maqolalar'),()=>a.closest('.wikiwrap').classList.remove('detail'),'allarticles');for(const [tag,txt] of [['h2',w[state.lang]],['p',w[2][state.lang]],['pre',w[3]],['h3',tr('Результат','Natija')],['pre',w[4]]]){const e=document.createElement(tag);e.textContent=txt;a.append(e)}}$('search').oninput=()=>{page=0;renderWiki()};
function modal(title,body){$('modalBody').replaceChildren();let h=document.createElement('h2');h.textContent=title;let p=document.createElement('p');p.textContent=body;$('modalBody').append(h,p);if(!$('modal').open)$('modal').showModal()}
$('settings').onclick=()=>{keys.clear();modal(tr('Настройки','Sozlamalar'),tr('Выбери вымышленное имя. Настоящие данные не нужны.','To‘qima nom tanla. Haqiqiy ma’lumot kerak emas.'));const s=document.createElement('select');['Adventurer','Falcon','Knight','Wizard','Ranger'].forEach(x=>{const o=document.createElement('option');o.textContent=x;o.value=x; s.append(o)});s.value=state.name;s.onchange=()=>{state.name=s.value;sync()};$('modalBody').append(s)};
function marker(x,y,text){ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.fillStyle='#0b1320e0';ctx.fillRect(x-ctx.measureText(text).width/2-5,y-13,ctx.measureText(text).width+10,17);ctx.fillStyle='#f5e7c4';ctx.fillText(text,x,y)}
const zones=[['Деревня Рассвета','Tong qishlog‘i'],['Шепчущий лес','Shivirlovchi o‘rmon'],['Чёрный бастион','Qora qal’a']];
const actors=[...quests.map(q=>q.npc),['Следопыт Лин','Izquvar Lin'],['Алхимик Роза','Alkimyogar Roza'],['Друид Финн','Druid Finn'],['Страж Айрис','Soqchi Iris'],['Мастер Оуэн','Usta Owen'],['Варг • Страж печати','Varg • Muhr soqchisi']];
const L=a=>a[state.lang], zoneOf=i=>Math.floor(i/6), zone=()=>zoneOf(state.q);
function lesson(title,story,topic,theory,example,out,build,mode='input'){
 const i=quests.length,who=zoneOf(i)*3+Math.floor(i%6/2);
 const questions=Array.from({length:8},(_,v)=>{const [code,result,wrong]=build(v+3);return {code,result:String(result),wrong}});
 quests.push({title,story,theory,example,npc:actors[who],icon:['🧙','⚒','🪵','🏹','⚗','🌿','🛡','⚙','🐲'][who],questions,mode});
 wiki.push([...topic,theory,example,out]);
}
lesson(['Письмо в тубусе','G‘ilofdagi maktub'],['Соедини две части пароля на свитке.','O‘ramdagi parol qismlarini birlashtir.'],['Склейка строк','Satrlarni birlashtirish'],['Знак + соединяет строки без пробела. Кавычки в вывод не входят.','+ satrlarni bo‘shliqsiz birlashtiradi. Qo‘shtirnoq chiqmaydi.'],'print("Sun" + "rise")','Sunrise',n=>['print("Sky" + "'+n+'")','Sky'+n]);
lesson(['Склад стрел','O‘qlar ombori'],['Раздели стрелы между дозорными поровну. Сколько получит каждый?','O‘qlarni soqchilarga teng bo‘l. Har biri nechta oladi?'],['Целая часть','Butun bo‘linma'],['Для положительных чисел // показывает число полных групп.','Musbat sonlarda // to‘liq guruhlar sonini beradi.'],'print(14 // 4)','3',n=>['print('+(4*n+2)+' // 4)',n,[n+1,2]],'pick');
lesson(['Плата за проход','Yo‘l haqi'],['Остаток монет станет ключом к лесу.','Qolgan tangalar o‘rmon kaliti bo‘ladi.'],['Остаток %','Qoldiq %'],['a % b возвращает остаток от деления a на b.','a % b ifodasi a ni b ga bo‘lgandagi qoldiqni beradi.'],'print(17 % 5)','2',n=>['print('+(n*3+1)+' % 7)',(n*3+1)%7]);
lesson(['Следы на мху','Moxdagi izlar'],['Сокол заметил надпись. Сосчитай все знаки.','Lochin yozuv topdi. Belgilarni sana.'],['Длина len','len uzunligi'],['len считает символы строки, включая пробелы.','len satrdagi barcha belgilarni, hatto bo‘shliqni ham sanaydi.'],'print(len("A B"))','3',n=>['print(len("'+ 'x'.repeat(n)+' A"))',n+2]);
lesson(['Ложная тропа','Soxta yo‘l'],['Проверь, хватает ли факелов отряду.','Mash’alalar guruhga yetishini tekshir.'],['Сравнение','Taqqoslash'],['>= означает «больше или равно». Результат сравнения — True или False.','>= katta yoki teng degani. Natija True yoki False.'],'print(3 >= 3)','True',n=>['print('+n+' >= '+(n+n%2)+')',n%2?'False':'True',[n%2?'True':'False',n]],'pick');
lesson(['Зелье росы','Shabnam eliksiri'],['Выбери ветку рецепта по температуре.','Haroratga mos retseptni tanla.'],['Ветка else','else tarmog‘i'],['Сначала вычисли условие. При False сработает только блок else.','Avval shartni tekshir. False bo‘lsa faqat else ishlaydi.'],'if 2 > 3:\n    print("Hot")\nelse:\n    print("Cold")','Cold',n=>['heat = '+n+'\nif heat > '+(n-1+n%2*2)+':\n    print("Fire")\nelse:\n    print("Ice")',n%2?'Ice':'Fire']);
lesson(['Руны эха','Aks-sado runalari'],['Восстанови пропущенный знак повторения.','Takrorlash belgisini tikla.'],['Повтор строки','Satrni takrorlash'],['Умножение строки на число повторяет её. Впиши один оператор вместо ?.','Satrni songa ko‘paytirish uni takrorlaydi. ? o‘rniga bitta amal yoz.'],'print("ha" * 2)','haha',n=>['print("A" ? '+n+')  # '+ 'A'.repeat(n),'*',['+','/']],'fix');
lesson(['Сумка друида','Druid xaltasi'],['Извлеки из сумки нужную траву.','Xaltadan kerakli o‘tni ol.'],['Индексы','Indekslar'],['Индекс 0 у первого элемента, 1 у второго. Индекс -1 у последнего.','Birinchi indeks 0, ikkinchisi 1. Oxirgisi -1.'],'print(["A", "B"][-1])','B',n=>['herbs = ["Mint", "Rose", "Fern"]\nprint(herbs['+[0,1,-1][n%3]+'])',['Mint','Rose','Fern'][n%3]]);
lesson(['Круг светляков','Yog‘du qo‘ng‘izlar'],['Сложи огоньки, чтобы зажечь ворота бастиона.','Qal’a darvozasini yoqish uchun chiroqlarni jamla.'],['Накопление','Yig‘ish'],['total += x прибавляет x к текущей сумме на каждом шаге.','total += x har qadamda x ni joriy yig‘indiga qo‘shadi.'],'total = 0\nfor x in [1, 2]:\n    total += x\nprint(total)','3',n=>['s = 1\nfor x in ['+n+', 2, 3]:\n    s += x\nprint(s)',n+6,[n+5,n*6]],'pick');
lesson(['Код ворот','Darvoza kodi'],['Считай три символа с пластины.','Lavhadan uchta belgini o‘qi.'],['Срез строки','Satr kesimi'],['s[a:b] берёт символы с позиции a до b, исключая b. Счёт начинается с нуля.','s[a:b] a dan b gacha oladi, b kirmaydi. Hisob 0 dan boshlanadi.'],'print("Falcon"[1:4])','alc',n=>['print("'+n+'RUNE"[1:4])',(n+'RUNE').slice(1,4)]);
lesson(['Ключ из пепла','Kul kaliti'],['Исправь проверку равенства, чтобы открыть замок.','Qulfni ochish uchun tenglik tekshiruvini tuzat.'],['Равенство','Tenglik'],['= записывает значение, == сравнивает два значения. Замени ?.','= qiymat beradi, == ikki qiymatni solishtiradi. ? ni almashtir.'],'print(5 == 5)','True',n=>['key = '+n+'\nif key ? '+n+':\n    print("Open")','==',['=','!=']],'fix');
lesson(['Кристаллы башни','Minora kristallari'],['Определи заряд последнего кристалла.','Oxirgi kristall quvvatini top.'],['Метод append','append usuli'],['append добавляет один элемент в конец списка. Сам список изменяется.','append ro‘yxat oxiriga bitta element qo‘shadi. Ro‘yxat o‘zgaradi.'],'a = [4]\na.append(7)\nprint(a[-1])','7',n=>['a = [2, '+n+']\na.append(a[1] + 4)\nprint(a[-1])',n+4]);
lesson(['Меч Оуэна','Owen qilichi'],['Вычисли силу оружия после закалки.','Toblangan qurol kuchini hisobla.'],['Аргументы','Argumentlar'],['При вызове функции аргумент заменяет параметр. return передаёт значение обратно.','Funksiya chaqirilganda parametr argument qiymatini oladi. return natijani qaytaradi.'],'def power(x):\n    return x * 2\nprint(power(4))','8',n=>['def forge(x):\n    return x * 3 + 1\nprint(forge('+n+'))',n*3+1]);
lesson(['Щит Варга','Varg qalqoni'],['Найди сумму чётных зарядов, чтобы пробить щит.','Qalqonni yorish uchun juft zaryadlar yig‘indisini top.'],['Фильтр в цикле','Siklda saralash'],['У чётного числа остаток от деления на 2 равен 0. Суммируй только подходящие числа.','Juft son 2 ga qoldiqsiz bo‘linadi. Faqat mos sonlarni qo‘sh.'],'print(8 % 2 == 0)','True',n=>['s = 0\nfor x in [2, '+n+', 6]:\n    if x % 2 == 0:\n        s += x\nprint(s)',8+(n%2?0:n)]);
lesson(['Варг • Последняя печать','Varg • So‘nggi muhr'],['Сломай три печати Варга. С каждым ударом меняется заклинание.','Vargning uch muhrini buz. Har zarbada afsun o‘zgaradi.'],['Функция и цикл','Funksiya va sikl'],['Сначала вычисли результат функции для каждого элемента. Затем сложи результаты. Ошибка отнимает сердце.','Har bir element uchun funksiya natijasini top. So‘ng natijalarni qo‘sh. Xato bitta yurak oladi.'],'def hit(x):\n    return x + 1\nprint(hit(2) + hit(3))','7',n=>['def hit(x):\n    return x * '+(2+n%3)+' - 1\ns = 0\nfor x in [2, '+n+']:\n    s += hit(x)\nprint(s)',(2+n)*(2+n%3)-2]);
const loot=new Set((saved.loot||[]).filter(i=>[0,1,2].includes(i))), attempts=saved.attempts||{};
let strikes=0,burst=0;
const gold=()=>state.done*25+loot.size*50;
function save(){cloudSave();try{localStorage.setItem(slot,JSON.stringify({lang:state.lang,name:state.name,done:state.done,loot:[...loot],attempts}))}catch{}}
function btn(parent,label,fn,cls=''){let b=document.createElement('button');b.textContent=label;b.onclick=fn;b.className=cls;parent.append(b);return b}
function refresh(){layoutText();
 $('player').textContent=account?.handle||state.name;$('level').textContent=tr('Ур. ','Dar. ')+(state.done+1);
 $('hearts').textContent='♥ '.repeat(state.health)+'♡ '.repeat(5-state.health);
 $('xpbar').style.width=state.done/18*100+'%';$('money').textContent=gold();
 $('side').textContent='✦ '+tr('Тайники','Sirlar')+' '+loot.size+'/3';
 let list=$('steps');list.replaceChildren();$('chapters').textContent=L(zones[zone()])+' · '+state.done+'/18 · '+(state.done*100)+' XP';
 quests.forEach((q,i)=>{if(zoneOf(i)!==zone())return;let b=btn(list,(i<state.done?'✓ ':i>state.done?'🔒 ':'')+(i+1)+' · '+L(q.title),()=>selectQuest(i),'step '+(i<state.done?'done ':'')+(i===state.q?'current':''));b.disabled=i>state.done});
 save()
}
function sync(){
 document.documentElement.lang=state.lang?'uz':'ru';document.querySelectorAll('[data-i]').forEach(e=>e.textContent=L(translations[e.dataset.i]));
 document.querySelectorAll('[data-i=village]').forEach(e=>e.textContent=L(zones[zone()]));
 document.querySelector('[data-i=chapter]').textContent=tr('ГЛАВА ','BOB ')+['I','II','III'][zone()]+' · '+tr('ФАЛЬКОНИЯ','FALKONIYA');
 $('language').textContent=tr('UZ','RU');refresh();renderQuest();renderWiki();renderMap()
}
function renderQuest(){
 let q=quests[state.q];$('qnum').textContent=tr('КВЕСТ ','KVEST ')+(state.q+1)+' / 18';$('qtitle').textContent=L(q.title);$('npcname').textContent=L(q.npc);$('npcicon').textContent=q.icon;$('story').textContent=L(q.story);$('theory').textContent=L(q.theory);$('example').textContent=q.example;
 $('reward').textContent=state.done>state.q?'✓':'+100 XP';showTab(state.tab);question()
}
function question(){
 const q=quests[state.q],t=q.questions[((attempts[state.q]||0)+strikes)%q.questions.length],el=$('options');
 el.replaceChildren();$('next').hidden=!state.won||state.q===17;$('retry').hidden=!state.failed;
 $('question').textContent=(state.q===17?'⚔ '+(strikes+1)+'/3 · ':'')+(state.q===2?tr('Сколько раз выполнится print()?','print() necha marta bajariladi?'):q.mode==='fix'?tr('Чем заменить знак ?','? o‘rniga nima yoziladi?'):tr('Что выведет код?','Kod nimani chiqaradi?'));
 let pre=document.createElement('pre');pre.textContent=t.code;el.append(pre);
 $('feedback').textContent=state.failed?tr('Ошибка. Вернись к гайду и попробуй другой вариант.','Xato. Qo‘llanmani o‘qi va boshqa variantni sinab ko‘r.'):state.won?tr('Квест выполнен!','Kvest bajarildi!'):'';
 function check(ok){
 if(state.failed||state.won)return;
 if(!ok){state.failed=true;attempts[state.q]=(attempts[state.q]||0)+1;state.health--;if(!state.health){strikes=0;spawn();modal(tr('Возрождение','Qayta tirilish'),tr('Сокол вернул тебя к началу локации. Повтори гайд для восстановления здоровья.','Lochin seni ortga qaytardi. Kuch yig‘ish uchun qo‘llanmani takrorla.'))}refresh();question();return}
 burst=1;if(state.q===17&&strikes<2){strikes++;question();$('feedback').textContent=tr('Печать разрушена!','Muhr buzildi!');return}
 state.won=true;if(state.q===state.done)state.done++;refresh();question();
 if(state.q===2)$('feedback').textContent=tr('Мост восстановлен!','Ko‘prik tiklandi!');
 if(state.q===17){$('feedback').textContent=tr('Варг побеждён!','Varg yengildi!');modal(tr('Хранитель Кодекса','Kodeks qo‘riqchisi'),tr('Все 18 фрагментов собраны. В переплёте спрятана карта Стальной империи…','18 bo‘lak yig‘ildi. Muqovada Po‘lat imperiya xaritasi yashiringan…'))}
 }
 if(t.a||t.wrong){let a=t.a||[t.result,...t.wrong.map(String)];let right=t.a?a[t.correct]:t.result;let k=t.a?0:(state.q+(attempts[state.q]||0))%3;[...a.slice(k),...a.slice(0,k)].forEach(v=>{btn(el,v,()=>check(v===right),'option').disabled=state.failed||state.won})}
 else if(!state.failed&&!state.won){let inp=document.createElement('input');inp.placeholder=tr('Вывод без кавычек','Natija qo‘shtirnoqsiz');inp.maxLength=32;inp.autocomplete='off';el.append(inp);let submit=()=>{if(inp.value.trim())check(inp.value.trim()===t.result)};inp.onkeydown=e=>{if(e.key==='Enter')submit()};btn(el,tr('Проверить','Tekshirish'),submit,'primary')}
}
function selectQuest(i){if(i>state.done||i<0||i>=18)return;let changed=zoneOf(i)!==zone();if(i!==state.q||state.won){strikes=0;state.failed=false;state.won=false}state.q=i;state.tab='guide';if(changed)spawn();if(!state.health)state.health=5;sync()}
$('guideTab').onclick=()=>showTab('guide');$('taskTab').onclick=$('start').onclick=()=>showTab('task');$('next').onclick=()=>selectQuest(state.q+1);$('retry').onclick=()=>{state.failed=false;if(!state.health)state.health=5;state.tab='guide';sync()};
function renderMap(){
 let el=$('regions');el.replaceChildren();[...zones,['Стальная империя','Po‘lat imperiya'],['Теневое королевство','Soya qirolligi'],['Механический архипелаг','Mexanik arxipelag']].forEach((a,i)=>{
 let open=i<3&&state.done>=i*6,b=btn(el,'',()=>{selectQuest(Math.min(state.done,i*6+5));view('game')},'region');b.disabled=!open;b.innerHTML='<b>'+L(a)+'</b><p>'+(i<3?'Python · '+(i*6+1)+'–'+(i*6+6):['C++','Cybersecurity','Foundation'][i-3])+'</p>'+(open?tr('Войти','Kirish'):'🔒 '+(i<3?tr('Пройди квест ','Kvestni yakunla ')+i*6:tr('Скоро','Tez orada')));if(i<3){b.style.backgroundImage='linear-gradient(#07122277,#071222ee),url(assets/'+(i?'realm':'village')+'.webp)';b.style.backgroundSize=i?'100% 200%':'cover';b.style.backgroundPosition=i===2?'bottom':'top'}
 })}
$('close').onclick=()=>$('modal').close();
$('bag').onclick=()=>modal(L(translations.bag),[gold()+' ◈',state.done*100+' XP',tr('Фрагменты','Parchalar')+' '+state.done+'/18',...[[3,'Мостостроитель','Ko‘prik ustasi'],[6,'Герой деревни','Qishloq qahramoni'],[12,'Друг леса','O‘rmon do‘sti'],[18,'Победитель Варга','Varg g‘olibi']].filter(a=>state.done>=a[0]).map(a=>'★ '+a[state.lang+1]),...Array.from(loot,i=>'◆ '+L(relics[i]))].join(' · '));
$('changelog').onclick=()=>modal('v0.2 · Living Kingdom',tr('18 квестов, 3 тайника и бой с Варгом. Прогресс сохраняется в браузере.','18 kvest, 3 sir va Varg bilan jang. Natijalar brauzerda saqlanadi.'));
const relics=[['Перо сокола','Lochin pati'],['Лунная роса','Oy shabnami'],['Кристалл эха','Aks-sado kristalli']];
const hints=[['Перейди мост и иди вверх до арки.','Ko‘prikdan o‘t va yuqoridagi ravoqqa bor.'],['Ищи у водопада слева внизу.','Past chapdagi sharsharadan izla.'],['Ищи справа от трона у жаровни.','Taxtdan o‘ngdagi olov yonidan izla.']];
$('side').onclick=()=>modal(L(relics[zone()]),loot.has(zone())?(zone()===1?tr('Иди на север от центра поляны, за светляками. Нажми E у рун.','Maydon markazidan shimolga bor. Runalar yonida E ni bos.'):tr('Тайник открыт.','Sandiq ochildi.')):L(hints[zone()])+tr(' Нажми E у сундука.',' Sandiq yonida E ni bos.'));
const canvas=$('canvas'),ctx=canvas.getContext('2d',{alpha:false}),keys=new Set(),player={dir:'s'},images=['village','realm'].map(n=>{let img=new Image();img.src='assets/'+n+'.webp';return img});
const points=[[[390,244],[196,240],[534,334],[866,127]],[[315,222],[620,290],[850,208],[180,292]],[[303,247],[875,237],[578,188],[1020,270]]];
const cam={x:0,y:0};function spawn(){player.x=zone()?510:323;player.y=zone()?260:350;cam.x=player.x-384;cam.y=player.y-216}
function valid(x,y){
 if(!zone())return (x>126&&x<543&&y>193&&y<453&&!(x<165&&y>420))||(x>520&&x<(state.done>=3?830:652)&&y>331&&y<359)||(state.done>=3&&y>104&&y<355&&Math.abs(x-(818+Math.max(0,230-y)*.52))<29);
 if(zone()===1&&loot.has(1)&&x>530&&x<625&&y>65&&y<150)return true;if(zone()===1)return x>160&&x<1090&&y>125&&y<315&&!(x<250&&y<190);
 return x>175&&x<1040&&y>129&&y<318&&!(y<166&&(x<308||x>915))
}
function nearest(){return points[zone()].findIndex(([x,y])=>Math.hypot(x-player.x,y-player.y)<54)}
function interact(){
 let z=zone(),n=nearest();keys.clear();
 if(z===1&&player.y<110)return modal(tr('Тайная роща','Yashirin bog‘'),tr('На камне выгравирован знак C++. Сокол нашёл дорогу к Стальной империи.','Toshda C++ belgisi. Lochin Po‘lat imperiya yo‘lini topdi.'));if(n<0)return $('side').onclick();
 if(n===3){if(loot.has(z))return $('side').onclick();let v=z+2;modal(L(relics[z]),tr('Расшифруй замок. Сколько символов выведет программа?','Qulfni och. Dastur nechta belgi chiqaradi?')+' print("x" * '+v+')');for(let k=2;k<=4;k++)btn($('modalBody'),k,()=>{if(k===v){loot.add(z);refresh();burst=1;modal(L(relics[z]),'+50 ◈')}else modal(tr('Замок закрыт','Qulf yopiq'),tr('Умножение повторяет строку.','Ko‘paytirish satrni takrorlaydi.'))});return}
 let start=z*6+n*2;if(!z)start=[0,1,2][n];let i=L(quests[state.q].npc)===L(actors[z*3+n])?state.q:Math.min(start+(z?1:0),Math.max(start,state.done));
 modal(L(actors[z*3+n]),i>state.done?tr('Сначала заверши предыдущие задания.','Avval oldingi topshiriqlarni bajar.'):L(quests[i].story));if(i<=state.done)btn($('modalBody'),L(quests[i].title),()=>{$('modal').close();selectQuest(i)},'primary');btn($('modalBody'),tr('Где искать тайник?','Sandiq qayerda?'),$('side').onclick)
}
$('interact').onclick=interact;window.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(state.view!=='game'||$('modal').open||document.body.classList.contains('reading'))return;let k=e.code.startsWith('Key')?e.code.slice(3).toLowerCase():e.key.toLowerCase();k=({arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'})[k]||k;if(['w','a','s','d'].includes(k)){e.preventDefault();keys.add(k)}if(k==='e'&&!e.repeat)interact()});window.addEventListener('keyup',e=>{let k=e.code.startsWith('Key')?e.code.slice(3).toLowerCase():e.key.toLowerCase();keys.delete(({arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'})[k]||k)});window.addEventListener('blur',()=>keys.clear());document.querySelectorAll('[data-key]').forEach(b=>{let k=b.dataset.key;b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(k)};b.onpointerup=b.onpointercancel=()=>keys.delete(k);b.onlostpointercapture=()=>keys.delete(k)});
const P=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
const robe=['#8d58ce','#c15c31','#53854b','#467956','#b34067','#3fa19e','#345ca7','#bd693a','#813586'];
function draw(x,y,id,t,dir='s',walk=false){
 let hero=id<0,boss=id===8,c=hero?'#2857b7':robe[id],d='#15162b',a=hero?'#dce8f0':'#edbb78',h=hero?'#6779a1':'#713931',step=walk?Math.round(3*Math.sin(t*13)):0;
 ctx.save();ctx.translate(Math.round(x),Math.round(y));if(boss)ctx.scale(1.65,1.65);if(dir==='a')ctx.scale(-1,1);
 ctx.fillStyle='#10132366';ctx.beginPath();ctx.ellipse(0,1,16,5,0,0,7);ctx.fill();
 for(let s of [-1,1]){P(s*5-4,-11+s*step,8,12,d);P(s*5-3,-9+s*step,6,5,h);P(s*5-3,-4+s*step,7,3,'#593732')}
 ctx.translate(0,Math.round(walk?-Math.abs(step):Math.sin(t*3+id)));
 P(-13,-26,25,19,d);P(-11,-25,21,16,c);P(-9,-23,4,13,'#ffffff44');P(-10,-15,20,4,'#603127');P(-2,-16,5,5,'#f4bf57');
 for(let s of [-1,1]){P(s*12-3,-25-s*step,7,13,d);P(s*12-2,-24-s*step,5,6,a);P(s*12-2,-17-s*step,5,4,'#eeaa70')}
 P(-12,-41,24,17,d);P(-9,-45,18,24,d);P(-10,-39,20,13,h);P(-8,-43,16,9,a);P(-6,-43,5,6,'#fff1bf');P(-11,-37,22,3,a);
 if(dir!=='w'){let o=dir==='d'?4:0;P(-8+o,-33,16-o,10,boss?d:'#ffbf84');P(-6+o,-32,3,5,boss?'#ff4848':d);P(4+o,-32,3,5,boss?'#ff4848':d);P(-4+o,-24,7,2,'#ac5843')}
 if(hero){P(-3,-51,6,9,d);P(-8,-52,10,5,'#4f93ed');P(-12,-49,6,5,c);P(15,-35,4,20,d);P(16,-34,2,17,'#f3faff');P(11,-17,12,3,'#ffd567');if(dir==='w'){P(-10,-25,20,17,c);P(-2,-22,4,8,'#fbc864')}}
 if(id%3===0){for(let i=0;i<7;i++)P(-12+i*2,-42-i*2,24-i*3,3,c);P(-16,-40,32,4,d);P(15,-41,3,37,'#683426');P(13,-44,7,7,'#99ffff')}
 if(boss)for(let s of [-1,1]){P(s*12-3,-47,6,12,'#e6a33d');P(s*15-2,-53,4,9,'#ffda80');P(s*15-4,-28,9,8,'#b04454')}
 ctx.restore()
}
function light(x,y,r,color){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
let last=performance.now(),frames=0,ft=last;
function loop(now){
 requestAnimationFrame(loop);let dt=Math.min(.06,(now-last)/1000),t=now/1000;last=now;if(!canvas.clientWidth||document.hidden||state.view!=='game'||$('modal').open){ft=now;frames=0;return}
 let z=zone(),dx=+keys.has('d')-keys.has('a'),dy=+keys.has('s')-keys.has('w'),v=dt*154/(Math.hypot(dx,dy)||1);
 if(dx||dy)player.dir=dx?(dx>0?'d':'a'):(dy>0?'s':'w');
 if(valid(player.x+dx*v,player.y))player.x+=dx*v;if(valid(player.x,player.y+dy*v))player.y+=dy*v;
 let ratio=canvas.clientWidth/canvas.clientHeight,H=Math.min(z?360:540,(z?1150:900)/ratio),w=H*ratio;
 cam.x=Math.min((z?1280:960)-w,Math.max(0,cam.x+(player.x-w/2-cam.x)*Math.min(1,dt*8)));cam.y=Math.min((z?360:540)-H,Math.max(0,cam.y+(player.y-H/2-cam.y)*Math.min(1,dt*8)));
 ctx.setTransform(960/w,0,0,540/H,-Math.round(cam.x*960/w),-Math.round(cam.y*540/H));ctx.imageSmoothingEnabled=false;
 let bg=images[+!!z];if(!bg.naturalWidth)return;
 if(z)ctx.drawImage(bg,0,(z-1)*Math.floor(bg.height/2),bg.width,Math.floor(bg.height/2),0,0,1280,360);else ctx.drawImage(bg,0,0,960,540);
 if(!z){if(state.done>=3){for(let j=0;j<5;j++){let x=657+12*j;P(x,326,12,37,'#53301c');P(x+1,327,10,34,'#bc7638');P(x+2,328,9,3,'#f8bf73');P(x+5,333,2,2,'#674222');P(x+3,338,2,17,'#985025')}}else{ctx.strokeStyle='#ffcf65';ctx.setLineDash([5,4]);ctx.strokeRect(663,328,48,33);ctx.setLineDash([])}}
 if(z!==2)for(let i=0;i<26;i++){let y=(i*43+t*22)%(z?350:530);if(!z&&y>305&&y<385)continue;P((z?80:692)+Math.sin(i*29+t)*25,y,3+i%7,1,'#c4ffff99')}
 for(const [x,y] of !z?[[85,151]]:z===1?[]:[[419,58],[755,58],[105,260],[1170,260]]){light(x,y,46+Math.sin(t*11)*5,'#ff9b33aa');for(let j=0;j<6;j++)P(x+8*Math.sin(t*5+j),y-(j*9+t*29)%42,2,4,'#ffdc61')}
 if(z===1)for(let j=0;j<26;j++){let x=135+j*39+11*Math.sin(t+j),y=175+100*Math.sin(t*.5+j*9);P(x,y,3,3,'#fff995');light(x,y,10,'#fff14577')}
 let [cx,cy]=points[z][3];P(cx-16,cy-22,32,23,'#392139');P(cx-14,cy-20,28,18,'#a55727');P(cx-14,cy-14,28,4,'#ffcb58');P(cx-3,cy-15,6,8,'#ffe07b');if(loot.has(z))P(cx-14,cy-22,28,11,'#241827');else light(cx,cy-16,27,'#ffca5688');
 points[z].slice(0,3).forEach(([x,y],j)=>{let id=3*z+j;if(id===8&&state.done===18)return;draw(x,y,id,t);marker(x,y-(id===8?94:60),L(actors[id]));if(id===8){P(x-48,y-85,96,6,'#351331');P(x-48,y-85,32*(3-strikes),6,'#ee5163')}if(L(actors[id])===L(quests[state.q].npc)){ctx.fillStyle='#ffda66';ctx.font='bold 22px Georgia';ctx.fillText('!',x,y-(id===8?115:79)+Math.sin(t*3)*3)}});
 let {x,y}=player;draw(x,y,-1,t,player.dir,dx||dy);marker(x,y-61,account?.handle||state.name);
 let fy=y-39+4*Math.sin(t*4);P(x-37,fy,16,7,'#512c22');P(x-26,fy-4,7,7,'#ffe9c7');P(x-20,fy,5,3,'#fbb846');for(let s of [-1,1])for(let j=0;j<5;j++)P(x-32+s*j*3,fy-j*Math.sin(t*9)*2,4,5,j>2?'#4d332d':'#c08c45');
 if(burst>0){burst-=dt;for(let i=0;i<18;i++)P(x+Math.cos(i*2)*(1-burst)*63,y-26+Math.sin(i*2)*(1-burst)*60,4,4,'#ffcb60')}
 if(z===1&&loot.has(1)){light(575,84,37,'#6affd4aa');marker(575,85,'✧ C++ ✧')}let n=nearest(),msg=n===3?tr('E · Сундук','E · Sandiq'):n>=0?tr('E · Поговорить','E · Suhbat'):'';
 if(z===1&&player.y<110)msg=tr('E · Руны','E · Runalar');if($('near').textContent!==msg)$('near').textContent=msg;
 if(++frames&&now-ft>=1000){$('fps').textContent=Math.round(frames*1000/(now-ft))+' FPS';ft=now;frames=0}
}
spawn();sync();requestAnimationFrame(loop);setup()
