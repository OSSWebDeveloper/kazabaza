const questions = [
  {
    question: "Bemor birinchi marta Tibbiyot muassasiga murojaat qilganda qabul uchun yozilish qanday amalga oshiriladi?",
    options: [
      "Pasport ma'lumotlari/metirka/ FaceID bo'yicha",
      "Bemorning FIO/MedId bo'yicha",
      "MedID bo'yicha",
      "Myid bo'yicha"
    ],
    "answer": "Myid bo'yicha"
  },
  {
    question: "Takroriy qabulga yozilish uchun qanday ma'lumotlar talab qilinadi?",
    options: [
      "MedID/FaceID,",
      "MedId/metirika/pasport",
      "FaceID/MedID/bemorning FIO",
      "Pasport/metrika"
    ],
    "answer": "FaceID/MedID/bemorning FIO"
  },
  {
    question: "Birinchi tashrif paytida bemorning fotosuratini qanday to'g'ri chiqarish kerak?",
    options: [
      "MyId bo'limiga o'tib \"bemorni suratga olish\" tugmasini bosish",
      "Bemorni topib \"yangilash\" tugmasini bosib, keyin bemorni suratga olish",
      "Bemorni topib \"fotoni yangilash\" tugmasini bosish",
      "Barcha javoblar to'g'ri"
    ],
    "answer": "Barcha javoblar to'g'ri"
  },
  {
    question: "\"Menejer\" rolida qanday bo'limlar mavjud?",
    options: [
      "Qabullar/hujjatlar/bemorlar/statsionar",
      "Qabullar/hujjatlar/bemorlar/statsionar/kassa/buyurtmalar/sozlamalar",
      "Qabullar/statsionar/kassa/buyurtmalar/sozlamalar",
      "Statsionar/kassa/buyurtmalar/sozlamalar"
    ],
    "answer": "Qabullar/hujjatlar/bemorlar/statsionar/kassa/buyurtmalar/sozlamalar"
  },
   
  {
    question: "Norezident qidiruvi qanday amalga oshiriladi?",
    options: [
      "Pasport ma'lumotlari bo'yicha",
      "FIO yoki medkarta bo'yicha",
      "Myid bo'yicha",
      "To'g'ri javob yo'q",
    ],
    "answer": "Myid bo'yicha"
  },
  {
    question: "Qabullar-Faol (Aktiv) bo'limida bemorlarning qanday statuslari mavjud?",
    options: [
      "Taklif qilingan/qabulda",
      "Taklif qilingan/qabulda/navbatda",
      "Navbatda/qabulda",
      "Tugatilgan/bekor qilingan"
    ],
    "answer": "Taklif qilingan/qabulda/navbatda"
  },
  {
    question: "Kompensatsiya (reimbursatsiyretsepti bilan oddiy retsept o'rtasidagi farq nimada?",
    options: [
      "Oddiy retseptlarni bemor bepul oladi, kompensatsiya retseptlarini o'z hisobidan sotib oladi",
      "Ikkala retseptni ham bemor Sug'urta fondi hisobidan bepul asosda oladi",
      "Kompensatsiya retseptlari Sug'urta Jamg‘arma  hisobidan qoplanadi, oddiy retseptlarni bemor o'z hisobidan sotib oladi.",
      "To'g'ri javob yo'q"
    ],
    "answer": "Kompensatsiya retseptlari Sug'urta Jamg‘arma  hisobidan qoplanadi, oddiy retseptlarni bemor o'z hisobidan sotib oladi."
  },
  {
    question: "Tibbiyot muassasasi omboridan dori vositalarini davolash kursiga qo'shish mumkinmi?",
    options: [
      "Ha",
      "Yo'q"
    ],
    "answer": "Ha"
  },
  {
    question: "Shifokor qaysi bo'limda o'ziga ko'rik shablonlarini yarata oladi?",
    options: [
      "Sozlamalar - profil bo'limida",
      "Sozlamalar - ko'riklar sarlavhasi bo'limida",
      "Sozlamalar - ko'rik shablonlari bo'limida",
      "Bunday imkoniyat yo'q"
    ],
    "answer": "Sozlamalar - ko'rik shablonlari bo'limida"
  },
  
  {
    question: "Bemorning profilida qanday ma'lumotlarni ko'rish mumkin?",
    options: [
      "Shaxsiy ma'lumotlar/pasport ma'lumotlari/manzil/boshqa",
      "Ish haqida/aloqa ma'lumotlari/hujjatlar",
      "Biriktirish/so'rovnomalar/qarindoshlar/o'lim haqida ma'lumot",
      "Barcha javoblar to'g'ri"
    ],
    "answer": "Barcha javoblar to'g'ri"
  },
  {
    question: "Shifokor bemorning ko'riklar tarixini ko'ra oladimi?",
    options: [
      "Ha, bemorning Medkartasida \"joriy ko'rik\" bo'limida",
      "Ha, bemorning Medkartasida \"Diagnostika\" bo'limida",
      "Ha, bemorning Medkartasida \"Ko'riklar\" bo'limida",
      "Yo'q, ko'ra olmaydi"
    ],
    "answer": "Ha, bemorning Medkartasida \"joriy ko'rik\" bo'limida"
  },
  {
    question: "Shifokor tahlillar natijalarining tarixini ko'ra oladimi?",
    options: [
      "Ha, bemorning Medkartasida \"tahlillar\" bo'limida",
      "Ha, bemorning Medkartasida \"Diagnostika\" bo'limida",
      "Ha, bemorning Medkartasida \"Ko'riklar\" bo'limida",
      "Yo'q, ko'ra olmaydi"
    ],
    "answer": "Ha, bemorning Medkartasida \"tahlillar\" bo'limida"
  },
  {
    question: "Shifokor boshqa shifokor yaratgan murojaat epizodini davom ettira oladimi?",
    options: [
      "Ha, mumkin",
      "Yo'q, faqat yangi murojaat epizodini yarata oladi"
    ],
    "answer": "Yo'q, faqat yangi murojaat epizodini yarata oladi"
  },
  {
    question: "Shifokorlarning qaysilari kompensatsiya (reimbursatsiyretseptlarini yoza oladi?",
    options: [
      "Oila shifokorlari",
      "Tor mutaxassislar",
      "Barcha shifokorlar"
    ],
    "answer": "Oila shifokorlari"
  },
  {
    question: "Shifokorlarning qaysilari oddiy retseptlarni yoza oladi?",
    options: [
      "Oila shifokorlari",
      "Tor mutaxassislar",
      "Barcha shifokorlar"
    ],
    "answer": "Barcha shifokorlar"
  },
  {
    question: "Retsept yozishda kompensatsiya (reimbursatsiy tugmasi faol bo'lmasa, shifokor nima qilishi kerak?",
    options: [
      "Kerakli D-hisobni qo'yish",
      "MKB-10 bo'yicha tashxis qo'yish",
      "Imtiyozli toifani ko'rsatish"
    ],
    "answer": "MKB-10 bo'yicha tashxis qo'yish"
  },
  {
    question: "Bemorni patronaj rejasiga qo'shish uchun qanday harakatlar qilish kerak?",
    options: [
      "Patronaj-Rejalashtirish bo'limida bemorni topib, amaliyotchi hamshirani tanlash, patronaj maqsadini ko'rsatish, belgi qo'yish",
      "Patronaj-Rejalashtirilgan bo'limida bemorni topib, amaliyotchi hamshirani tanlash, belgi qo'yish",
      "Patronaj-Rejalashtirish bo'limida bemorni topib, patronaj hamshirasini tanlash, patronaj maqsadini ko'rsatish, belgi qo'yish",
      "Patronaj-Rejalashtirilgan bo'limida bemorni topib, patronaj hamshirasini tanlash, patronaj maqsadini ko'rsatish, belgi qo'yish"
    ],
    "answer": "Patronaj-Rejalashtirish bo'limida bemorni topib, patronaj hamshirasini tanlash, patronaj maqsadini ko'rsatish, belgi qo'yish"
  },
  {
    question: "Bemorni qanday sog'liq guruhlariga qo'yish mumkin?",
    options: [
      "I-II guruh",
      "I-II-III guruhlar",
      "I-II-III-IV guruhlar",
      "To'g'ri javob yo'q",
      "Direktor"
    ],
    "answer": "I-II guruh"
  },
  {
    question: "Direktor uchun qanday analitik ma'lumotlar mavjud?",
    options: [
      "Qabullar/biriktirilgan aholi",
      "Qabullar/biriktirilgan aholi/yo'nalishlar/statsionar",
      "Biriktirilgan aholi/yo'nalishlar/statsionar",
      "Qabullar/yo'nalishlar/statsionar"
    ],
    "answer": "Qabullar/biriktirilgan aholi/yo'nalishlar/statsionar"
  },
  {
    question: "Tizimga yangi foydalanuvchi qanday qo'shiladi?",
    options: [
      "Buxgalteriya bo'limida",
      "Foydalanuvchilar/shifokorlar bo'limida",
      "Foydalanuvchilar/xodimlar bo'limida",
      "Xodimlar tizimga avtomatik qo'shiladi"
    ],
    "answer": "Foydalanuvchilar/xodimlar bo'limida"
  },
  
  {
    question: "Direktor rolidagi xodimga qanday bo'limlar ochiq?",
    options: [
      "Qabullar/analitika/hujjatlar/bemorlar",
      "Statsionar/gospitalizatsiya/kassa/foydalanuvchilar",
      "Buyurtmalar/buxgalteriya/ombor/sozlamalar",
      "Barcha javoblar to'g'ri"
    ],
    "answer": "Barcha javoblar to'g'ri"
  },
  {
    question: "Barcha jurnallarni qaysi bo'limda ko'rish mumkin?",
    options: [
      "Hujjatlar - jurnallar uchun ma'lumot kirish bo'limida",
      "Hujjatlar - SSV hisobotlari bo'limida",
      "Hujjatlar - jurnallar bo'limida",
      "Tizimda bunday imkoniyat yo'q"
    ],
    "answer": "Hujjatlar - SSV hisobotlari bo'limida"
  },
  {
    question: "Bir xodim uchun bir xil rol va mutaxassislik bilan ikkita hisob yaratish mumkinmi?",
    options: [
      "Ha, mumkin",
      "Yo'q, mumkin emas",
      "Laborant"
    ],
    "answer": "Ha, mumkin"
  },
  {
    question: "Laborantga qanday bo'limlar ochiq?",
    options: [
      "Buyurtmalar/tahlillar/shablonlar",
      "Buyurtmalar/tahlillar/ref.guruhlar",
      "Buyurtmalar/tahlillar/shablonlar/ref.guruhlar",
      "Faqat tahlillar bo'limi"
    ],
    "answer": "Buyurtmalar/tahlillar/shablonlar/ref.guruhlar"
  },
  {
    question: "Laborant tahlilni bekor qila oladimi?",
    options: [
      "Ha",
      "Yo'q"
    ],
    "answer": "Ha"
  },
  {
    question: "Laborant tizimga tahlil natijalarini kiritgandan so'ng, shifokor va bemor natijalarni ko'rishlari uchun nima qilishi kerak?",
    options: [
      "Tahlilni tasdiqlash",
      "Tahlilni chop etish",
      "Tahlilni shifokonga yuborish",
      "Tahlilni bemorga yuborish"
    ],
    "answer": "Tahlilni tasdiqlash"
  },
  {
    question: "Laborant tasdiqlagandan so'ng tahlil natijalarini o'zgartira oladimi?",
    options: [
      "Laborantning harakat tartibini ko'rsating",
      "Biomaterial olish - olishni tugatish - tasdiqlash - natijani kiritish",
      "Biomaterial olish - olishni tugatish - natijani kiritish - tasdiqlash",
      "Natijani kiritish - biomaterial olish - tasdiqlash",
    ],
    "answer": "Biomaterial olish - olishni tugatish - natijani kiritish - tasdiqlash"
  },
  {
    question: "Hamshiraga qanday bo'limlar ochiq?",
    options: [
      "Qabullar/bemorlar/patronaj/statsionar",
      "Qabullar/bemorlar/patronaj/ombor",
      "Qabullar/bemorlar/patronaj",
      "Qabullar/bemorlar/patronaj/statsionar/ombor"
    ],
    "answer": "Qabullar/bemorlar/patronaj"
  },
  {
    question: "Fizioterapiya kursini o'tkazishda hamshira qanday majburiy maydonlarni to'ldirishi kerak?",
    options: [
      "Sana/davomiylikni ko'rsatish",
      "Sana/davomiylik/protsedura birligini ko'rsatish",
      "Sana/vaqtni ko'rsatish",
      "To'g'ri javob yo'q"
    ],
    "answer": "Sana/davomiylik/protsedura birligini ko'rsatish"
  },
   
  {
    question: "Statistga qanday bo'limlar ochiq?",
    options: [
      "Bemorlar",
      "Jurnallar",
      "Hujjatlar",
      "Barcha javoblar to'g'ri"
    ],
    "answer": "Hujjatlar"
  },
  {
    question: "Statist qanday hisobot turlarini shakllantiradi?",
    options: [
      "039 shaklidagi hisobotlar",
      "SSV hisobotlari",
      "Jurnallar hisobotlari",
      "To'g'ri javob yo'q"
    ],
    "answer": "SSV hisobotlari"
  },
   
  {
    question: "Fayl tizimga yuklashdan oldin qanday tekshiruvdan o'tishi kerak?",
    options: [
      "\"directory\" tekshiruvi",
      "\"LogKontr\" tekshiruvi",
      "\"Destroy\" tekshiruvi",
      "Tekshiruv o'tkazish majburiy emas",
      "Provizor (ombor mudiri)"
    ],
    "answer": "\"directory\" tekshiruvi"
  },
  {
    question: "Provizor (ombor mudiri)ga qanday bo'limlar ochiq?",
    options: [
      "Omborlar/hisob",
      "Omborlar/ma'lumotnomalar",
      "Omborlar/hisob/ma'lumotnomalar",
      "To'g'ri javob yo'q"
    ],
    "answer": "Omborlar/hisob"
  },
  {
    question: "O'lchov birligi bilan tovarni nomenklaturaga qo'shishda qanday majburiy maydonlarni to'ldirish kerak?",
    options: [
      "Tur/nomi/mamlakat/chiqarish shakli",
      "Ishlab chiqaruvchi/idish/chiqarish shakli",
      "Chiqarish shaklida miqdor/o'lchov birligi/dozalash",
      "Barcha javoblar to'g'ri"
    ],
    "answer": "Barcha javoblar to'g'ri"
  },
   
   
  {
    question: "Ombordan preparatlar qoldiqlarini qaysi bo'limda ko'rish mumkin?",
    options: [
      "Omborlar - qoldiq",
      "Hisob - qoldiq",
      "Ma'lumotnoma - qoldiq",
      "Tizimda bunday imkoniyat yo'q",
    ],
    "answer": "Omborlar - qoldiq"
  },
   
   
   
  {
    question: "Bemorni statsionarga rasmiylashtirish paytida nima avtomatik ochiladi?",
    options: [
      "Medkarta",
      "Profil",
      "Kasallik tarixi",
      "Hech narsa ochilmaydi"
    ],
    "answer": "Kasallik tarixi"
  },
   
   
   
   
   
   
  {
    question: "Bemorning tibbiy kartasidan №027 shaklida ko'chirma qanday ko'riladi?",
    options: [
      "Bemorning \"profil\"iga o'tish",
      "Bemorning \"Medkarta\"siga o'tish",
      "\"Yo'nalish\"ga o'tish",
      "Bu shaklni ko'rish imkoni yo'q"
    ],
    "answer": "Bemorning \"Medkarta\"siga o'tish"
  },
  {
    question: "Ko'rik qo'shish oynasida birlamchi ko'rik uchun qaysi variantni tanlash kerak?",
    options: [
      "\"Umumiy ko'rik\"",
      "\"Birlamchi ko'rik\"",
      "\"Takroriy ko'rik\"",
      "\"Yakuniy ko'rik\""
    ],
    "answer": "\"Birlamchi ko'rik\""
  },
  {
    question: "003-tibbiy hujjat shaklini tahrirlash uchun qaysi tugmani bosish kerak?",
    options: [
      "\"Ko'rish\" tugmasini",
      "\"Tahrirlash\" tugmasini",
      "\"Chop etish\" tugmasini",
      "\"Saqlash\" tugmasini"
    ],
    "answer": "\"Tahrirlash\" tugmasini"
  },
  
   
  {
    question: "\"Davolash kursi\"ni qo'shishda ijrochi rolida kimni tanlash kerak?",
    options: [
      "Davolovchi shifokорni",
      "Navbatchi shifokорni",
      "Protsedura hamshirasini",
      "Bo'lim mudirini"
    ],
    "answer": "Davolovchi shifokорni"
  },  
  {
    question: "Mutaxassis konsultatsiyasiga yozilish paytida qanday ma'lumotlarni tanlash kerak?",
    options: [
      "Faqat shifokорni",
      "Shifokор va sanani",
      "Faqat vaqtni",
      "Faqat sanani"
    ],
    "answer": "Shifokор va sanani"
  },  
  {
    question: "Gospitalizatsiyani tugatish uchun qaysi tugmani bosish kerak?",
    options: [
      "Tugatish",
      "Gospitalizatsiyani tugatish",
      "Yakunlash",
      "Chiqarish"
    ],
    "answer": "Gospitalizatsiyani tugatish"
  },
  {
    question: "Chiqarish epikrizini to'ldirmasdan gospitalizatsiyani tugatish mumkinmi?",
    options: [
      "Ha, mumkin",
      "Yo'q, mumkin emas"
    ],
    "answer": "Yo'q, mumkin emas"
  }, 
  {
    question: "\"Oddiy retsept\"ni yozish uchun qaysi tugmani bosish kerak?",
    options: [
      "+Retsept tugmasini bosib",
      "+Hujjat tugmasini bosib",
      "+Ko'rik tugmasini bosib",
      "+Tekshirish rejasi tugmasini bosib"
    ],
    "answer": "+Retsept tugmasini bosib"
  },
   
  {
    question: "\"Qo'llanilgan anesteziologik preparatlar ro'yxati va ularning dozalari\"ni kim kiritadi?",
    options: [
      "Davolovchi shifokor",
      "Navbatchi shifokor",
      "Protsedura hamshirasi",
      "Anesteziolog shifokor"
    ],
    "answer": "Davolovchi shifokor"
  },
  {
    question: "Shifokorning aloqa raqamini qayerga kiritish kerak?",
    options: [
      "Bemor ma'lumotlariga",
      "Maxsus maydonga",
      "Epikrizga",
      "Tibbiy kartaga"
    ],
    "answer": "Maxsus maydonga"
  }
];