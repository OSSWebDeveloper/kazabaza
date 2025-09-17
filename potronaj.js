const questions = [
  {
    question: "Stomatit nima",
    options: [
      "Til ildizining yallig’lanishi",
      "Og’iz bo’shlig’i shilliq pardasining yallig’lanishi",
      "Tilning yallig’lashi",
      "Milkning yallig’lanishi",
    ],
    answer: "Og’iz bo’shlig’i shilliq pardasining yallig’lanishi"
  },
  {
    question: "Dezinfektsiya turlariga qaysilar kiradi",
    options: [
      "kimyoviy, biologik, texnik",
      "profilaktik va o’choqli",
      "fizikaviy, kimyoviy, biologik",
      "mexanik, fizik, ijtimoiy",
    ],
    answer: "fizikaviy, kimyoviy, biologik"
  },
  {
    question: "Limfa tugunlari qaysi tekshirish orqali aniqlanadi",
    options: [
      "perkussiya, auskultatsiya",
      "perkussiya, palpatsiya",
      "palpatsiya, auskultatsiya",
      "palpatsiya, umumiy ko’rik",
    ],
    answer: "palpatsiya, umumiy ko’rik"
  },
  {
    question: "Patronaj xizmati tushunchasiga berilgan to’g’ri ta’rif ko’rsatilgan javobni aniqlang",
    options: [
      "umumiy amaliyot shifokorlari tomonidan olib boriladigan ilk yoshdagi bolalarda, tug’ruqgacha va tuqruqdan keyingi davrdagi ayollarga, “xonadonga tashriflarni tashkil qilish va bajarishni anglatadi”",
      "patronaj hamshiralari tomonidan olib boriladigan ilk yoshdagi bolalarda,  tug’ruqgacha va tuqruqdan keyingi davrdagi ayollarga, “xonadonga tashriflarni  tashkil qilish va bajarishni anglatadi”",
      "patronaj va oila hamshiralarining umumiy faoliyatlarning jamlanmasini anglatadi",
      "bo’lim va muolaja hamshiralari tomonidan olib boriladigan ilk yoshdagi bolalarda, tug’ruqgacha va tuqruqdan keyingi davrdagi ayollarga, “xonadonga tashriflarni tashkil qilish va bajarishni anglatadi”",
    ],
    answer: "patronaj hamshiralari tomonidan olib boriladigan ilk yoshdagi bolalarda,  tug’ruqgacha va tuqruqdan keyingi davrdagi ayollarga, “xonadonga tashriflarni  tashkil qilish va bajarishni anglatadi”"
  },
  {
    question: "Universal-progressiv modelning asosiy maqsadi bu",
    options: [
      "ota-onalar va ularning yaqinlari farovonligi bilan bog’liq ravishda bolalarning",
      "ota-onalarning oilaviy farovonligini himoya qilish hamda rijojlantirish",
      "mahalladagi har bir oilaning aqliy salohiyatini oshrish va rivojlantirish",
      "mahalla aholisining jismoniy salomatligi va farovonligini himoya qilish hamda rijojlantirishdir",
    ],
    answer: "ota-onalar va ularning yaqinlari farovonligi bilan bog’liq ravishda bolalarning"
  },
  {
    question: "Patronaj hamshiralarining faoliyatini tashkillashtirishda ishning samarasini oshirish uchun ularni qanday materiallar to’plami bilan ta’minlash zarur",
    options: [
      "noutbuk, printer, qo’l tarozi, santimetrli lenta, 2 turdagi - tana va xona haroratini o’lchash uchun termometr, tonometr, qo’lni dezifektsiya qilish uchun vosita, birinchi yordam ko’rsatish uchun dorilar to’plami, uslubiy ko’rsatmalar, eslatmalar bilan ta’minlanishi kerak",
      "qo’l tarozi, santimetrli lenta, tonometr, qo’lni dezifektsiya qilish uchun vosita, birinchi yordam ko’rsatish uchun dorilar to’plami, planshet, internet yoki Wi-Fi",
      "bo’y o’lchagich, qo’l tarozi, santimetrli lenta, 2 turdagi - tana va xona haroratini",
      "qo’l tarozi, santimetrli lenta, haroratini o’lchash uchun termometr, tonometr, qo’lni dezifektsiya qilish uchun xlor, dorilar to’plami, uslubiy ko’rsatmalar, eskizlar bilan ta’minlanishi zarur",
    ],
    answer: "bo’y o’lchagich, qo’l tarozi, santimetrli lenta, 2 turdagi - tana va xona haroratini"
  },
  {
    question: "Kasalliklar va ularning rivojlanish xavf omillarini aniqlash salomatlik guruhlariga tasniflash bemorlarga tavsiyalar berish maqsadida o’tkaziladigan tibbiy ko’rik majmuasi bu",
    options: [
      "maqsadli tibbiy ko’rik",
      "chuqurlashtirilgan tibbiy ko’rik",
      "profilaktik tibbiy ko’rik",
      "navbatdagi tibbiy-profilaktik ko’rik",
    ],
    answer: "chuqurlashtirilgan tibbiy ko’rik"
  },
  {
    question: "Аmaliyot hamshirasi poliklinikaning qaysi xonasida ish faoliyatini yuritib, kimlarni boshqaradi",
    options: [
      "amaliyot hamshirasi shifokor oldi koʼrik xonasida faoliyat yuritib, brigadada",
      "amaliyot hamshirasi muolaja xonasida faoliyat yuritib, brigadada faoliyat yuritayotgan hamshiralar faoliyatini boshqaradi",
      "amaliyot hamshirasi shifokor oldi koʼrik xonasida faoliyat yuritib, akushher- ginekolog faoliyatini boshqaradi",
    ],
    answer: "amaliyot hamshirasi shifokor oldi koʼrik xonasida faoliyat yuritib, brigadada"
  },
  {
    question: "OIV qoʼzgʼatuvchisini aniqlang",
    options: [
      "pilovirus",
      "bakteriya",
      "DNK saqlovchi virus",
      "retrovirus",
      "OIV virusi muzlatilgan zardobda qancha vaqtgacha saqlanadi",
      "5 yilgacha",
      "8 yilgacha",
      "20 yilgacha",
      "10 yilgacha",
    ],
    answer: "20 yilgacha"
  },
  {
    question: "Tarkibida OIV saqlanadigan potentsial xavfli biologik suyuqliklarni belgilang",
    options: [
      "qon, ona suti, koʼz yoshi, shaxvat, ter, siydik",
      "qon, shaxvat, qin suyuqligi, amniotik suyuqlik, ona suti, sinovial suyuqlik",
      "qusuq, soʼlak, najas, yiring, me’da va o’n ikki bamoql ichak suyuqligi",
      "koʼz yoshi, yiring, oshqozon shirasi, o’t suyuqligi",
    ],
    answer: "qon, shaxvat, qin suyuqligi, amniotik suyuqlik, ona suti, sinovial suyuqlik"
  },
  {
    question: "OIV infektsiyasining yuqish mexanizmini aniqlang",
    options: [
      "jinsiy, transmessiv, havo tomchi",
      "parenteral, vertikal, gorizontal",
      "jinsiy, parenteral, vertikal",
      "hashoratlar chaqqanda, iflos qoʼllar orqali, kontakt yo’l bilan",
    ],
    answer: "jinsiy, parenteral, vertikal"
  },
  {
    question: "OIV infektsiyasi bu qanday kasallik",
    options: [
      "belgisiz tashib yuruvchilikdan tortib immun tizimni zararlanishiga olib keladi va",
      "belgilarsiz tashib yuruvchilikdan tortib immun tizimni zararlaydi va o’xshash hisoblanadi",
      "belgisiz tashib yuruvchilikdan tortib, immun tizimni zararlanishini rivojlantiradi, muqarrar oʼlimga olib boruvchi kasallik",
      "oʼtkir yuqumli kasallik va shiddatli ravishda oʼlim bilan yakunlanishi mukin",
    ],
    answer: "belgisiz tashib yuruvchilikdan tortib immun tizimni zararlanishiga olib keladi va"
  },
  {
    question: "Bemorning holatini patronaj hamshirasi qanday baholaydi",
    options: [
      "Aktiv, passiv, majburiy",
      "Yaxshi, yomon",
      "Passiv, majburiy",
      "Aktiv, passiv",
    ],
    answer: "Aktiv, passiv, majburiy"
  },
  {
    question: "Patronaj hamshirasining vazifasi nima",
    options: [
      "Aholini sog’lomlashtirish",
      "Aholiga ijtimoiy yordam berish",
      "Emlash ishlarini olib borish",
      "Poliklinikada ish faoliyatini olib borish",
    ],
    answer: "Aholini sog’lomlashtirish"
  },
  {
    question: "Bemorning kasalligi tufayli o’z-o’ziga ta’sir etishi qanday ataladi",
    options: [
      "egrotogeniya",
      "yatrogeniya",
      "gospitalizm",
      "egogeniya",
    ],
    answer: "egogeniya"
  },
  {
    question: "Uy sharoitidagi hamshiralik parvarishini o’tkazishda bemor uchun qanday bosim qisqaradi",
    options: [
      "Iqtisodiy",
      "Ijtimoiy",
      "Ruhiy",
      "Ma’naviy",
    ],
    answer: "Ruhiy"
  },
  {
    question: "Sanitariya-oqartuv ishlaridan ko’zlangan maqsadni ko’rsating",
    options: [
      "mahallalarda salomatlik maktablarini yaratish",
      "turmush tarzini sog’lomlashtirish",
      "aholi orasida tibbiy saviyani oshirish",
      "sog’lom turmush tarzini targ’ib qilish",
    ],
    answer: "turmush tarzini sog’lomlashtirish"
  },
  {
    question: "Sog’lom turmush tarzi – bu",
    options: [
      "salomatlikni saqlash va mustahkamlashga qaratilgan inson xatti-harakatlarining",
      "jismoniy tizimli mashqlarni bajarish",
      "insonning salomatlik haqidagi bilimlaridan tashkil topgan dunyoqarashi",
      "insonning ruxiy salomatligi haqidagi bilimlaridan tashkil topgan dunyoqarashi",
    ],
    answer: "salomatlikni saqlash va mustahkamlashga qaratilgan inson xatti-harakatlarining"
  },
  {
    question: "Sog’lom turmush tarziga berilan ta’rifni belilang",
    options: [
      "salomatlikni saqlash va mustahkamlashga qaratilgan inson xatti-harakatlarining",
      "jismoniy tizimli mashqlarni bajarish",
      "insonning salomatlik haqidagi bilimlaridan tashkil topgan dunyoqarashi",
      "insonning ruxiy salomatligi haqidagi bilimlaridan tashkil topgan dunyoqarashi",
    ],
    answer: "salomatlikni saqlash va mustahkamlashga qaratilgan inson xatti-harakatlarining"
  },
  {
    question: "Patronaj hamshirasi o’zining qanday ko’nikmalarini oshirib borishi kerak",
    options: [
      "Amaliy",
      "Nazariy",
      "Maorifiy",
      "Ta’limiy",
    ],
    answer: "Amaliy"
  },
  {
    question: "Noverbal muloqot qanday amalga oshadi",
    options: [
      "bir insonnig ko’p kishilik guruh bilan suhbati",
      "imo-ishora, qo’l va gavda harakati bilan muomalada bo’lish",
      "og’zaki muloqot",
      "muloqotni samarali olib borish",
    ],
    answer: "imo-ishora, qo’l va gavda harakati bilan muomalada bo’lish"
  },
  {
    question: "Muloqot samarali bo’lishi uchun nechta element muhim",
    options: [
      "5ta",
      "3ta",
      "4ta",
      "2ta",
    ],
    answer: "2ta"
  },
  {
    question: "Inson his-tuyg’lari va emotsiyalarining tashqi ko’rinishi muloqotning qaysi vositasi orqali namoyon bo’ladi",
    options: [
      "ichki shaxsiy muloqot",
      "o’zaro shaxsiy muloqot",
      "noverbal muloqot",
      "verbal muloqot",
    ],
    answer: "noverbal muloqot"
  },
  {
    question: "Tana haroratini o’lchash joylari",
    options: [
      "og’iz bo’shlig’i, qo’ltiq osti, to’g’ri ichak",
      "qo’ltiq osti, to’g’ri ichak, tirsak bo’shlig’i",
      "og’iz bo’shlig’i, qo’ltiq osti, peshonada, tizza bo’shlig’i, to’g’ri ichak",
      "og’iz bo’shlig’i, tizza bo’g’imi, quloq ortida",
    ],
    answer: "og’iz bo’shlig’i, qo’ltiq osti, peshonada, tizza bo’shlig’i, to’g’ri ichak"
  },
  {
    question: "Puls qaysi sohalarda aniqlanadi",
    options: [
      "chakka, uyqu arteriyasi, bilak sohasi, tizza ko’zi osti (taqim arteriyasid,",
      "ensa soxasidan, qorin va oshqozon soxasida, barmoqda",
      "boshning yuqori qismida, peshona soxasida, qovuqda, to’piqda",
      "jag ostida, qorin va oshqozon soxasida, tizzada, boldirda, kichik chanoq soxasida",
    ],
    answer: "chakka, uyqu arteriyasi, bilak sohasi, tizza ko’zi osti (taqim arteriyasid,"
  },
  {
    question: "Nafas a’zolari kasalliklari ko’pincha qaysi belgilar bilan namoyon bo’ladi",
    options: [
      "nafas qisishi, yo’tal, qon tupurish, ko’krak qafasida og’riq, tana harorati",
      "nafas tezlashishi yoki to’xtab qolishi",
      "puls tezlashishi, balg’am tashlash, ishtahaning keskin oshib ketishi",
      "ko’krak qafasining yuqori qismida simillagan og’riq paydo bo’lishi, tana xaroratining birdaniga tushib ketishi",
    ],
    answer: "nafas qisishi, yo’tal, qon tupurish, ko’krak qafasida og’riq, tana harorati"
  },
  {
    question: "Tana haroratning o’zgarishiga qarab, isitmaning quyidagi turlari farqlanadi",
    options: [
      "doimiy yuqori isitma, remittirlovchi isitma, almashinib turadigan isitma,",
      "qisqa muddatli isitma, o’tkir isitma, o’rtacha isitm",
      "surunkali isitma, doimiy isitma, normal isitm",
      "aralash isitma, doimiy remittilovchi isitma, almashinib turadigan isitma, to’lqinsimon isitm",
    ],
    answer: "doimiy yuqori isitma, remittirlovchi isitma, almashinib turadigan isitma,"
  },
  {
    question: "Ota-ona o’smirga qanday mavzular haqida tarbiyaviy suhbat o’tkazishi lozim",
    options: [
      "javobgarlik xissi, jinsiy xulq-atvor tarbiyasi, o’smirlik davri muammolari,",
      "o’z-o’zini moddiy ta’minlash xissi, jinsiy aloqa, o’smirlik davridagi kasalliklar haqida",
      "organizmdagi salbiy o’zgarishlar, shaxsiy mulkka egalik xissi",
      "kelajakdagi orzu va niyatlarni rejalashtirish haqida, chekish va alkogolizmning organizmga ta’siri haqida",
    ],
    answer: "javobgarlik xissi, jinsiy xulq-atvor tarbiyasi, o’smirlik davri muammolari,"
  },
  {
    question: "Hamshiralik jarayoni- bu",
    options: [
      "bemorni davolash",
      "hamshiralik parvarishiga sistematik yondashuvi",
      "bemorni ovqatlantirish",
      "bemorga rahbarlik qilish",
    ],
    answer: "hamshiralik parvarishiga sistematik yondashuvi"
  },
  {
    question: "JSSTning sog’lom oilani shakllantirish asosiy tamoyillarini ko’rsating",
    options: [
      "kam bola tug’ish, umuman farzandsizlik, ekstragenital kasalliklar bilan kechadigan kasalliklar",
      "juda erta farzand ko’rish, juda kech farzand ko’rish, farzandlar orasidagi davr, ko’p bola tug’ish, homiladorlikni kasallik bilan kechishi",
      "o’ziga yoqmaydigan jinsli homiladan voz kechish, ko’p bola tashlash, rezus nomutanosiblik",
      "tez-tez farzand ko’rish, juda kech farzand ko’rish, yaqin qarindoshlar o’rtasidagi  nikoh, farzandlar orasidagi davrning kamligi, ko’p bola tug’ish, homiladorlikning  yuqumli kasallik bilan kechishi",
    ],
    answer: "tez-tez farzand ko’rish, juda kech farzand ko’rish, yaqin qarindoshlar o’rtasidagi  nikoh, farzandlar orasidagi davrning kamligi, ko’p bola tug’ish, homiladorlikning  yuqumli kasallik bilan kechishi"
  },
  {
    question: "Xalqaro hamshiralar kuni qachon nishonlanadi",
    options: [
      "7 may",
      "3 may",
      "12 may",
      "12 aprel",
    ],
    answer: "12 may"
  },
  {
    question: "Oilaviy poliklinika qanday bo’g’in",
    options: [
      "Uchlamchi bo’g’in",
      "Birlamchi bo’g’in",
      "Oraliq bo’g’in",
      "Ikkilamchi bo’g’in",
    ],
    answer: "Birlamchi bo’g’in"
  },
  {
    question: "Yotoq yara hosil bo’lmaydigan sohalarini aniqlang",
    options: [
      "tos sohasi, tovon sahasi, dumg’aza",
      "ensa sohasi, tovon, kurak sohasi",
      "qorin sohasi, yuz peshona sohasi",
      "to’piq, oyoq barmoqlari sohasi",
    ],
    answer: "qorin sohasi, yuz peshona sohasi"
  },
  {
    question: "Diyetoterapiya termini nimani anglatadi",
    options: [
      "stattsionarda ovqatlantirish",
      "to’laqonli ovqatlantirish",
      "davo maqsadida ovqatlantirish",
      "och holda davolash",
    ],
    answer: "davo maqsadida ovqatlantirish"
  },
  {
    question: "Sun’iy ovqatlantirishga qaysi javob kirmaydi",
    options: [
      "gastrostoma orqali",
      "parenteral ovqatlantirish",
      "choynaksimon idish va qoshiq yordamida",
      "Burun yoki og’izdan zond orqali ovqatlantirish",
    ],
    answer: "choynaksimon idish va qoshiq yordamida"
  },
  {
    question: "Tana haroratini o’lchashdan oldin nima uchun qo’ltiq sohasi quruq qilib artiladi",
    options: [
      "termometr yaxshi turishi uchun",
      "bemorga sovuq bo’lmasligi uchun",
      "gigiyenik maqsadda",
      "natija noto’g’ri bo’lmasligi uchun",
    ],
    answer: "natija noto’g’ri bo’lmasligi uchun"
  },
  {
    question: "Tana harorati kritik tushganda bemorni parvarish qilish uchun qanday muolajalar o’tkaziladi",
    options: [
      "bemor oqliqlarini va ich kiyimlarini almashtiriladi",
      "bemorga muzli xaltacha qo’yiladi",
      "yotoq yarani oldini olinadi",
      "bemor isitiladi va issiq choy beriladi",
    ],
    answer: "bemor isitiladi va issiq choy beriladi"
  },
  {
    question: "Tana harorati qaysi asbob yordamida o’lchanadi",
    options: [
      "dinamometr",
      "termometr",
      "monometr",
      "spirometr",
    ],
    answer: "termometr"
  },
  {
    question: "Termometrni birinchi qanday suvda xo’jalik sovuni bilan yuviladi",
    options: [
      "Qaynagan suvda",
      "Oqar suvda",
      "Distillangan suvda",
      "Gazli suvda",
    ],
    answer: "Oqar suvda"
  },
  {
    question: "Puls ritmining buzilishi qanday ataladi",
    options: [
      "taxisfigmiya",
      "bradikardiya",
      "bradisfigmiya",
      "aritmiya",
    ],
    answer: "aritmiya"
  },
  {
    question: "Minimal arterial qon bosim qanday ataladi",
    options: [
      "sistolik",
      "diastolik",
      "asistolik",
      "puls bosimi",
    ],
    answer: "diastolik"
  },
  {
    question: "Harorat tushushining qanday turlarini bilasiz",
    options: [
      "febril, litik, gipertermik",
      "subnormal, normal",
      "kritik, litik",
      "peretik, giperperetik, sistolik",
    ],
    answer: "kritik, litik"
  },
  {
    question: "Muloqotning verbal turiga qaysilar kiradi",
    options: [
      "yozma muloqot",
      "imo- ishira bilan muloqot",
      "og’zaki muloqot",
      "ichki shaxsiy muloqot",
    ],
    answer: "og’zaki muloqot"
  },
  {
    question: "Antropometriya nima",
    options: [
      "bemorning tana haroratini o’lchash",
      "bemor og’irligi, bo’yi va ko’krak aylanasini o’lchash",
      "qo’l va oyoq mushaklari kuchini olchash",
      "o’pkaning tiriklik sig’imini o’lchash",
    ],
    answer: "bemor og’irligi, bo’yi va ko’krak aylanasini o’lchash"
  },
  {
    question: "Yotoq yara hosil bo’lishining tashqi sabablariga kiradi",
    options: [
      "darmonsizlik, qarilik davri",
      "gigiyenik muolajalarni to’g’ri bajarish",
      "kiyim va oqliklarda burmalarning hosil bo’lishi",
      "kam va sifatsiz ovqat yeyish",
    ],
    answer: "kiyim va oqliklarda burmalarning hosil bo’lishi"
  },
  {
    question: "Bemorni yarim o’tirgan va yarim yotgan xolati qanday ataladi",
    options: [
      "“Sims” xolati",
      "“Trendelenburg” xolati",
      "Majburiy xolat",
      "“Fauler” xolati",
    ],
    answer: "“Fauler” xolati"
  },
  {
    question: "Uy sharoitida hamshiralik parvarishining kamchiliklari",
    options: [
      "Nisbatan kam vaqtni oladi",
      "Nisbatan ko’p vaqtni oladi",
      "Ko’p vaqtni talab etmaydi",
      "Bemor to’liq tuzalib ketadi",
    ],
    answer: "Nisbatan ko’p vaqtni oladi"
  },
  {
    question: "Pulsning tezlashuvi nima deb ataladi",
    options: [
      "taxipnoe",
      "taxikardiya",
      "gipotoniya",
      "bradikardiya",
    ],
    answer: "taxikardiya"
  },
  {
    question: "Nafas olishning tezlashishini anglatuvchi termini toping",
    options: [
      "dispnoe",
      "taxipnoye",
      "apnoe",
      "bradipnoe",
    ],
    answer: "taxipnoye"
  },
  {
    question: "Yurak-qon tomirlari patologiyasini tekshirishning asosiy usuli qaysi",
    options: [
      "gastroskopiya",
      "elektrokardiografiya",
      "bronxografiya",
      "flyurografiya",
    ],
    answer: "elektrokardiografiya"
  },
  {
    question: "Hamshira tashxisi qaysi bosqichda qo’yiladi",
    options: [
      "3 bosqichda",
      "4 bosqichda",
      "2 bosqichda",
      "5 bosqichda",
    ],
    answer: "2 bosqichda"
  },
  {
    question: "Hamshiralik parvarish rejasi qaysi bosqichda tuziladi",
    options: [
      "3 bosqichda",
      "5 bosqichda",
      "4 bosqichda",
      "2 bosqichda",
    ],
    answer: "3 bosqichda"
  },
  {
    question: "Insonning 14 ta extiyojlari muallifi kim",
    options: [
      "Maslou",
      "Rauper, Logan",
      "Orem, Djonson",
      "V.Xenderson",
    ],
    answer: "V.Xenderson"
  },
  {
    question: "Arterial qon bosimini oshishi qanday ataladi",
    options: [
      "gipotenziya",
      "gipertoniya",
      "giperesteziya",
      "gipertermiya",
    ],
    answer: "gipertoniya"
  },
  {
    question: "O’pka auskultatsiyasida normada qanday nafas eshitilmaydi",
    options: [
      "bronxial nafas",
      "xirillash, krepitatsiya",
      "vezikulyar nafas",
      "bronxo-vezikulyar nafas",
    ],
    answer: "xirillash, krepitatsiya"
  },
  {
    question: "Qorin soxasini tekshirishda birinchi bo’lib qaysi usul qo’llanadi",
    options: [
      "topografik perkussiya",
      "chuqur perkussiya",
      "yuzaki palpatsiya",
      "auskultatsiya, palpatsiya, chuqur perkussiya",
    ],
    answer: "auskultatsiya, palpatsiya, chuqur perkussiya"
  },
  {
    question: "Qusish necha turga bo’linadi",
    options: [
      "ixtiyoriy va doimiy",
      "aktiv va passiv",
      "markaziy, periferik",
      "majburiy, periferik",
    ],
    answer: "markaziy, periferik"
  },
  {
    question: "Steril qo’lqop kiyish shart bo’lgan vaziyatni toping",
    options: [
      "bemor ostini yuvishda",
      "bemorga ho’qna qilishda",
      "umumiy siydik tahlilini yig’ishda",
      "qovuqni katetrlashda",
    ],
    answer: "qovuqni katetrlashda"
  },
  {
    question: "Qandli diabetda qaysi parhez stoli buyuriladi",
    options: [
      "10 - parhez stoli",
      "9 - parhez stoli",
      "5 - parhez stoli",
      "8- parhez stoli",
    ],
    answer: "9 - parhez stoli"
  },
  {
    question: "Anoreksiya nima",
    options: [
      "ishtaxaning oshishi va bemorning sababsiz semirib ketishi",
      "ishtaxaning pasayishi natijasida o’ta ozib ketish",
      "jig’ildon qaynashi va epigastral soxada og’riqlarning paydo bo’lishi",
      "doimiy ravishda ko’ngil aynishi, ovqatni hazm qilolmaslik",
    ],
    answer: "ishtaxaning pasayishi natijasida o’ta ozib ketish"
  },
  {
    question: "Hamshiralik jarayonini amalga oshirishda parvarish rejasini tuzish nimaga asoslanadi",
    options: [
      "Shifokor tashxisiga",
      "Hamshira tashxisiga",
      "Bemor xohishiga",
      "Tekshiruv natijasiga",
    ],
    answer: "Hamshira tashxisiga"
  },
  {
    question: "Yangi chaqaloqlik davri necha hafta davom etadi",
    options: [
      "Tug’ilgandan boshlab, 5 hafta",
      "Tug’ilgandan boshlab, 4 hafta",
      "Tug’ilgandan boshlab, 6 hafta",
      "Tug’ilgandan boshlab, 7 hafta",
    ],
    answer: "Tug’ilgandan boshlab, 6 hafta"
  },
  {
    question: "“Melena” so’zining ma’nosini aniqlang",
    options: [
      "defekatsiya aktining buzilishi",
      "tez-tez ich ketishi",
      "najasni oqarib ketishi",
      "najasni “qoramoy”ga o’xshashi",
    ],
    answer: "najasni “qoramoy”ga o’xshashi"
  },
  {
    question: "Siydik miqdorining kamayishi nima deyiladi",
    options: [
      "anuriya",
      "ishuriya",
      "oligоuriya",
      "gemoturiya",
    ],
    answer: "oligоuriya"
  },
  {
    question: "Isitgichni qo’llashga ko’rsatmalar berilgan to’g’ri javobni toping",
    options: [
      "o’smalarda, qorindagi og’riqlarda",
      "isitmaning 1 - davri, me’da va ichakda spastik og’riq bo’lganda",
      "o’pka tuberkulyozida, teri kasalliklarida",
      "me’da-ichak va bachadondan qon ketganda",
    ],
    answer: "isitmaning 1 - davri, me’da va ichakda spastik og’riq bo’lganda"
  },
  {
    question: "Zuluklarni qo’llashga mon’elik qiluvchi holatlarga qaysi javoblar kiradi",
    options: [
      "hazm a’zolari tizimining surunkali kasalliklari",
      "gemofiliya, anemiya",
      "tromboflebit, gipertoniyada",
      "insult, miokard infarkti",
    ],
    answer: "gemofiliya, anemiya"
  },
  {
    question: "Kislorod nima maqsadda namlab beriladi",
    options: [
      "miya shishini oldini olish va o’tkir yurak yetishmovchiligini oldini olish maqsadida",
      "o’pka va bronxlarga kislorodning toksik ta’sirini oldini olish maqsadida",
      "o’tkir tomir yetishmovchiligini oldini olish maqsadida",
      "shilliq qavatlarning qurishi va kuyishni oldini olish maqsadida",
    ],
    answer: "shilliq qavatlarning qurishi va kuyishni oldini olish maqsadida"
  },
  {
    question: "Zuluklar bilan davolash nima deb ataladi",
    options: [
      "oksigenoterapiya",
      "gidroterapiya",
      "diyetoterapiya",
      "girudoterapiya",
    ],
    answer: "girudoterapiya"
  },
  {
    question: "Najasni gijja tuxumlariga qanday yig’iladi",
    options: [
      "tozalovchi huqna o’tkazilgandan so’ng",
      "bo’shashtiruvchi vositalarni qabul qilgandan so’ng",
      "yangi ajratilgan najasning 3 shubhali joyidan",
      "gel’mentlarga qarshi dori vositalar qabul qilgandan so’ng",
    ],
    answer: "yangi ajratilgan najasning 3 shubhali joyidan"
  },
  {
    question: "Nechiporenko sinamasiga siydik qanday yig’iladi",
    options: [
      "ertalab och qoringa 150-200 ml",
      "10 soatlik tungi siydik",
      "ertalabki siydikning o’rta qismi",
      "kun davomida 8 marta",
    ],
    answer: "ertalabki siydikning o’rta qismi"
  },
  {
    question: "Balg’amni atipik hujayralarga qanday yig’iladi",
    options: [
      "har 3 soatda",
      "ertalab och qoringa",
      "3 kun mobaynida og’zi keng idishga",
      "bir sutkalik",
    ],
    answer: "3 kun mobaynida og’zi keng idishga"
  },
  {
    question: "Najasni yashirin qon tahliliga tekshirish uchun ovqat ratsionidan nimalar olib tashlanadi",
    options: [
      "sut, tvorog",
      "go’sht, baliq mahsulotlari",
      "guruch va manniy yormasi",
      "makaron mahsuloti",
    ],
    answer: "go’sht, baliq mahsulotlari"
  },
  {
    question: "Suv balansi nima",
    options: [
      "sutka davomida qabul qilingan suyuqlik miqdori",
      "sutka davomida tekshrilgan suyuqlik miqdori",
      "organizmdan suyuqlikning ko’p ajralishi",
      "ichilgan va ajratilgan suyuqlik nisbati",
    ],
    answer: "ichilgan va ajratilgan suyuqlik nisbati"
  },
  {
    question: "Patronaj hamshirasi o’z e’tiborini ko’proq aholini qaysi qatlamiga qaratishi kerak",
    options: [
      "Homilador ayollarga",
      "Kam ta’minlangan va nogironligi bo’lgan shaxlarga",
      "Sog’lom aholi qatlamiga",
      "Uyushmagan aholi qatlamiga",
    ],
    answer: "Kam ta’minlangan va nogironligi bo’lgan shaxlarga"
  },
  {
    question: "Xantal qo’yishga ko’rsatmalar berilgan to’g’ri javobni toping",
    options: [
      "ko’krak qafasi va qorin bo’shlig’i og’riqlarida, ichki qon ketishlarida",
      "gipertonik kriz, nafas a’zolari tizimining o’tkir yallig’lanishi",
      "ichki qon ketish, hushdan ketish, kollaps",
      "teri kasalliklari, o’smalar, allergiya",
    ],
    answer: "gipertonik kriz, nafas a’zolari tizimining o’tkir yallig’lanishi"
  },
  {
    question: "Muzli xalatachani qo’yishga ko’rsatmalar berilgan to’g’ri javobni tanlang",
    options: [
      "teri kasalliklari, o’tkir bronxit, o’tkir traxeitda",
      "gipertonik kriz, insult, miokard infarktda, pnevmoniyada",
      "o’pkadan, me’dadan va bachadondan qon ketganda",
      "o’smalar, buyrak sanchig’ida",
    ],
    answer: "o’pkadan, me’dadan va bachadondan qon ketganda"
  },
  {
    question: "Kislorodni namlashda qaysi apparatdan foydalaniladi",
    options: [
      "“Poten”",
      "“Bobrov”",
      "“Spirometr”",
      "“Dinamometr”",
    ],
    answer: "“Bobrov”"
  },
  {
    question: "Sovuq kompress qancha vaqtga qo’yiladi",
    options: [
      "2-3 soat",
      "5-10 soniya",
      "10-20 daqiqa",
      "2-3 daqiqa",
    ],
    answer: "10-20 daqiqa"
  },
  {
    question: "Yurak auskultatsiyasida nima aniqlanadi",
    options: [
      "yurak joylashuvi, chegarasi",
      "yurak shovqinlari va tonlari aniqlanadi",
      "yurak qorinchalari eshitiladi",
      "puls ajratiladi",
    ],
    answer: "yurak shovqinlari va tonlari aniqlanadi"
  },
  {
    question: "Isituvchi kompressni qo’yishda ketma-ketlik to’g’ri berilgan javobni toping",
    options: [
      "steril bint, kleyonka, paxta sharchalar, turunda, xantal",
      "mum qog’oz, qalin paxta bo’lagi, 6-8 qavat doka salfetka",
      "furatsillin eritmasi, dokali turunda, bint, isitgich",
      "6-8 qavat doka salfetka, mum qog’oz, qalin paxta bo’lagi, bint",
    ],
    answer: "6-8 qavat doka salfetka, mum qog’oz, qalin paxta bo’lagi, bint"
  },
  {
    question: "Muz xaltacha va isitgichni qanday dezinfektsiya qilinadi",
    options: [
      "10% li natriy xlor bilan 2 marotaba artiladi",
      "0,5% li dez. eritma bilan 2 marotaba 10 daqiqa oralatib artiladi",
      "oqar suv ostida yuviladi",
      "issiq suvda chayiladi",
    ],
    answer: "0,5% li dez. eritma bilan 2 marotaba 10 daqiqa oralatib artiladi"
  },
  {
    question: "Najasni yashirin qonga qachon yig’iladi",
    options: [
      "ertalab nonushtadan keyin sifonli ho’qnadan so’ng",
      "3 kun maxsus tayyorgarlikdan so’ng",
      "tozalovchi huqna o’tkazilgandan so’ng",
      "kontrast modda yuborilgandan so’ng",
    ],
    answer: "3 kun maxsus tayyorgarlikdan so’ng"
  },
  {
    question: "Umumiy tahlil uchun najas qanday idishga yig’iladi",
    options: [
      "karton qutiga",
      "toza, quruq bankaga",
      "toza, quruq, probirka",
      "konservantli idishga",
    ],
    answer: "toza, quruq bankaga"
  },
  {
    question: "Xantalga qarshi ko’rsatmalarga qaysilar kiradi",
    options: [
      "miozit, mialgiya",
      "ichki qon ketish, o’pka sili",
      "o’tkir bronxit, o’tkir pnevmoniya",
      "gipertonik kriz, stenokardiya huruji",
    ],
    answer: "ichki qon ketish, o’pka sili"
  },
  {
    question: "Buyrak xastaligida qaysi parxez stoli buyuriladi",
    options: [
      "10 - parxez stoli",
      "5 - parxez stoli",
      "15 - parxez stoli",
      "7 - parxez stoli",
    ],
    answer: "7 - parxez stoli"
  },
  {
    question: "Isituvchi kompress qancha vaqtga qo’yiladi",
    options: [
      "10-20 daqiqa",
      "1-2 soatga",
      "6-8 soatga",
      "24 soatga",
    ],
    answer: "10-20 daqiqa"
  },
  {
    question: "Kislorod bilan davolash nima deb ataladi",
    options: [
      "gidroterapiya",
      "girudoterapiya",
      "diyetoterapiya",
      "oksigenoterapiya",
    ],
    answer: "oksigenoterapiya"
  },
  {
    question: "Limfa tugunlarini palpatsiya qilganda nima baholanadi",
    options: [
      "limfa faoliyati va funktsiyasi",
      "harakatchanligi, og’riq bor-yo’qligi, yumshoq- qattiqligi, holati",
      "limfa suyuqligining aylanishi",
      "limfa tomirlarini joylashuvi",
    ],
    answer: "harakatchanligi, og’riq bor-yo’qligi, yumshoq- qattiqligi, holati"
  },
  {
    question: "Nafas olish a’zolarini baholash uchun qanday usuldan foydalaniladi",
    options: [
      "kardiogramma",
      "zondlash",
      "biopsiya",
      "auskultatsiya, perkussiya",
    ],
    answer: "auskultatsiya, perkussiya"
  },
  {
    question: "Ayol umri ruhiy va jismoniy o’zgarishlarga qarab to’g’ri ko’rsatilgan qatorni ko’rsating",
    options: [
      "Yangi chaqaloqlik davri, jinsiy yetuklik davri, klimakterik davr va menopauza",
      "Ona qornidagi davr, yangi chaqaloqlik davri, bolalik davri, jinsiy yetilish davri,  jinsiy yetuklik davri, klimakterik davr va menopauza",
      "Bolalik davri, jinsiy yetilish davri va menopauza",
      "Ona qornidagi davr, jinsiy yetuklik davri, klimakterik davr va menopauza",
    ],
    answer: "Ona qornidagi davr, yangi chaqaloqlik davri, bolalik davri, jinsiy yetilish davri,  jinsiy yetuklik davri, klimakterik davr va menopauza"
  },
  {
    question: "Universal-progressiv modelning asosiy maqsadini aniqlang",
    options: [
      "ota-onalarning oilaviy farovonligini himoya qilish hamda rijojlantirish",
      "ota-onalar va ularning yaqinlari farovonligi bilan bog’liq ravishda bollarning  salomatligi va farovonligini himoya qilish hamda rijojlantirishdir",
      "mahalladagi har bir oilaning aqliy salohiyatini oshrish va rivojlantirish",
      "mahalla aholisining jismoniy salomatligi va farovonligini himoya qilish hamda rijojlantirishdir",
    ],
    answer: "ota-onalar va ularning yaqinlari farovonligi bilan bog’liq ravishda bollarning  salomatligi va farovonligini himoya qilish hamda rijojlantirishdir"
  },
  {
    question: "Patronaj hamshirasining tashxisi nimaga asoslangan bo’ladi",
    options: [
      "Bemor ko’rinishiga",
      "Bemor shikoyatlariga",
      "Shifokor ko’rsatmasiga",
      "Funksional holatiga",
    ],
    answer: "Bemor shikoyatlariga"
  },
  {
    question: "Oila, onalik va bolalikni ijtimoiy muhofaza qilish, nogironlikni oldini olish, sog’lom va barkamol avlod yetishtirish maqsadlari doirasida yo’lga qo’yilgan ishlar",
    options: [
      "Gerontologiya faniga asos solindi",
      "“Sog’lom avlod uchun” xalqaro xayriya jamg’armasi tuzildi",
      "Pediatriya institutiga asos solindi",
      "“Abu Ali ibn Sino” hayriya jamg’armasi",
    ],
    answer: "“Sog’lom avlod uchun” xalqaro xayriya jamg’armasi tuzildi"
  },
  {
    question: "OIVni kuzatuv tizimiga qabul qilingan bemorlarning dispanser nazorati qanday amalga oshiriladi",
    options: [
      "vaqtinchalik nazorat",
      "doimiy dispanserizatsiya",
      "birlamchi va joriy dispanserizatsiya",
      "yakuniy dispanserizatsiya",
    ],
    answer: "doimiy dispanserizatsiya"
  },
  {
    question: "Muloqot jarayoniga ta’sir etuvchi omillarni belgilang",
    options: [
      "moddiy omillar",
      "ruhiy omillar",
      "iqtisodiy omillar",
      "ma’naviy omillar",
    ],
    answer: "ruhiy omillar"
  },
  {
    question: "Patologik nafas shovqinlariga qaysilar kiradi",
    options: [
      "bronxial nafas",
      "bronxo – vezikulyar nafas",
      "vezikulyar nafas",
      "xirillashlar, krepitatsiya",
    ],
    answer: "xirillashlar, krepitatsiya"
  },
]