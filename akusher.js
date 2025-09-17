const questions = [
  {
    "question": "Sut tarkibi nimadan iborat",
    "options": [
      "Zardob, yog' tomchilari, tuz, qand, oqsil",
      "Oqsil, tuz",
      "Vitamin, qand",
      "Hujayralar, to'qimalar"
    ],
    "answer": "Zardob, yog' tomchilari, tuz, qand, oqsil"
  },
  {
    "question": "Eklampsiya belgilari",
    "options": [
      "Talvasa",
      "Gipertenziya",
      "Ich ketishi",
      "Shishlar"
    ],
    "answer": "Talvasa"
  },
  {
    "question": "Tug'ruqning I davri nima deb nomlanadi",
    "options": [
      "Qog'onoq pardaning yorilishi",
      "Homila tug'ilishi",
      "Yo'ldosh tug'ilishi",
      "Bachadon bo'yninig ochilishi"
    ],
    "answer": "Bachadon bo'yninig ochilishi"
  },
  {
    "question": "Yo'ldoshning tushishi bu",
    "options": [
      "Kindik tizimchasining ichkariga tortilishi",
      "Qog'onoq suvlarining ketishi",
      "Bachadondan qon ketishi",
      "Plasenta va pardalar bachadon devoridan ko'chishiva tug'ilishi"
    ],
    "answer": "Plasenta va pardalar bachadon devoridan ko'chishiva tug'ilishi"
  },
  {
    "question": "II pozitsiyada homilaning yuzi onanig qaysi soniga qarab tug'iladi",
    "options": [
      "Pastga qarab",
      "Onaning o'ng soniga",
      "Onaning chap soniga",
      "Tepaga qara"
    ],
    "answer": "Onaning chap soniga"
  },
  {
    "question": "Tug'ruqdan keyin qon ketish to'xtatish uchun qanday chora qo'llanilmaydi",
    "options": [
      "Oksitasin venaga",
      "Bachadonni sovutish",
      "Bimanual kompressiya",
      "Bachadon tomirini bog'lash"
    ],
    "answer": "Bachadonni sovutish"
  },
  {
    "question": "Sutning tarkibida qancha suv bor",
    "options": [
      "87-88%",
      "100%",
      "50%",
      "10%"
    ],
    "answer": "87-88%"
  },
  {
    "question": "Sutning tarkibida qancha oqsil bor",
    "options": [
      "1%",
      "5%",
      "1,5-2%",
      "10%"
    ],
    "answer": "1,5-2%"
  },
  {
    "question": "Sutning tarkibida qancha yog' bor",
    "options": [
      "3,5-4%",
      "1%",
      "20%",
      "10%"
    ],
    "answer": "3,5-4%"
  },
  {
    "question": "Sutning tarkibida qancha qand bor",
    "options": [
      "1-2%",
      "3-4%",
      "6,6-7,5%",
      "15%"
    ],
    "answer": "6,6-7,5%"
  },
  {
    "question": "Tug'ruqdan keyin siydik chiqarishning buzilishiga sabab nima",
    "options": [
      "Qovuq to'laligiga",
      "Qovuq atoniyasiga, shilliq pardasining homila boshi bilan qisilib shishganiga",
      "Ichak to'laligiga",
      "Oraliq yirtilishiga"
    ],
    "answer": "Qovuq atoniyasiga, shilliq pardasining homila boshi bilan qisilib shishganiga"
  },
  {
    "question": "Subinvalutsiya nima",
    "options": [
      "Jinsiy a'zolarning o'z asliga qaytish jarayoning patologik kechishi",
      "Jinsiy a'zolarning o'z asliga qaytish jarayoni",
      "Sut kelishi",
      "Bachadon tubining o'zgarishi"
    ],
    "answer": "Bachadon tubining o'zgarishi"
  },
  {
    "question": "Tuqqan ayolda siydik chiqarishning qiyinlashuviga nima sababdan kuzatiladi",
    "options": [
      "Tug'ruqning noto'g'ri boshqarilishi",
      "Suvni barvaqt ketishi",
      "Qon ketishi",
      "Qovuq atoniyasi, silliq pardasining homila boshi bilan siqilishi, shishgani"
    ],
    "answer": "Qovuq atoniyasi, silliq pardasining homila boshi bilan siqilishi, shishgani"
  },
  {
    "question": "Ko'krak uchini yorilishi nimaga sabab bo'ladi",
    "options": [
      "Bolani ko'krakka noto'g'ri qo'yish",
      "Mastopatiya",
      "Sepsis",
      "Rak"
    ],
    "answer": "Bolani ko'krakka noto'g'ri qo'yish"
  },
  {
    "question": "Tuqqan ayol palatalari kuniga necha marta tozalanadi",
    "options": [
      "4",
      "3",
      "6",
      "2"
    ],
    "answer": "3"
  },
  {
    "question": "Tuqqan ayol uyga jo'natilgach palatalarga qanday ishlov beriladi",
    "options": [
      "Barcha buyumlar va hona umumiy tozalanadi",
      "Joriy tozalov qilinadi",
      "3sutka shamollatiladi",
      "Kosmetik remont qilinadi"
    ],
    "answer": "Barcha buyumlar va hona umumiy tozalanadi"
  },
  {
    "question": "Tuqqan ayolni qaysi holatiga qarab baho beriladi",
    "options": [
      "Ruhiyatiga, hayotiy muhim ko'rsatkichlariga, bachadon holatiga, sut bezlariga, lohiyaning xarakteriga",
      "Qorin aylanasiga, diurezga",
      "Ayol vazniga, kayfiyatiga",
      "Surunkali kasalliklariga"
    ],
    "answer": "Ruhiyatiga, hayotiy muhim ko'rsatkichlariga, bachadon holatiga, sut bezlariga, lohiyaning xarakteriga"
  },
  {
    "question": "Tuqqan ayol nimalarni iste'mol qilishi kerak",
    "options": [
      "Hamirli ovqatlar",
      "Sitrus mevalar",
      "O'tkir dorivorli ovqatlar",
      "Yegil hazm bo'ladigan, yuqori kaloriyali"
    ],
    "answer": "Yegil hazm bo'ladigan, yuqori kaloriyali"
  },
  {
    "question": "Tuqqan ayolni parvarish qilish bu",
    "options": [
      "Vanna qabul qilishga yordam berish",
      "Infeksiyadan saqlash, organizmning barcha funksiyalarini normal borishiga yordam berish",
      "Ayol vaznini o'lchash",
      "Partogramma to'ldirib boorish"
    ],
    "answer": "Infeksiyadan saqlash, organizmning barcha funksiyalarini normal borishiga yordam berish"
  },
  {
    "question": "Tashqi jinsiy a'zolar qanday tozalanadi",
    "options": [
      "Steril sharchalar, kornsang, sovunli suv yordamida",
      "Iliq suvda, kornsang, paxta yordamida",
      "Noksimon ballon yordamida",
      "Maxsus shpris yordamida"
    ],
    "answer": "Iliq suvda, kornsang, paxta yordamida"
  },
  {
    "question": "Chilla davrida boshlanayotgan mastitni oldini olish maqsadida...",
    "options": [
      "Suyuqlik iste'mol qilish chegaralanadi",
      "Sut bezlari uqalanib sut sog'ib olinadi",
      "Antibiotiklar ichishga beriladi",
      "Teri ostiga bachadon qisqartiruvchi dorilar yuboriladi"
    ],
    "answer": "Sut bezlari uqalanib sut sog'ib olinadi"
  },
  {
    "question": "Tug'ruqdan keyin 3-4 kunlari tana harorati oshishi, qorin pastida og'riq, yiringli loxiyalar ajralishi qaysi kasallak belgisi",
    "options": [
      "Adneksit",
      "Endometrit",
      "Parametrit",
      "Kolpit"
    ],
    "answer": "Endometrit"
  },
  {
    "question": "Tuqqan ayollarni qanday holatlarda boks xonaga yotqiziladi",
    "options": [
      "Harorati ko'tarilganda",
      "Operatsiya bo'lgan ayollar",
      "Infeksiya belgilari bo'lgan ayollar",
      "Qon ketayotgan ayollar"
    ],
    "answer": "Infeksiya belgilari bo'lgan ayollar"
  },
  {
    "question": "Oraliqqa qoyilgan choklar nechanchi kun olinadi",
    "options": [
      "3kun",
      "10kun",
      "5-6kun",
      "2kun"
    ],
    "answer": "5-6kun"
  },
  {
    "question": "Bola emgandan keyin sut bezi to'la bo'shamasa nima qilish kerek",
    "options": [
      "Dori ichish kerak",
      "Sut bezini massaj qilish kerak",
      "Bog'lov qoyish kerak",
      "Sutnni sog'ib tashlash kerak"
    ],
    "answer": "Sutnni sog'ib tashlash kerak"
  },
  {
    "question": "Tug'ruqdan keying gimnastika qanday ahamyatga ega",
    "options": [
      "Tuqqan ayolni tinchlantiradi",
      "Uyqusi yaxshilanadi",
      "Ishtaxasi ochiladi",
      "Jinsiy a'zolar involutsiyasini tezlatadi"
    ],
    "answer": "Jinsiy a'zolar involutsiyasini tezlatadi"
  },
  {
    "question": "Tug'ruqdan keying gimnastikaga moneliklar",
    "options": [
      "Egiz tug'ish",
      "Muddatidan oldin tuqish",
      "Qon ketish, tana harorati ko'tarilishi",
      "Qorin qabziyati"
    ],
    "answer": "Qon ketish, tana harorati ko'tarilishi"
  },
  {
    "question": "Tuqqan ayol gimnastik mashqlarni qachon bajaradi",
    "options": [
      "Ertalab nonushtadan 30' dan so'ng",
      "Tushlikdan oldin",
      "Tushlikdan so'ng",
      "Ertalab uyqudan turib"
    ],
    "answer": "Ertalab uyqudan turib"
  },
  {
    "question": "Tug'gan ayol qachon uyga jo'natiladi",
    "options": [
      "Chilla davri normal o'tganda72 soatdan so'ng",
      "2-3 kun",
      "15 kun",
      "3-4"
    ],
    "answer": "Chilla davri normal o'tganda72 soatdan so'ng"
  },
  {
    "question": "Bola emizish intervali qancha",
    "options": [
      "Har 3soat",
      "Bola talabiga ko'ra",
      "Har 1 soatda",
      "6 marta"
    ],
    "answer": "Har 3soat"
  },
  {
    "question": "Bolaga1`marta qachon ko'krak beriladi",
    "options": [
      "Tug'ruqda 3soat keyin",
      "Tug'ruqdan 1soat keyin",
      "Tugilgandan so'ng",
      "Tug'ilgandan so'ng 3-4 kun"
    ],
    "answer": "Tugilgandan so'ng"
  },
  {
    "question": "Chaqaloq kindik halqasiga qanday ishlov beriladi",
    "options": [
      "Brilliant ko'ki",
      "Yod eritmasi",
      "Kaliy permanganate eritmasi",
      "Tozava quruqtutiladi"
    ],
    "answer": "Tozava quruqtutiladi"
  },
  {
    "question": "Tug'ruqda so'ng nima maqsadda bola \"kenguru\"usulda yotqizilzdi",
    "options": [
      "Issiqlik zanjirini saqlab qolish uchun",
      "Bachadon yaxshi qisqarishi uchun",
      "Yoldoshni bachadonda ajralishi uchun",
      "Bachadondan qon ketmasligi uchun"
    ],
    "answer": "Issiqlik zanjirini saqlab qolish uchun"
  },
  {
    "question": "Tuqqan ayol uyga jo'natilganda qanday hujjat beriladi",
    "options": [
      "Kasallik tarixi",
      "Nazorat varaqasi",
      "Almashinuv varaqasi",
      "Pasporti"
    ],
    "answer": "Almashinuv varaqasi"
  },
  {
    "question": "Homiladorlikilk toksikozlari og'ir turida qayt qilish",
    "options": [
      "20 marta, bir kun qadar qayt",
      "Tana og'irligi oshib borishi",
      "Intoksikatsiya alomatlari borligii",
      "20 marta, bir kun davomida, tana og'irligi kamayishi, intoksikatsiya alomatlari borligi"
    ],
    "answer": "20 marta, bir kun davomida, tana og'irligi kamayishi, intoksikatsiya alomatlari borligi"
  },
  {
    "question": "Kechki toksikozda belgilar",
    "options": [
      "Siydik chiqarish kamaydi",
      "Gipertoniya",
      "Proteinuriya",
      "Proteinuriya, siydik chiqarish kamaydi, xolestaz"
    ],
    "answer": "Gipertoniya"
  },
  {
    "question": "Preeklampsiyaning og'ir asoratlari",
    "options": [
      "AYo'ldoshningmuddatidan ilgari ko'chishi",
      "Homila o'limi",
      "Miyada qon tomordagio'zgarishlar",
      "Yo'ldoshning muddatidan ilgari ko'chishi, homila o'limi, myada qon tomirdagi o'zgarishlar"
    ],
    "answer": "Yo'ldoshning muddatidan ilgari ko'chishi, homila o'limi, myada qon tomirdagi o'zgarishlar"
  },
  {
    "question": "Og'ir preeklampsiyada intensiv davolash qancha vaqtda boshlash kerak",
    "options": [
      "Tashhis qo'yilishi bilan",
      "1 kun ichida",
      "3 kun davomida",
      "7 kun ichida"
    ],
    "answer": "Tashhis qo'yilishi bilan"
  },
  {
    "question": "Buyrak shishlari va homiladorlikka taaluqli shishlarning farqi",
    "options": [
      "20 xaftadan keyin paydo bo'ladi",
      "Faqat qul qismida boladi",
      "Talvasa vaqtida paydo bo'ladi",
      "Tananing xamma qismida paydo bo'ladi"
    ],
    "answer": "20 xaftadan keyin paydo bo'ladi"
  },
  {
    "question": "Qachon Mg SO terapiyasi boshlanadi",
    "options": [
      "Protenuriya 0.2 bo'lganda",
      "Arterial gipertenziya",
      "og'ir preeklampsiyada",
      "Yengil daraja preeklampsiyada"
    ],
    "answer": "og'ir preeklampsiyada"
  },
  {
    "question": "Homiladorlikdagi surunkali gipertoniya nima",
    "options": [
      "Homiladorlik oldin paydo bo'lgan gipertoniya",
      "Homiladorlikni birinchi yarmida paydo bo'ladi gipertenziya, (20 haftagach)",
      "Homiladorlikni ikkinchi yarmida paydo bo'ladigan gipertenziya",
      "Tug'ruqdan keyingi gipertoniya"
    ],
    "answer": "Homiladorlikni birinchi yarmida paydo bo'ladi gipertenziya, (20 haftagach)"
  },
  {
    "question": "Gipertoniya bilan bog'liq bo'lgan asoratlarni sanab o'ting",
    "options": [
      "Plasentaning barvaqt ko'chishi",
      "Ko'zning to'rpardasining ko'chishi",
      "Plasentaning barvaqt ko'chishi, bosh og'rig'i, Ko'zning to'r pardasining ko'chishi",
      "Bosh og'rig'i"
    ],
    "answer": "Plasentaning barvaqt ko'chishi, bosh og'rig'i, Ko'zning to'r pardasining ko'chishi"
  },
  {
    "question": "Homiladorlikda gipertoniyasida ayollarda qaysi kasalliklar uchramaydi",
    "options": [
      "Yuqori qon bosimi, ko'ngil aynishi,",
      "Surunkali qon bosimi",
      "Homilaning xromosomalari anormalliyalari",
      "Yurak nuqsonlari"
    ],
    "answer": "Homilaning xromosomalari anormalliyalari"
  },
  {
    "question": "Preeklampsiya bu nima",
    "options": [
      "SAD 140mm-160mm yoki DAD 90-110mm homiladorlik 20-haftasiga chap rotenuriya 0.3g/l",
      "SAD 140-mm-150mm DAD 80-90mm",
      "protenuriya 0.2g/l SAD 140-150 mm DAD 90mm",
      "protenuriya 0.1g/l SAD 130-150mm DAD 90-110 mm"
    ],
    "answer": "SAD 140mm-160mm yoki DAD 90-110mm homiladorlik 20-haftasiga chap rotenuriya 0.3g/l"
  },
  {
    "question": "Protenuriyada 24 soatichida siydikda oqsil ajraladi",
    "options": [
      "300mg",
      "0.03g/l",
      "0.6 g/l",
      "0.4g/l"
    ],
    "answer": "0.03g/l"
  },
  {
    "question": "Og'ir preeklampsiyada Mg SO terapiya davom etiladi",
    "options": [
      "Tug'ruqdan oldin",
      "Tug'ruqdan oldin tug'ruq va kesarcha --kesish vaqtida tug'ruqdan keyin 24-48 soat",
      "Tug'ruqdan keyin",
      "Kesarcha --kesishdan oldin"
    ],
    "answer": "Tug'ruqdan oldin tug'ruq va kesarcha --kesish vaqtida tug'ruqdan keyin 24-48 soat"
  },
  {
    "question": "Homiladorlar shishinima",
    "options": [
      "Homiladorlik bilan bog'liq suyuqlik ushlanib qolishi",
      "Shish homiladorlik ikkinchi yarmida homiladorlik bilan bog'liq",
      "Qon tomir o'tkazuvchanliginin buzilishi",
      "Suyuqlik ushlanib qolishi, shish, qon tomir o'tkazuvchanliginin buzilishi"
    ],
    "answer": "Shish homiladorlik ikkinchi yarmida homiladorlik bilan bog'liq"
  },
  {
    "question": "Нomilador nefropatiyasi nima",
    "options": [
      "Homiladorlik bilan bog'liq buyrak kasalligi",
      "Yurak kasalliklari homiladorlik bilan bog'liq",
      "Jigar kasalligi homiladorlik bilan bog'liq",
      "O'pka kasalligi homiladorlik bilan bog'liq"
    ],
    "answer": "Homiladorlik bilan bog'liq buyrak kasalligi"
  },
  {
    "question": "Homiladorlikda og'ir preeklampsiyani tashxis qilish uchun qaysi mezon qo'llaniladi",
    "options": [
      "Diastolik qon bosimi >110 mm protenuriya 300mg",
      "Sistolik qon bosimi >130mm protenuriya 300mg",
      "DAD 110 protenuriyasiz",
      "SAD 140 protenuriyasiz"
    ],
    "answer": "Diastolik qon bosimi >110 mm protenuriya 300mg"
  },
  {
    "question": "Muddatdan oldin tug'ilish xavfi bo'lganda qachon tokoliz tavsiya qilinadi",
    "options": [
      "Glyukokortikoidlar belgilash bilan 24-48 soat mobaynida",
      "Glyukokortikoidlar belgilash bilan 12soat",
      "Dard to'xtaguncha",
      "Dard to'xtamaguncha"
    ],
    "answer": "Glyukokortikoidlar belgilash bilan 24-48 soat mobaynida"
  },
  {
    "question": "Yangi tug'ilgan chaqaloqlarning normal tana xarorati qancha",
    "options": [
      "36.0C -37.5c",
      "36.0C -37.0C",
      "36.0C-36.8C",
      "37C"
    ],
    "answer": "36.0C -37.5c"
  },
  {
    "question": "OIV tashuvchilik qancha vaqt davom etadi",
    "options": [
      "20 yil",
      "5 yil",
      "Zararlanish yo'liga bog'liq",
      "Butun xayoti davomida"
    ],
    "answer": "Butun xayoti davomida"
  },
  {
    "question": "OIV yuqish yo'llari",
    "options": [
      "Jinsiy parenteral vertikal",
      "Muloqotda",
      "Xo'jalikda",
      "Xammasi"
    ],
    "answer": "Jinsiy parenteral vertikal"
  },
  {
    "question": "Eklampsiyada birinchiyordam",
    "options": [
      "Yonbosh xolatga yotkizib nafas yo'llari tozalanadi",
      "Tana xolatini ushlash",
      "Boshini garizontal ushlab turish",
      "Tanani ushlab qolish"
    ],
    "answer": "Yonbosh xolatga yotkizib nafas yo'llari tozalanadi"
  },
  {
    "question": "Yo'ldoshni oldinda yotushini asosiy belgilari",
    "options": [
      "Og'riqsiz qon ketishi",
      "Qog'onoq suvi ketishi",
      "Homila nobud bo'lishi",
      "Qorin soxasida og'riq"
    ],
    "answer": "Og'riqsiz qon ketishi"
  },
  {
    "question": "Bachadonni qisqaruvchanligini kuchaytiruvchi moddani ayting",
    "options": [
      "Follikulin",
      "Progesteron",
      "Oksitosin",
      "No-shpa"
    ],
    "answer": "Oksitosin"
  },
  {
    "question": "I pozitsiyada homilaning yuzi onanig qaysi soniga qarab tug'iladi",
    "options": [
      "Pastga qarab",
      "Onaning o'ng soniga",
      "Onanig chap soniga",
      "Tepaga qara"
    ],
    "answer": "Onaning o'ng soniga"
  },
  {
    "question": "Homila boshi chanoqning chiqish tekisligida ekanligini qanday aniqlanadi",
    "options": [
      "Homila boshi o'q-yoysimon choki bilan chanoq kirish tekisligining ko'ndalang o'lchamiga mos kelsa",
      "O'q-yoysimon chok chanoq kirish tekisligining to'g'ri o'lchamiga mos kelsa",
      "O'q-yoysimon chok chanoq chiqish tekisligining to'gri o'lchamida bo'lsa",
      "O'q-yoysimon chok chanoq bo'shlig'ining qiyshiq o'lchamida bo'lsa"
    ],
    "answer": "O'q-yoysimon chok chanoq chiqish tekisligining to'gri o'lchamida bo'lsa"
  },
  {
    "question": "Normal tug'ruq biomehanizimda homilaning boshi qaysi o'lcham bilan yorib chiqadi",
    "options": [
      "Katta qiyshiq o'lchami bilan",
      "Kichik qiyshiq o'lchami bilan",
      "To'g'ri o'lchami bilan",
      "Vertikal o'lchami bilan"
    ],
    "answer": "Kichik qiyshiq o'lchami bilan"
  },
  {
    "question": "Normal tug'ruq biomexanizmida homilaning dastlab qaysi qismi yorib chiqadi",
    "options": [
      "Ensa qismi",
      "Peshona qismi",
      "Tepa domboqlari",
      "Yuz qismi"
    ],
    "answer": "Ensa qismi"
  },
  {
    "question": "Ensa bilan tug'ilishining old turida homilaning tug'ilgan qismi qaysi tomonga qaragan bo'ladi",
    "options": [
      "Yuzi bilan tepaga qaragan",
      "Yon tarafga",
      "Boshi yuzi bilan orqaga qaragan",
      "Tepa domboqlari bilan yonga"
    ],
    "answer": "Boshi yuzi bilan orqaga qaragan"
  },
  {
    "question": "Ayolni qachon tuqqan ayol deb atashadi",
    "options": [
      "Tug'ruq vaqtida",
      "Tug'ruqdan song",
      "Suv ketgach",
      "Bachadon bo'yni ochilib bo'lgach"
    ],
    "answer": "Tug'ruqdan song"
  },
  {
    "question": "Partogramma to'ldirishdan maqsad nima",
    "options": [
      "Ona holatiga baho berish",
      "Bola holatiga baho berish",
      "Tugruqni kechishini baholash",
      "Ona va bola holatini umumlashtirilgan holatda aks ettirish"
    ],
    "answer": "Ona va bola holatini umumlashtirilgan holatda aks ettirish"
  },
  {
    "question": "Hamkorik tug'ruqlari o'tkazilganda doya hamshiraning vazifasi",
    "options": [
      "Klinik belgilarni qayd qilish, ayolni jismonan, emosional qollash",
      "Ayolni tug'dirish",
      "Klinik belgilarni qayd qilish",
      "Partogramma to'ldirish"
    ],
    "answer": "Klinik belgilarni qayd qilish, ayolni jismonan, emosional qollash"
  },
  {
    "question": "Tug'ruqqa psixoprofilaktik tayyorlash bu",
    "options": [
      "Ayolning markaziy asab tizimiga ta'sir ko'rsatish, o'g'riqni bartaraf qilish",
      "Tug'ruqni tezlatish",
      "Homila haydovchi kuchi",
      "Tug'ruq habarchilari"
    ],
    "answer": "Ayolning markaziy asab tizimiga ta'sir ko'rsatish, o'g'riqni bartaraf qilish"
  },
  {
    "question": "Bachadon bo'yning ochilishiga sabab nima",
    "options": [
      "Akusherka aralashuvi",
      "Homilaning harakati",
      "Tolg'oq",
      "Bachadonning qisqarishi, dard tutishi"
    ],
    "answer": "Bachadonning qisqarishi, dard tutishi"
  },
  {
    "question": "Kontraksion halqa qachon vujudga keladi",
    "options": [
      "Homila tug'ilgach",
      "Yo'ldosh tushganda",
      "Qog'onoq suvu ketgandan keyin",
      "Dard boshlanganda"
    ],
    "answer": "Dard boshlanganda"
  },
  {
    "question": "Birinchi marta tug'ayotgan ayollarda bachadon bo'yning qaysi teshigi birinchi ochiladi",
    "options": [
      "Tashqi va ichki",
      "Baravar ikkala teshigi",
      "Tashqi teshigi",
      "Ichki teshigi"
    ],
    "answer": "Tashqi teshigi"
  },
  {
    "question": "Takror tug'ayotgan ayollarda bachadon bo'yning qaysi teshigi birinchi ochiladi",
    "options": [
      "Tashqi va ichki",
      "Ichki va tashqi",
      "Tashqi teshigi",
      "Ichki teshigi"
    ],
    "answer": "Tashqi va ichki"
  },
  {
    "question": "Tug'ruq vaqtida qog'onoq suvining bo'linishi qanday",
    "options": [
      "Oldingi va orqa suv",
      "Oldingi suv",
      "Orqa suv",
      "Suvning tashqariga chiqib ketishi"
    ],
    "answer": "Orqa suv"
  },
  {
    "question": "Tug'ruq biomexanizmi nechta momentdan iborat",
    "options": [
      "4ta",
      "5ta",
      "3ta",
      "2t"
    ],
    "answer": "4ta"
  },
  {
    "question": "O'tkazuvchi nuqta nima",
    "options": [
      "Kichik liqildoq sohasi",
      "Jinsiy yoriqdan birinchi bo'lib ko'rinadigan nuqta",
      "Chanoqdan chiqish teshigi",
      "Katta liqildoq sohasi"
    ],
    "answer": "Jinsiy yoriqdan birinchi bo'lib ko'rinadigan nuqta"
  },
  {
    "question": "Tug'ruq biomexanizimining 1 momenti bu",
    "options": [
      "Homila boshining yozilishi",
      "Homila boshining bukilishi",
      "Homila boshining ichki burilishi",
      "Homila boshining tashqi burilishi"
    ],
    "answer": "Homila boshining bukilishi"
  },
  {
    "question": "Tug'ruq biomexanizimining 2 momenti bu",
    "options": [
      "Homila boshining yozilishi",
      "Homila boshining bukilishi",
      "Homila boshining ichki burilishi",
      "Homila boshining tashqi burilish"
    ],
    "answer": "Homila boshining ichki burilishi"
  },
  {
    "question": "Tug'ruq biomexanizimining 3 momenti bu",
    "options": [
      "Homila boshining yozilishi",
      "Homila boshining bukilishi",
      "Homila boshining ichki burilishi",
      "Homila boshining tashqi burilish"
    ],
    "answer": "Homila boshining yozilishi"
  },
  {
    "question": "Tug'ruq biomexanizimining 4 momenti bu",
    "options": [
      "Homila boshining yozilishi",
      "Homila boshining bukilishi",
      "Homila boshining ichki burilishi",
      "Homila boshining tashqi burilish"
    ],
    "answer": "Homila boshining tashqi burilish"
  }
]