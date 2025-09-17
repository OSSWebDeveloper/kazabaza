const questions = [
  {
    question: "Prostatitda:",
    options: [
      "potentsiayaning keskin pasayishi",
      "o‘tkir infektsiya qorinning pastki o‘ng kvadrantida og‘riq bilan kechadi",
      "2 hafta davomida antibiotiklar buyurish yetarli",
      "qattiq og‘riqda - ibuprofen beriladi"
    ],
    answer: "o‘tkir infektsiya qorinning pastki o‘ng kvadrantida og‘riq bilan kechadi"
  },
  {
    question: "Ichakning irritabiy sindromining eng ko‘p uchraydigan belgilari:",
    options: [
      "asosan ich qotishi",
      "defekatsiya chastotasining o‘zgarishi",
      "defekatsiyadan oldin qorin og‘rig‘i",
      "sutli parhezni tayinlagandan keyin simptomlarning yaxshilanishi"
    ],
    answer: "asosan ich qotishi"
  },
  {
    question: "Ichakning irritabiy sindromi diagnostikasi mezonlari:",
    options: [
      "ertalab ko‘ngil aynishi",
      "belbog'dagi og'riq",
      "malinali jele najas",
      "to‘liq bo‘shatilish hissi"
    ],
    answer: "malinali jele najas"
  },
  {
    question: "Bolalarda qizilo‘ngach-oshqozon reflyuksi quyidagi belgilar bilan tavsiflanadi:",
    options: [
      "kam vazn ortishi bilan oziq-ovqat regürjitatsiyasi",
      "stridorli nafas olish",
      "pnevmoniyaning rivojlanish xavfi",
      "oziq-ovqat regürjitatsiyasi va normal jismoniy rivojlanish"
    ],
    answer: "pnevmoniyaning rivojlanish xavfi"
  },
  {
    question: "Gastrofibroduodenoskopiyaning afzalliklari nimada?",
    options: [
      "oshqozon-ichak trakti patologiyasini tasdiqlash yoki istisno qilish imkonini beradi",
      "GU va 12-o‘n ikki barmoqli ichak yarasi uchun skrining uchun foydalanish mumkin",
      "asemptomatik bosqichda saraton skriningi uchun foydalanish mumkin",
      "qurilmaga ehtiyotkorlik bilan ishlov berishni talab qilmaydi"
    ],
    answer: "oshqozon-ichak trakti patologiyasini tasdiqlash yoki istisno qilish imkonini beradi"
  },
  {
    question: "Vismut sulfatning yon ta'siri",
    options: [
      "me'da shirasining ikkilamchi gipersekresiyasi",
      "nefrokalsinoz",
      "ich qotishi",
      "najasning quyuq rangi"
    ],
    answer: "me'da shirasining ikkilamchi gipersekresiyasi"
  },
  {
    question: "Quyidagilardan qaysi biri astsit haqida to‘g‘ri emas?",
    options: [
      "jigar sirrozining kam uchraydigan asoratlaridan biri",
      "astsit sariqlik bilan kechadi",
      "o‘ng qorincha etishmovchiligi belgisi bo‘lishi mumkin",
      "SLEda kuzatilishi mumkin"
    ],
    answer: "jigar sirrozining kam uchraydigan asoratlaridan biri"
  },
  {
    question: "O‘ng gipoxondriyadagi og‘riq quyidagilarga xos emas:",
    options: [
      "xolelitiyoz",
      "pankreatit",
      "xoletsistit",
      "o‘n ikki barmoqli ichak yarasi"
    ],
    answer: "o‘n ikki barmoqli ichak yarasi"
  },
  {
    question: "Sariqlik teri qichishi bilan kechadi:",
    options: [
      "Propranalolo bilan zaharlanish",
      "xoletsistit bilan",
      "virusli gepatit bilan",
      "jigarning alkogolli sirrozi bilan"
    ],
    answer: "xoletsistit bilan"
  },
  {
    question: "Pankreatitning klinik ko‘rinishiga quyidagilar kiradi:",
    options: [
      "astsitlar",
      "sariqlik",
      "isitma",
      "qorin bo‘shlig‘idagi kuchli belbog‘ og‘riq xurujlari"
    ],
    answer: "qorin bo‘shlig‘idagi kuchli belbog‘ og‘riq xurujlari"
  },
  {
    question: "Bolaning ovqatlanishiga nisbatan(noto‘g‘ri javobni tanlang):",
    options: [
      "emizish tavsiya etiladi",
      "emizikli bolaga 6 oylikdan boshlab sigir suti buyuriladi",
      "birinchi qo‘shimcha ovqat sifatida temir bilan boyitilgan bo‘tqalartavsiyaetiladi",
      "mumkin bo‘lgan allergik reaktsiyalarni aniqlash uchun 2-4 kun oralig‘ida yangi mahsulotlar beriladi"
    ],
    answer: "emizikli bolaga 6 oylikdan boshlab sigir suti buyuriladi"
  },
  {
    question: "Javoblar orasida qaysi biri noto'g'ri:",
    options: [
      "3 haftadan 2 oygacha bo‘lgan bolalarda ichak sanchig‘i kuzatiladi",
      "ichak sanchig‘ida xolinoblakatarni berish kerak",
      "pastki markaziy tishlar birinchi bo‘lib chiqadi",
      "tish chiqishi paytida bolaning qattiq bezovtalik va yig‘lashida siz paratsetamolni berishingiz mumkin"
    ],
    answer: "ichak sanchig‘ida xolinoblakatarni berish kerak"
  },
  {
    question: "Bolalardagi ich qotishi (noto‘g‘ri javobni tanlang):",
    options: [
      "umumiy sabab - to‘yib ovqatlanmaslik",
      "kattalarga xos bo‘lgan najasning chastotasi bolada 7 yoshgacha shakllanadi",
      "1,5 yoshdan katta bola, qabziyatning oldini olish uchun, sharbatlar, sabzavot, guruch iste'mol qilishi, yurishi kerak",
      "chaqaloqlarda uzoq davom etgan ich qotishida biz Girshsprung kasalligidan shubhalanamiz"
    ],
    answer: "kattalarga xos bo‘lgan najasning chastotasi bolada 7 yoshgacha shakllanadi"
  },
  {
    question: "Javoblar orasida qaysi biri noto'g'ri:",
    options: [
      "o‘tkir epiglottit isitma, holsizlik, so‘lak oqishi bilan kechadi, 6 oydan 6 yoshgacha bo‘ladi",
      "o‘tkir epiglottitni parainfluenza viruslari qo‘zg‘atadi",
      "krup bilan kuchli, qo‘ng‘iroqli yo‘tal va nafas olishda shovqin bor",
      "epiglottitda sefalosporinlar samarali"
    ],
    answer: "o‘tkir epiglottitni parainfluenza viruslari qo‘zg‘atadi"
  },
  {
    question: "Ko‘ngil aynishi va qayt qilishning metabolik sabablari:",
    options: [
      "migren",
      "dori vositalari bilan zaharlanish",
      "Menyer kasalligi",
      "uremiya"
    ],
    answer: "uremiya"
  },
  {
    question: "Yarani jarrohlik yo‘li bilan davolashga ko‘rsatmalar:",
    options: [
      "yomon xulqlilik",
      "anemiya",
      "BMIning 27 dan past bo‘lishi",
      "tez-tez yurak urishi"
    ],
    answer: "yomon xulqlilik"
  },
  {
    question: "B12 tanqisligi sabablari:",
    options: [
      "Qattiq vegetarian dietasi.",
      "P malabsorbtsiya",
      "Kronkasalligi",
      "Barcha javoblar to‘g‘ri"
    ],
    answer: "Barcha javoblar to‘g‘ri"
  },
  {
    question: "Quyidagilar to'g'rimi?:",
    options: [
      "Agepatitida--inkubatsion davr 30-50kun, sariqlik bilan kechadi, virus tashuvchilik bor, passiv immunizatsiya o'tkazilmaydi",
      "Bgepatitida --inkubatsion davr 40-180 kun, sariqlik, artalgiya, toshma bilan kechadi, virus tashuvchilik bor, passiv immunizatsiya o'tkaziladi",
      "C gepatitida -inkubatsion davr 15-45 kun, sariqlik kuzatilmasligi mumkin, virus tashuvchilik yo'q, passiv immunizatsiya o'tkazilmaydi",
      "D gepatitida--inkubatsion davr 15-45 kun, sariqlik kuzatilmasligi mumkin, virus tashuvchilik yo'q, passiv immunizatsiya o'tkaziladi"
    ],
    answer: "Bgepatitida --inkubatsion davr 40-180 kun, sariqlik, artalgiya, toshma bilan kechadi, virus tashuvchilik bor, passiv immunizatsiya o'tkaziladi"
  },
  {
    question: "Revmatoid artritga xos:",
    options: [
      "asosan erkaklar kasallanadi",
      "kasallik asosini autoimmun jarayon tashkil etadi",
      "davolovchi jismoniy tarbiya mumkin emas",
      "bo'g'inlardagi og'riq mexanik xarakterga ega"
    ],
    answer: "kasallik asosini autoimmun jarayon tashkil etadi"
  },
  {
    question: "Otoskleroz",
    options: [
      "irsiy kasallik",
      "xarakterli - erkaklarda keksalikda",
      "kapsulaning muhrlanishi va uzengi mahkamlanishi bilan tavsiflanadi",
      "quloq pardasining qalinlashishi bilan xarakterlanadi"
    ],
    answer: "kapsulaning muhrlanishi va uzengi mahkamlanishi bilan tavsiflanadi"
  },
  {
    question: "Yangi tug‘ilgan chaqaloqlarning reflekslariga nisbatan, bu noto‘g‘ri:",
    options: [
      "Odatda og‘iz avtomatizmining reflekslari 6 oyga kamayadi",
      "himoya refleksi bolaning oyoq-qo‘llarining kengayishidan kelib chiqadi va yangi Tug‘ilgan chaqaloqning qo‘llarini yon tomonga olib borishi bilan namoyon bo‘ladi",
      "Babkin refleksi kaft sohasiga bosim natijasida yuzaga keladi va bola og‘zini ochadi va boshini egadi",
      "Moro refleksi umurtqa pog‘onasi bo‘ylab orqa terisining tirnash xususiyati tufayli yuzaga keladi"
    ],
    answer: "Moro refleksi umurtqa pog‘onasi bo‘ylab orqa terisining tirnash xususiyati tufayli yuzaga keladi"
  },
  {
    question: "Yuqumli bo‘lmagan kelib chiqishi oshqozon-ichak patologiyasi tufayli ko‘ngil aynishi va qayt qilish sabablari:",
    options: [
      "ovqatdan zaharlanish",
      "o‘tkir qorin",
      "homilador ayollarning toksikozi",
      "enterobioz"
    ],
    answer: "o‘tkir qorin"
  },
  {
    question: "Bemorda ochlik, yurak urishi, ich qotishi, epigastriumda og‘riqlar. Avval qanday tekshiruvdan o‘tish kerak?",
    options: [
      "me'da shirasining tahlili",
      "oshqozon-ichak traktining rentgenogrammasi",
      "EGDFS",
      "kolonoskopiya"
    ],
    answer: "oshqozon-ichak traktining rentgenogrammasi"
  },
  {
    question: "Jigar sirrozining klinik belgilari:",
    options: [
      "ishtahaning yo‘qolishi, ko‘ngil aynishi, qusish",
      "qorinning ko‘payishi, astsit",
      "jigar kattalashishi, palpatsiyada og‘riq",
      "o‘rgimchak tomirlari, kaftlarning qizarishi"
    ],
    answer: "ishtahaning yo‘qolishi, ko‘ngil aynishi, qusish"
  },
  {
    question: "Jigar sirozining asoratlariga muhim emas:",
    options: [
      "portal gipertenziya",
      "ensefalopatiya",
      "jigar etishmovchiligi",
      "uremiya"
    ],
    answer: "uremiya"
  },
  {
    question: "Xolelitiyozga xosdir:",
    options: [
      "sariqlik, jigar kattalashishi, palpatsiyada og‘riq palmalarning qizarishi, astsit",
      "obstruktiv sariqlik, epigastral va bel og‘rig‘i, o‘t pufagining kattalashishi, vazn yo‘qotish, holsizlik, charchoq, diareya",
      "titroq bilan birga isitma, o‘ng gipoxondrida og‘riq, sariqlik",
      "o‘ng gipoxondriyadagi kuchli og‘riq, sariqlik, isitma, jigarning kattalashishi, ko‘ngil aynishi va qusish, SARS belgilari"
    ],
    answer: "titroq bilan birga isitma, o‘ng gipoxondrida og‘riq, sariqlik"
  },
  {
    question: "O‘tkir xoletsistit uchun quyidagi belgilar xos emas:",
    options: [
      "o‘ng gipoxondriyadagi og‘riq",
      "o‘tning ko‘ngil aynishi va qayt qilish",
      "qattiq sariqlik",
      "og‘riq xurujlari 20 minutgacha"
    ],
    answer: "og‘riq xurujlari 20 minutgacha"
  },
  {
    question: "Asoratsiz o‘n ikki barmoqli ichak yarasi bo‘lgan bemorlarda:",
    options: [
      "qonli axlat",
      "gemoptiz",
      "epigastriumda mahalliy og‘riq",
      "isitma"
    ],
    answer: "gemoptiz"
  },
  {
    question: "Quyidagi belgilar jigar sirroziga mos keladimi?",
    options: [
      "gemorragik sindrom",
      "ich qotishi",
      "arterial gipotenziya",
      "asab tizimining astenizatsiyasi"
    ],
    answer: "arterial gipotenziya"
  },
  {
    question: "Sariqlik haqida nimasi to‘g‘ri emas:",
    options: [
      "obstruktiv sariqlik engil najas bilan ifodalanadi",
      "jigar suprasimon sariqlik, to‘g‘ridan-to‘g‘ri bilirubin tufayli giperbilirubinemiya",
      "gemolitik sariqlik bilan siydikda bilirubinuriya qayd etiladi",
      "jigar sariqligi bilan bilvosita bilirubinning konjugatsiya jarayoni buziladi"
    ],
    answer: "obstruktiv sariqlik engil najas bilan ifodalanadi"
  },
  {
    question: "Disfagiya yuzaga keladigan kasalliklarni belgilang:",
    options: [
      "oshqozon yarasi",
      "ichak tutilishi",
      "skleroderma",
      "appenditsit"
    ],
    answer: "skleroderma"
  },
  {
    question: "Oshqozon yarasi bilan og‘rigan bemorlarni o‘rgatishda to‘g‘ri gaplarni tanlang",
    options: [
      "aspirin mutlaqo kontrendikedir",
      "kechki 6 dan keyin ovqatlanmang",
      "Ovqatdan keyin 2 soatdan keyin antasidlarni qabul qiling",
      "qora najas bo‘lsa - darhol shifokor bilan maslahatlashing"
    ],
    answer: "qora najas bo‘lsa - darhol shifokor bilan maslahatlashing"
  },
  {
    question: "Ich ketishini keltirib chiqaruvchi vositalarni belgilang:",
    options: [
      "antidepressantlar",
      "adrenomimetika",
      "kortikosteroidlar",
      "antasidlar"
    ],
    answer: "antidepressantlar"
  },
  {
    question: "O‘n ikki barmoqli ichak yarasiga qanday belgilar xos EMAS?",
    options: [
      "yurak urishi",
      "epigastral sohada och og‘riqlar",
      "ich qotishi",
      "vazn yo‘qotish"
    ],
    answer: "ich qotishi"
  },
  {
    question: "Gepatit B to‘g‘rimi?",
    options: [
      "doim sariqlik bilan kechadi",
      "bitta bemorda ikki marta paydo bo‘lishi mumkin",
      "artropatiya bilan kechishi mumkin",
      "yuqori isitma, titroq, ko‘ngil aynishi, qusish bilan boshlanadi"
    ],
    answer: "artropatiya bilan kechishi mumkin"
  },
  {
    question: "Xoletsistit to‘g‘rimi?",
    options: [
      "o‘tkir sifatsiz ovqat bilan zaharlangandan keyin qayd etiladi",
      "orqa tarafga tarqaladigan epigastral og‘riqlar bilan kechadi",
      "75% hollarda koʻngil aynishi va oʻt qusishi bilan kechadi",
      "o‘tkir xoletsistitni ochlik dietasi bilan davolash samarasiz va xavfli"
    ],
    answer: "o‘tkir xoletsistitni ochlik dietasi bilan davolash samarasiz va xavfli"
  },
  {
    question: "Yuqori o‘ng kvadrantda lokalizatsiya qilingan qorindagi og‘riqlar sabablari:",
    options: [
      "nospesifik yarali kolit",
      "churra",
      "o‘tkir miokard infarkti",
      "o‘ng tomonlama pnevmoniya"
    ],
    answer: "o‘ng tomonlama pnevmoniya"
  },
  {
    question: "Pastki chap kvadrantda lokalizatsiya qilingan qorinda og‘riq sabablari:",
    options: [
      "o‘tkir miokard infarkti",
      "konjestiv gepatomegaliya",
      "divertikulit",
      "ektopik homiladorlik"
    ],
    answer: "ektopik homiladorlik"
  },
  {
    question: "20 yoshli qiz o‘ng yonbosh sohasiga o‘tgan kindik mintaqasidagi sanchiq og‘rig‘iga shikoyat qiladi, shuningdek, isitmasi ko‘tariladi, anoreksiya bor. Eng to‘g‘ri tashxis nima?",
    options: [
      "o'tkir appenditsit",
      "Kron kasalligi",
      "o‘tkir xoletsistit",
      "nonspesifik yarali kolit"
    ],
    answer: "o'tkir appenditsit"
  },
  {
    question: "18 yoshli qizda to‘satdan kuchli epigastral og‘riqlar orqa tarafga tarqaladi. Oqargan.Ko‘ngil aynishi, qusish, isitma qayd etiladi.Palpatsiyada epigastriumda og‘riq.Ichak tovushlari zaiflashadi. Eng to‘g‘ri tashxis nima?",
    options: [
      "o‘tkir xoletsistit",
      "o‘tkir pankreatit",
      "o‘tkir virusli gepatit",
      "o‘tkir appenditsit"
    ],
    answer: "o‘tkir pankreatit"
  },
  {
    question: "16 yoshli bola qon va shilimshiq aralash ich ketishiga shikoyat qiladi. Anamnezdan - ratsiondagi kam tolali.O‘rtacha qorin og‘rig‘i, isitma, zaiflik, vazn yo‘qotish.",
    options: [
      "o‘tkir divertikulit",
      "Kron kasalligi",
      "nonspesifik yarali kolit",
      "irritabiy ichak sindromi"
    ],
    answer: "Kron kasalligi"
  },
  {
    question: "GUda qon ketish asoratining to'g'ri belgisini ko'rsating:",
    options: [
      "diffuz xarakterdagi kuchli og‘riq",
      "oshqozonda to‘yish hissi va yaqinda iste'mol qilingan ovqatni qusish",
      "\"kofe qoldiqlari\" va melena qusish",
      "dispepsiya, vazn yo‘qotish"
    ],
    answer: "\"kofe qoldiqlari\" va melena qusish"
  },
  {
    question: "GU malign degeneratsiyasining to'g'ri belgisini ko'rsating:",
    options: [
      "40 yoshdan oshgan, dispepsiya, vazn yo'qotish",
      "orqa tarafga tarqaladigan doimiy og‘riq",
      "oshqozonda to‘yish hissi va yaqinda iste'mol qilingan ovqatni qusish",
      "«quyuq kofe» va melena qusish"
    ],
    answer: "40 yoshdan oshgan, dispepsiya, vazn yo'qotish"
  },
  {
    question: "Ochlik og'rig'i, yurak urishi, ich qotishi bilan og'rigan bemorda epigastriumda og'riq bor. Avval qanday tekshiruvdan o'tish kerak?",
    options: [
      "me'da shirasining tahlili",
      "oshqozon-ichak traktining rentgenogrammasi",
      "EFGDS",
      "irrigoskopiya"
    ],
    answer: "EFGDS"
  },
  {
    question: "Ichak tutilishining sabablari:",
    options: [
      "irritabiy ichak sindromi",
      "gelmintlarning invaziyasi",
      "mashq qilish",
      "beta-blokerlarning haddan tashqari dozasi"
    ],
    answer: "irritabiy ichak sindromi"
  },
  {
    question: "O‘tkir pankreatitda qorinda og'riq kuchayadi:",
    options: [
      "chuqur nafas olish",
      "harakatlanayotganda yoki yo'talayotganda",
      "yotgan holatda",
      "spirtli ichimliklar va / yoki ko‘p yog‘li ovqatlar ichish"
    ],
    answer: "yotgan holatda"
  },
  {
    question: "O‘tkir appenditsitda qorin og'rig'i kuchayadi:",
    options: [
      "chuqur nafas olish",
      "ovqatlanayotganda",
      "harakatlanayotganda yoki yo'talayotganda",
      "spirtli ichimliklar va / yoki ko‘p yog‘li ovqatlar ichish"
    ],
    answer: "chuqur nafas olish"
  },
  {
    question: "Chaqaloqlarda ichak sanchig'iga nisbatan to'g'ri deb hisoblanadi:",
    options: [
      "neonatal davrda paydo bo'ladi",
      "1 haftagacha davom etishi",
      "hujumlar tushdan keyin sodir bo'ladi",
      "ko'pincha sezaryen bilan tug'ilgan bolalarda"
    ],
    answer: "hujumlar tushdan keyin sodir bo'ladi"
  },
  {
    question: "Yo‘g‘on ichak poliplari bo‘yicha operatsiya qilingan 45 yoshli erkak qorin og'rig'i, takroriy qusish, axlatni ushlab turishdan shikoyat qiladi. Ob‘ektiv: bemor qo‘zg‘aluvchan, qorin simmetrik shishgan, ichak peristaltikasi ko‘rinadi. Qorin auskultatsiyasida tushgan tomchi tovushi eshitiladi. Eng ehtimoliy tashxisni ayting:",
    options: [
      "ichak tutilishi",
      "tutqich tomirlarining trombozi",
      "yo‘g‘on ichak saratoni",
      "divertikulit"
    ],
    answer: "ichak tutilishi"
  },
  {
    question: "Bolalarda ich qotishining predispozitsiya qiluvchi omillari:",
    options: [
      "sutli parhezning ustunligi",
      "disaxaridaza etishmovchiligi",
      "hipotiroidizm",
      "Kushing kasalligi"
    ],
    answer: "sutli parhezning ustunligi"
  },
  {
    question: "Ko‘ngil aynishi va qusishni davolash quyidagilarni o‘z ichiga olmaydi:",
    options: [
      "anamnezni diqqat bilan olish",
      "najasni tahlil qilish",
      "yosh ayollar uchun homiladorlik testi",
      "qattiq yotoqda dam olish"
    ],
    answer: "qattiq yotoqda dam olish"
  },
  {
    question: "Oshqozon yarasini davolash quyidagilarni o‘z ichiga oladi:",
    options: [
      "yotoqda dam olish va maxsus ovqatlanish",
      "H. Piloriyani yo‘q qilish uchun uch karra terapiya",
      "aminoglikozidlar guruhidan antibiotiklar",
      "12-18 hafta davomida omeprazol"
    ],
    answer: "yotoqda dam olish va maxsus ovqatlanish"
  },
  {
    question: "Osteoporozning oldini olishda samarali:",
    options: [
      "har qanday yoshda",
      "35 yildan keyin",
      "45 yildan keyin, menopauza boshlanishidan 3-4 yil oldin",
      "menopauza boshlanganidan keyin"
    ],
    answer: "45 yildan keyin, menopauza boshlanishidan 3-4 yil oldin"
  },
  {
    question: "Sizga 54 yoshli erkak 3 oydan beri sternum orqasida yonish hissi va sternum orqasidagi og'riq, bo'yinga nurlanish shikoyati bilan keldi. Yonish hissi odatda antasidlarni qabul qilgandan keyin yo'qoladi. Ushbu alomatlar va jismoniy faoliyat o'rtasida hech qanday bog'liqlik yo'q. Tekshiruvda A\\D 140\\85 mm, puls 96, muntazam.Yurak tovushlari aniq.O'pka toza. Qorin yumshoq, paypaslanadigan massalar va tarangliksiz.Bu bemorga nima qilish kerak?",
    options: [
      "psixiatrga murojaat qiling va konsultatsiyani yakunlang",
      "EKG ni olish",
      "EKG qiling va normal bo'lsa, omeprazol bering",
      "ALT, CPK uchun EKG + tahlilini o'tkazing"
    ],
    answer: "ALT, CPK uchun EKG + tahlilini o'tkazing"
  },
  {
    question: "Dispepsiya bilan og'rigan bemorlarga quyidagi tavsiyalar to'g'ri:",
    options: [
      "kuniga 2 martadan ko'p bo'lmagan ovqatlanish",
      "ovqatdan 3 soat oldin suv ichmaslik",
      "karavotning bosh uchini ko'taring",
      "500 ml gacha gazlangan mineral suv olinadi"
    ],
    answer: "karavotning bosh uchini ko'taring"
  },
  {
    question: "2-12 oylik bolada yo'tal borligida, nafas olish tezlashishi haqida 1 daqiqada NSni ko'rsatadi:",
    options: [
      "1 daqiqada 50 danoshadi",
      "1 daqiqada 20-40",
      "1 daqiqada 40 danoshadi",
      "1 minutda 16-20"
    ],
    answer: "1 daqiqada 50 danoshadi"
  },
  {
    question: "Yo'talayotganda quyidagi ma'lumotlarni aniqlashning hojati yo'q:",
    options: [
      "yo'talning davomiyligi",
      "bola ichishi mumkin",
      "ishtahaning paydo bo'lishi",
      "nikturiya mavjudligi"
    ],
    answer: "nikturiya mavjudligi"
  },
  {
    question: "Bolada og'ir pnevmoniya mavjudligi simptomlar bilant asdiqlanadi, bundan mustasno:",
    options: [
      "pastki ko'krak devorining ichkariga kirishi",
      "burun qanotlarinin kuchlanishi yoki tebranishi",
      "nafas olishning kuchayishi",
      "isitma yo'q"
    ],
    answer: "isitma yo'q"
  },
  {
    question: "Agar bolada isitma bo'lsa, quyidagi ma'lumotlarni aniqlash kerak (bundan tashqari):",
    options: [
      "isitmaning davomiyligi",
      "allergik toshmalar mavjudligi",
      "bo'yinning qattiqligi",
      "bosh og'rig'ining mavjudligi"
    ],
    answer: "bosh og'rig'ining mavjudligi"
  },
  {
    question: "Bolaning hayoti uchun xavf belgilari quyidagilardan tashqari:",
    options: [
      "letargiya",
      "bo'yin mushaklari qattiqligi",
      "koma",
      "quloqlardan yiringli oqmalar"
    ],
    answer: "letargiya"
  },
  {
    question: "Javoblar orasida qaysi biri noto'g'ri:",
    options: [
      "Yog' ko'krak sutidagi umumiy kaloriyalarning taxminan 50% ni tashkil qiladi",
      "Oziqlantirish boshida sut suvli bo'ladi",
      "Og'iz sutda kamroq laktoza mavjud",
      "Ko'krak sutida to'yinmagan yog' kislotalari miqdori sigir sutiga qaraganda ko'proq"
    ],
    answer: "Yog' ko'krak sutidagi umumiy kaloriyalarning taxminan 50% ni tashkil qiladi"
  }
]