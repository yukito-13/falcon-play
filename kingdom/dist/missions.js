const missions=[
 [
  [
   "Выведи имя из name. В каждой проверке оно новое.",
   "name dagi ismni chiqar. Har sinovda ism o‘zgaradi."
  ],
  "print(\"name\")",
  [
   [
    "name='Moon'",
    "Moon"
   ],
   [
    "name='Sun'",
    "Sun"
   ],
   [
    "name='Fox'",
    "Fox"
   ],
   [
    "name='Fire'",
    "Fire"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Исправь расчёт. Выведи общую стоимость двух слитков a и b.",
   "Hisobni tuzat. a va b quymalarining jami narxini chiqar."
  ],
  "print(a-b)",
  [
   [
    "a=7; b=3",
    "10"
   ],
   [
    "a=4; b=4",
    "8"
   ],
   [
    "a=2; b=5",
    "7"
   ],
   [
    "a=13; b=2",
    "15"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Для каждой из n досок выведи Wood с новой строки.",
   "n ta taxtaning har biri uchun yangi qatorda Wood chiqar."
  ],
  "for i in range(5):\n    print(\"Wood\")",
  [
   [
    "n=5",
    "Wood\nWood\nWood\nWood\nWood"
   ],
   [
    "n=1",
    "Wood"
   ],
   [
    "n=3",
    "Wood\nWood\nWood"
   ],
   [
    "n=7",
    "Wood\nWood\nWood\nWood\nWood\nWood\nWood"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Собери пароль из a и b с дефисом между ними.",
   "a va b ni chiziqcha bilan birlashtirib parolni chiqar."
  ],
  "",
  [
   [
    "a='Red'; b='Fox'",
    "Red-Fox"
   ],
   [
    "a='A'; b='B'",
    "A-B"
   ],
   [
    "a='Blue'; b='Sky'",
    "Blue-Sky"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Раздай a стрел поровну b лучникам. Выведи долю одного без остатка.",
   "a o‘qni b kamonchiga teng bo‘l. Biriga tushgan butun sonni chiqar."
  ],
  "print(a / b)",
  [
   [
    "a=7; b=3",
    "2"
   ],
   [
    "a=4; b=4",
    "1"
   ],
   [
    "a=2; b=5",
    "0"
   ],
   [
    "a=13; b=2",
    "6"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Из a монет оплати максимум поездок по b монет. Выведи сдачу.",
   "a tangaga b narxda imkon qadar ko‘p safar qil. Qoldiqni chiqar."
  ],
  "",
  [
   [
    "a=7; b=3",
    "1"
   ],
   [
    "a=4; b=4",
    "0"
   ],
   [
    "a=2; b=5",
    "2"
   ],
   [
    "a=13; b=2",
    "1"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Каждый знак следа s означает два шага. Выведи число шагов.",
   "s dagi har belgi ikki qadam. Qadamlar sonini chiqar."
  ],
  "",
  [
   [
    "s='Moon'",
    "8"
   ],
   [
    "s='Sun'",
    "6"
   ],
   [
    "s='Fox'",
    "6"
   ],
   [
    "s='Fire'",
    "8"
   ],
   [
    "s='A B'",
    "6"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Для пути нужно b факелов. Есть a. Выведи True, если их хватит, иначе False.",
   "Yo‘lga b mash’al kerak. a ta bor. Yetsa True, aks holda False chiqar."
  ],
  "print(a>b)",
  [
   [
    "a=7; b=3",
    "True"
   ],
   [
    "a=4; b=4",
    "True"
   ],
   [
    "a=2; b=5",
    "False"
   ],
   [
    "a=13; b=2",
    "True"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "От 3 капель зелье готово. Выведи OK или WAIT.",
   "Kamida 3 tomchi bo‘lsa OK, aks holda WAIT chiqar."
  ],
  "if n > 3:\n    print(\"WAIT\")\nelse:\n    print(\"OK\")",
  [
   [
    "n=2",
    "WAIT"
   ],
   [
    "n=3",
    "OK"
   ],
   [
    "n=0",
    "WAIT"
   ],
   [
    "n=7",
    "OK"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Повтори руну s ровно n раз в одной строке и добавь ! в конце.",
   "s ni bir qatorda n marta takrorla va oxiriga ! qo‘sh."
  ],
  "print(s ? n)",
  [
   [
    "s='X'; n=3",
    "XXX!"
   ],
   [
    "s='Ab'; n=2",
    "AbAb!"
   ],
   [
    "s='R'; n=1",
    "R!"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Выведи сумму первого и последнего камней xs. Один камень считай дважды.",
   "xs ning birinchi va oxirgi toshlari yig‘indisini chiqar. Bitta bo‘lsa ikki bor sana."
  ],
  "",
  [
   [
    "xs=[2, 5, 4]",
    "6"
   ],
   [
    "xs=[3]",
    "6"
   ],
   [
    "xs=[0, 0, 1]",
    "1"
   ],
   [
    "xs=[8, 2, 2, 7]",
    "15"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Посчитай все огоньки в группах xs. Почини накопитель.",
   "xs guruhlaridagi jami chiroqlarni hisobla. Kodni tuzat."
  ],
  "total = 0\nfor x in xs:\n    total = x\nprint(total)",
  [
   [
    "xs=[2, 5, 4]",
    "11"
   ],
   [
    "xs=[3]",
    "3"
   ],
   [
    "xs=[0, 0, 1]",
    "1"
   ],
   [
    "xs=[8, 2, 2, 7]",
    "19"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Пароль состоит из трёх последних символов s. Выведи его.",
   "Parol s ning oxirgi uch belgisidan iborat. Uni chiqar."
  ],
  "print(s[:3])",
  [
   [
    "s='ABCD'",
    "BCD"
   ],
   [
    "s='WINTER'",
    "TER"
   ],
   [
    "s='SUN'",
    "SUN"
   ],
   [
    "s='KITE'",
    "ITE"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Открой замок при равенстве рун. Выведи OPEN или LOCK.",
   "Runalar teng bo‘lsa OPEN, aks holda LOCK chiqar."
  ],
  "if a = b:\n    print(\"OPEN\")\nelse:\n    print(\"LOCK\")",
  [
   [
    "a=7; b=3",
    "LOCK"
   ],
   [
    "a=4; b=4",
    "OPEN"
   ],
   [
    "a=2; b=5",
    "LOCK"
   ],
   [
    "a=13; b=2",
    "LOCK"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Добавь в конец xs его длину до изменения. Выведи весь список.",
   "xs oxiriga uning avvalgi uzunligini qo‘sh. Ro‘yxatni chiqar."
  ],
  "print(xs.append(len(xs)))",
  [
   [
    "xs=[2, 5, 4]",
    "[2, 5, 4, 3]"
   ],
   [
    "xs=[3]",
    "[3, 1]"
   ],
   [
    "xs=[0, 0, 1]",
    "[0, 0, 1, 3]"
   ],
   [
    "xs=[8, 2, 2, 7]",
    "[8, 2, 2, 7, 4]"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Меч удваивает силу n и даёт ещё 3. Исправь функцию и выведи результат.",
   "Qilich n kuchni ikki baravar qilib 3 qo‘shadi. Funksiyani tuzat va natijani chiqar."
  ],
  "def hit(x):\n    return (x+3)*2\nprint(hit(n))",
  [
   [
    "n=5",
    "13"
   ],
   [
    "n=1",
    "5"
   ],
   [
    "n=3",
    "9"
   ],
   [
    "n=7",
    "17"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Щит поглощает нечётные заряды. Выведи сумму чётных из xs.",
   "Qalqon toq zaryadlarni yutadi. xs dagi juftlar yig‘indisini chiqar."
  ],
  "total = 0\nfor x in xs:\n    pass\nprint(total)",
  [
   [
    "xs=[2, 5, 4]",
    "6"
   ],
   [
    "xs=[3]",
    "0"
   ],
   [
    "xs=[0, 0, 1]",
    "0"
   ],
   [
    "xs=[8, 2, 2, 7]",
    "12"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Броня гасит 2 единицы каждого удара xs. Выведи общий урон. Урон удара не ниже 0.",
   "Zirh xs dagi har zarbani 2 ga kamaytiradi. Har biri kamida 0. Jami zararni chiqar."
  ],
  "def hit(x):\n    return x-2\nprint(sum(hit(x) for x in xs))",
  [
   [
    "xs=[2, 5, 4]",
    "5"
   ],
   [
    "xs=[3]",
    "1"
   ],
   [
    "xs=[0, 0, 1]",
    "0"
   ]
  ],
  [
   ""
  ],
  [
   ""
  ],
  "",
  ""
 ],
 [
  [
   "Выведи здоровье после лечения на heal. Лимит здоровья 10.",
   "hp ga heal qo‘shilgach jonni chiqar. Chegara 10."
  ],
  "",
  [
   [
    "hp=8; heal=5",
    "10"
   ],
   [
    "hp=1; heal=2",
    "3"
   ],
   [
    "hp=10; heal=1",
    "10"
   ],
   [
    "hp=0; heal=10",
    "10"
   ]
  ],
  [
   "Полевой лекарь",
   "Tabib"
  ],
  [
   "min выбирает меньшее из чисел. Так можно задать потолок лечения.",
   "min kichik sonni tanlaydi. Davolash chegarasini shunday belgilash mumkin."
  ],
  "print(min(12, 9))",
  "9"
 ],
 [
  [
   "В повозке 4 места. Сколько повозок нужно для n путников? Выведи минимум.",
   "Aravaga 4 kishi sig‘adi. n yo‘lovchi uchun eng kam aravalar sonini chiqar."
  ],
  "print(n//4+1)",
  [
   [
    "n=8",
    "2"
   ],
   [
    "n=9",
    "3"
   ],
   [
    "n=0",
    "0"
   ],
   [
    "n=1",
    "1"
   ],
   [
    "n=13",
    "4"
   ]
  ],
  [
   "Цена каравана",
   "Karvon narxi"
  ],
  [
   "Если остался груз, понадобится ещё одна повозка. Проверь остаток %.",
   "Yuk ortsa yana arava kerak. Qoldiqni % bilan tekshir."
  ],
  "print(7 // 3, 7 % 3)",
  "2 1"
 ],
 [
  [
   "Допуск при key равном 1 и rank от 2. Выведи True или False.",
   "key 1 va rank kamida 2 bo‘lsa True, aks holda False chiqar."
  ],
  "",
  [
   [
    "key=1; rank=2",
    "True"
   ],
   [
    "key=0; rank=4",
    "False"
   ],
   [
    "key=1; rank=1",
    "False"
   ],
   [
    "key=1; rank=3",
    "True"
   ]
  ],
  [
   "Двойной дозор",
   "Ikki soqchi"
  ],
  [
   "and требует выполнения обоих условий, or хотя бы одного.",
   "and ikkala shartni, or kamida bittasini talab qiladi."
  ],
  "print(3 > 1 and 2 < 5)",
  "True"
 ],
 [
  [
   "С 22 до 6 часов выведи NIGHT, иначе DAY. В 6 уже день.",
   "22 dan 6 gacha NIGHT, boshqa payt DAY chiqar. 6 da kun boshlanadi."
  ],
  "",
  [
   [
    "h=23",
    "NIGHT"
   ],
   [
    "h=0",
    "NIGHT"
   ],
   [
    "h=6",
    "DAY"
   ],
   [
    "h=21",
    "DAY"
   ],
   [
    "h=22",
    "NIGHT"
   ],
   [
    "h=5",
    "NIGHT"
   ]
  ],
  [
   "Ночная смена",
   "Tungi navbat"
  ],
  [
   "Полночь делит смену на два интервала. Объедини их через or.",
   "Yarim tun navbatni ikki oraliqqa bo‘ladi. or bilan birlashtir."
  ],
  "print(5 < 2 or 5 > 4)",
  "True"
 ],
 [
  [
   "Убери крайние пробелы из s и выведи клеймо заглавными буквами.",
   "s chetlaridagi bo‘shliqlarni olib tashla va katta harflarda chiqar."
  ],
  "",
  [
   [
    "s='  sun'",
    "SUN"
   ],
   [
    "s='Axe '",
    "AXE"
   ],
   [
    "s=' Red fox '",
    "RED FOX"
   ],
   [
    "s='X'",
    "X"
   ]
  ],
  [
   "Клеймо кузницы",
   "Temirchi tamg‘asi"
  ],
  [
   "strip() убирает пробелы по краям, upper() переводит буквы в верхний регистр.",
   "strip() chetdagi bo‘shliqlarni olib tashlaydi, upper() harflarni katta qiladi."
  ],
  "print(\" axe \".strip().upper())",
  "AXE"
 ],
 [
  [
   "При покупке от 3 штук скидка 2 монеты на весь заказ. Выведи итог за n штук по price.",
   "Kamida 3 dona uchun jami 2 tanga chegirma. n dona price narxda qancha turadi?"
  ],
  "print(n*(price-2))",
  [
   [
    "n=2; price=4",
    "8"
   ],
   [
    "n=3; price=5",
    "13"
   ],
   [
    "n=7; price=2",
    "12"
   ],
   [
    "n=1; price=6",
    "6"
   ]
  ],
  [
   "Рынок",
   "Bozor"
  ],
  [
   "Сначала рассчитай стоимость. Скидка применяется ко всей покупке.",
   "Avval narxni hisobla. Chegirma butun xaridga beriladi."
  ],
  "cost = 5 * 3\nprint(cost - 2)",
  "13"
 ],
 [
  [
   "Выведи число отрицательных значений в xs.",
   "xs dagi manfiy sonlar sonini chiqar."
  ],
  "",
  [
   [
    "xs=[0, -2, 1]",
    "1"
   ],
   [
    "xs=[]",
    "0"
   ],
   [
    "xs=[-1, -3]",
    "2"
   ],
   [
    "xs=[4, 0]",
    "0"
   ]
  ],
  [
   "Ядовитые ягоды",
   "Zaharli mevalar"
  ],
  [
   "В цикле увеличивай счётчик, только когда выполняется условие.",
   "Siklda shart bajarilganda hisoblagichni oshir."
  ],
  "k=0\nfor x in [1,2]:\n    if x>1: k+=1\nprint(k)",
  "1"
 ],
 [
  [
   "Выведи первое число из xs больше 3. Если таких нет, выведи -1.",
   "xs dagi 3 dan katta birinchi sonni chiqar. Yo‘q bo‘lsa -1 chiqar."
  ],
  "",
  [
   [
    "xs=[2, 5, 4]",
    "5"
   ],
   [
    "xs=[3]",
    "-1"
   ],
   [
    "xs=[0, 0, 1]",
    "-1"
   ],
   [
    "xs=[8, 2, 2, 7]",
    "8"
   ],
   [
    "xs=[]",
    "-1"
   ]
  ],
  [
   "След волка",
   "Bo‘ri izi"
  ],
  [
   "break завершает цикл сразу. До цикла задай ответ для случая без следов.",
   "break siklni tugatadi. Iz yo‘q holati uchun oldindan javob ber."
  ],
  "for x in [2,3]:\n    print(x)\n    break",
  "2"
 ],
 [
  [
   "Выведи True, если s читается одинаково в обе стороны, иначе False.",
   "s ikki tomonga bir xil o‘qilsa True, aks holda False chiqar."
  ],
  "print(s[0]==s[-1])",
  [
   [
    "s='level'",
    "True"
   ],
   [
    "s='sun'",
    "False"
   ],
   [
    "s='a'",
    "True"
   ],
   [
    "s='abba'",
    "True"
   ],
   [
    "s='abca'",
    "False"
   ]
  ],
  [
   "Зеркало озера",
   "Ko‘l oynasi"
  ],
  [
   "Добавляй буквы в начало новой строки. MicroPython здесь не поддерживает шаг -1.",
   "Harflarni yangi satr boshiga qo‘sh. Bu yerda MicroPython -1 qadamini qo‘llamaydi."
  ],
  "r=\"\"\nfor c in \"red\": r=c+r\nprint(r)",
  "der"
 ],
 [
  [
   "Удали повторы из xs, сохрани порядок первых появлений. Выведи список.",
   "xs dan takrorlarni olib tashla. Dastlabki tartibda ro‘yxatni chiqar."
  ],
  "",
  [
   [
    "xs=[2, 5, 4]",
    "[2, 5, 4]"
   ],
   [
    "xs=[3]",
    "[3]"
   ],
   [
    "xs=[0, 0, 1]",
    "[0, 1]"
   ],
   [
    "xs=[8, 2, 2, 7]",
    "[8, 2, 7]"
   ],
   [
    "xs=[]",
    "[]"
   ],
   [
    "xs=[2, 1, 2, 1]",
    "[2, 1]"
   ]
  ],
  [
   "Травник",
   "Giyohlar"
  ],
  [
   "in проверяет наличие. Добавляй только новые элементы в пустой список.",
   "in mavjudlikni tekshiradi. Bo‘sh ro‘yxatga faqat yangi element qo‘sh."
  ],
  "print(3 in [1,3])",
  "True"
 ],
 [
  [
   "Сколько отдельных криков ka в записи s через запятую? Выведи число.",
   "Vergul bilan ajratilgan s da nechta alohida ka ovozi bor? Sonni chiqar."
  ],
  "print(s.count(\"ka\"))",
  [
   [
    "s='ka,ka,tu'",
    "2"
   ],
   [
    "s='kaka,tu'",
    "0"
   ],
   [
    "s='ka'",
    "1"
   ],
   [
    "s='tu,ka,ka,ka'",
    "3"
   ]
  ],
  [
   "Зов птиц",
   "Qushlar ovozi"
  ],
  [
   "split делит строку по разделителю, count считает совпадения.",
   "split satrni ajratadi, count mos elementlarni sanaydi."
  ],
  "print(\"a,b,a\".split(\",\").count(\"a\"))",
  "2"
 ],
 [
  [
   "Выведи длину самой длинной серии единиц подряд в xs. Пустая серия имеет длину 0.",
   "xs dagi ketma-ket 1 lar eng uzun qatorining uzunligini chiqar. Bo‘sh bo‘lsa 0."
  ],
  "best = run = 0\nfor x in xs:\n    pass\nprint(best)",
  [
   [
    "xs=[1, 1, 0, 1]",
    "2"
   ],
   [
    "xs=[0, 0]",
    "0"
   ],
   [
    "xs=[1, 1, 1]",
    "3"
   ],
   [
    "xs=[]",
    "0"
   ],
   [
    "xs=[0, 1, 0, 1, 1]",
    "2"
   ]
  ],
  [
   "Лесной привал",
   "O‘rmon oromi"
  ],
  [
   "Храни текущую и лучшую длину серии. После нуля обнуляй только текущую.",
   "Joriy va eng uzun ketma-ketlikni saqla. Nolda faqat joriy uzunlikni yangila."
  ],
  "best=2\nprint(max(best,3))",
  "3"
 ],
 [
  [
   "Сила A равна 3, B равна 7, остальные 0. Выведи силу руны s.",
   "A kuchi 3, B kuchi 7, qolganlari 0. s kuchini chiqar."
  ],
  "power={\"A\":3,\"B\":7}\nprint(power[s])",
  [
   [
    "s='A'",
    "3"
   ],
   [
    "s='B'",
    "7"
   ],
   [
    "s='C'",
    "0"
   ],
   [
    "s='Z'",
    "0"
   ]
  ],
  [
   "Книга рун",
   "Runalar kitobi"
  ],
  [
   "Словарь хранит пары ключ и значение. get принимает запасной ответ.",
   "Lug‘at kalit va qiymatlarni saqlaydi. get zaxira qiymatni qabul qiladi."
  ],
  "d={\"X\":2}\nprint(d.get(\"Y\",0))",
  "0"
 ],
 [
  [
   "Выведи индекс первого максимума в непустом xs. Начни с 0.",
   "Bo‘sh bo‘lmagan xs da birinchi eng katta son indeksini chiqar. Indeks 0 dan."
  ],
  "",
  [
   [
    "xs=[2, 5, 4]",
    "1"
   ],
   [
    "xs=[3]",
    "0"
   ],
   [
    "xs=[0, 0, 1]",
    "2"
   ],
   [
    "xs=[8, 2, 2, 7]",
    "0"
   ],
   [
    "xs=[4, 4, 1]",
    "0"
   ]
  ],
  [
   "Сигнальный огонь",
   "Signal olovi"
  ],
  [
   "enumerate даёт индекс и значение. Индексы начинаются с нуля.",
   "enumerate indeks va qiymatni beradi. Indeks noldan boshlanadi."
  ],
  "for i,x in enumerate([7,4]):\n    print(i,x)",
  "0 7\n1 4"
 ],
 [
  [
   "Ступени с 1 по n стоят каждая свой номер. Выведи общую цену.",
   "1 dan n gacha har zina narxi o‘z raqamiga teng. Jami narxni chiqar."
  ],
  "print(sum(range(n)))",
  [
   [
    "n=3",
    "6"
   ],
   [
    "n=0",
    "0"
   ],
   [
    "n=1",
    "1"
   ],
   [
    "n=10",
    "55"
   ]
  ],
  [
   "Лестница",
   "Zina"
  ],
  [
   "range не включает правую границу. Прибавляй стоимость каждого шага.",
   "range oxirgi chegarani olmaydi. Har qadam narxini qo‘sh."
  ],
  "print(list(range(1,4)))",
  "[1, 2, 3]"
 ],
 [
  [
   "Начальный заряд 1. Сколько удвоений нужно для заряда не ниже n? Выведи минимум.",
   "Boshlang‘ich quvvat 1. Kamida n ga yetish uchun eng kam necha marta ikki baravar oshirish kerak?"
  ],
  "",
  [
   [
    "n=5",
    "3"
   ],
   [
    "n=1",
    "0"
   ],
   [
    "n=8",
    "3"
   ],
   [
    "n=17",
    "5"
   ]
  ],
  [
   "Катапульта",
   "Katapulta"
  ],
  [
   "while повторяет блок, пока условие истинно. Меняй заряд на каждом шаге.",
   "while shart rost bo‘lsa davom etadi. Har qadamda quvvatni o‘zgartir."
  ],
  "x=1\nwhile x<5: x*=2\nprint(x)",
  "8"
 ],
 [
  [
   "В grid есть ряды разной длины. Выведи общее число ловушек (единиц).",
   "grid qatorlari turli uzunlikda. Jami tuzoqlar (1 lar) sonini chiqar."
  ],
  "",
  [
   [
    "grid=[[1, 0], [0, 1]]",
    "2"
   ],
   [
    "grid=[[], [1]]",
    "1"
   ],
   [
    "grid=[[0]]",
    "0"
   ],
   [
    "grid=[[1, 1, 1], [1]]",
    "4"
   ]
  ],
  [
   "Коридоры",
   "Yo‘laklar"
  ],
  [
   "Во вложенном цикле перебирай сначала ряды, затем клетки ряда.",
   "Ichki siklda avval qatorlarni, so‘ng kataklarni ko‘rib chiq."
  ],
  "for row in [[1],[2,3]]:\n    print(sum(row))",
  "1\n5"
 ],
 [
  [
   "Удары xs по врагу с hp жизнями. Выведи номер смертельного удара с 1 или 0, если враг выжил.",
   "Dushman joni hp, zarbalar xs. Hal qiluvchi zarba raqamini 1 dan chiqar. Tirik qolsa 0 chiqar."
  ],
  "turn = 0\nfor x in xs:\n    pass",
  [
   [
    "hp=5; xs=[3, 2, 9]",
    "2"
   ],
   [
    "hp=7; xs=[1, 2]",
    "0"
   ],
   [
    "hp=2; xs=[4]",
    "1"
   ],
   [
    "hp=9; xs=[1, 2, 6]",
    "3"
   ],
   [
    "hp=1; xs=[]",
    "0"
   ]
  ],
  [
   "Сердце бастиона",
   "Qal’a yuragi"
  ],
  [
   "После каждого удара обновляй здоровье. Считай ходы до победы. Если ударов не хватило, нужен отдельный ответ.",
   "Har zarbadan so‘ng jonni yangila. G‘alabagacha yurishlarni sana. Zarbalar yetmasa alohida javob ber."
  ],
  "hp=6\nfor x in [2,3]: hp-=x\nprint(hp)",
  "1"
 ]
];