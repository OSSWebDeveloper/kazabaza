const questions = [
  {
    question: "Word’da hujjatni saqlash uchun qisqa klavish?",
    options: ["Ctrl+S","Ctrl+O","Ctrl+N","Ctrl+W"],
    answer: "Ctrl+S"
  },
  {
    question: "Yangi hujjat yaratish uchun?",
    options: ["Ctrl+N","Ctrl+Shift+N","Alt+N","Shift+N"],
    answer: "Ctrl+N"
  },
  {
    question: "Oldin saqlangan hujjatni ochish uchun?",
    options: ["Ctrl+O","Ctrl+N","Ctrl+P","Ctrl+Shift+O"],
    answer: "Ctrl+O"
  },
  {
    question: "Hujjatni chop etish uchun?",
    options: ["Ctrl+P","Ctrl+S","Ctrl+X","Ctrl+C"],
    answer: "Ctrl+P"
  },
  {
    question: "Matndan nusxa olish uchun?",
    options: ["Ctrl+C","Ctrl+V","Ctrl+X","Ctrl+Z"],
    answer: "Ctrl+C"
  },
  {
    question: "Nusxa olingan matnni joylashtirish uchun?",
    options: ["Ctrl+V","Ctrl+C","Ctrl+X","Ctrl+Shift+V"],
    answer: "Ctrl+V"
  },
  {
    question: "Belgilangan matnni kesish uchun?",
    options: ["Ctrl+X","Ctrl+C","Ctrl+Z","Ctrl+Del"],
    answer: "Ctrl+X"
  },
  {
    question: "Amalni bekor qilish uchun?",
    options: ["Ctrl+Z","Ctrl+Y","Ctrl+X","Ctrl+C"],
    answer: "Ctrl+Z"
  },
  {
    question: "Bekor qilingan amalni tiklash uchun?",
    options: ["Ctrl+Y","Ctrl+Z","Ctrl+Shift+Y","Ctrl+Alt+Y"],
    answer: "Ctrl+Y"
  },
  {
    question: "Hujjatni yopish uchun?",
    options: ["Ctrl+W","Ctrl+Q","Ctrl+E","Ctrl+Shift+W"],
    answer: "Ctrl+W"
  },
  {
    question: "Barcha matnni tanlash uchun?",
    options: ["Ctrl+A","Ctrl+Shift+A","Alt+A","Ctrl+Alt+A"],
    answer: "Ctrl+A"
  },
  {
    question: "Matnni qalin harf qilish uchun?",
    options: ["Ctrl+B","Ctrl+I","Ctrl+U","Ctrl+Q"],
    answer: "Ctrl+B"
  },
  {
    question: "Matnni kursiv qilish uchun?",
    options: ["Ctrl+I","Ctrl+B","Ctrl+U","Ctrl+Shift+I"],
    answer: "Ctrl+I"
  },
  {
    question: "Matnni tagiga chizish uchun?",
    options: ["Ctrl+U","Ctrl+T","Ctrl+Shift+U","Ctrl+Alt+U"],
    answer: "Ctrl+U"
  },
  {
    question: "Matnni chapga tekislash uchun?",
    options: ["Ctrl+L","Ctrl+R","Ctrl+E","Ctrl+J"],
    answer: "Ctrl+L"
  },
  {
    question: "Matnni o‘ngga tekislash uchun?",
    options: ["Ctrl+R","Ctrl+L","Ctrl+E","Ctrl+Shift+R"],
    answer: "Ctrl+R"
  },
  {
    question: "Matnni markazga tekislash uchun?",
    options: ["Ctrl+E","Ctrl+R","Ctrl+L","Ctrl+Shift+E"],
    answer: "Ctrl+E"
  },
  {
    question: "Matnni ikki tomonga tekislash uchun?",
    options: ["Ctrl+J","Ctrl+E","Ctrl+L","Ctrl+R"],
    answer: "Ctrl+J"
  },
  {
    question: "Qidiruv oynasini chaqirish uchun?",
    options: ["Ctrl+F","Ctrl+G","Ctrl+H","Ctrl+Shift+F"],
    answer: "Ctrl+F"
  },
  {
    question: "So‘zlarni almashtirish uchun?",
    options: ["Ctrl+H","Ctrl+F","Ctrl+R","Ctrl+Alt+H"],
    answer: "Ctrl+H"
  },
  {
    question: "Yordam oynasini chaqirish uchun?",
    options: ["F1","F2","F5","F9"],
    answer: "F1"
  },
  {
    question: "“Saqlash boshqa nom bilan” oynasini chaqirish uchun?",
    options: ["F12","Ctrl+S","Ctrl+Shift+S","Alt+F12"],
    answer: "F12"
  },
  {
    question: "Hujjatni butunlay yopish uchun?",
    options: ["Alt+F4","Ctrl+F4","Shift+F4","Ctrl+Alt+Del"],
    answer: "Alt+F4"
  },
  {
    question: "Matnni izlash va almashtirish oynasini chaqirish uchun?",
    options: ["Ctrl+H","Ctrl+F","Ctrl+R","Ctrl+Shift+H"],
    answer: "Ctrl+H"
  },
  {
    question: "So‘zlarni o‘chirish uchun orqaga tugmasi?",
    options: ["Backspace","Delete","Ctrl+D","Shift+Del"],
    answer: "Backspace"
  },
  {
    question: "Belgilangan matnni o‘chirish uchun?",
    options: ["Delete","Backspace","Ctrl+Del","Ctrl+Shift+Del"],
    answer: "Delete"
  },
  {
    question: "Hujjatni tezkor saqlash uchun?",
    options: ["Ctrl+S","Alt+S","Shift+S","Ctrl+Shift+S"],
    answer: "Ctrl+S"
  },
  {
    question: "Hujjatni yangi oynada ochish uchun?",
    options: ["Ctrl+N","Ctrl+Shift+N","Alt+N","Ctrl+Alt+N"],
    answer: "Ctrl+N"
  },
  {
    question: "Kursorni hujjat boshiga olib borish uchun?",
    options: ["Ctrl+Home","Ctrl+End","Alt+Home","Shift+Home"],
    answer: "Ctrl+Home"
  },
  {
    question: "Kursorni hujjat oxiriga olib borish uchun?",
    options: ["Ctrl+End","Ctrl+Home","Alt+End","Shift+End"],
    answer: "Ctrl+End"
  },
  {
    question: "Yangi sahifa qo‘shish uchun?",
    options: ["Ctrl+Enter","Ctrl+Shift+Enter","Alt+Enter","Shift+Enter"],
    answer: "Ctrl+Enter"
  },
  {
    question: "Hujjatni to‘liq ko‘rinishda chiqarish uchun?",
    options: ["Ctrl+Alt+I","Ctrl+Alt+P","F7","Ctrl+Shift+F"],
    answer: "Ctrl+Alt+I"
  },
  {
    question: "Matnni tezkor qidirish uchun?",
    options: ["Ctrl+F","Ctrl+Shift+F","Alt+F","Shift+F"],
    answer: "Ctrl+F"
  },
  {
    question: "Matnni belgilash uchun sichqonsiz qanday qilish mumkin?",
    options: ["Shift + yo‘nalish tugmalari","Ctrl+Shift","Alt+Shift","Ctrl+Alt"],
    answer: "Shift + yo‘nalish tugmalari"
  },
  {
    question: "Hujjatda so‘zlarni tezkor almashtirish uchun?",
    options: ["Ctrl+H","Ctrl+F","Alt+R","Shift+R"],
    answer: "Ctrl+H"
  },
  {
    question: "Hujjatni o‘qish rejimiga o‘tish uchun?",
    options: ["Alt+Ctrl+R","Alt+Ctrl+P","Ctrl+Alt+V","F3"],
    answer: "Alt+Ctrl+R"
  },
  {
    question: "Hujjatni “Chop etish” oynasiga o‘tkazish uchun?",
    options: ["Ctrl+P","Alt+P","Shift+P","Ctrl+Shift+P"],
    answer: "Ctrl+P"
  },
  {
    question: "Hujjatda yangi jadval qo‘shish uchun?",
    options: ["Alt+N, T","Ctrl+T","Ctrl+Shift+T","F5"],
    answer: "Alt+N, T"
  },
  {
    question: "Hujjatni oynalar orasida almashtirish uchun?",
    options: ["Ctrl+F6","Ctrl+F5","Alt+Tab","Shift+Tab"],
    answer: "Ctrl+F6"
  },
  {
    question: "Matnni tekislash uslublarini almashtirish uchun?",
    options: ["Ctrl+Shift+L","Ctrl+L","Alt+L","Shift+L"],
    answer: "Ctrl+Shift+L"
  },
  {
    question: "Matnning shriftini kattalashtirish uchun?",
    options: ["Ctrl+Shift+>","Ctrl+Shift+<","Alt+Shift+>","Ctrl+Alt+>"],
    answer: "Ctrl+Shift+>"
  },
  {
    question: "Matnning shriftini kichraytirish uchun?",
    options: ["Ctrl+Shift+<","Ctrl+Shift+>","Alt+<","Ctrl+Alt+<"],
    answer: "Ctrl+Shift+<"
  },
  {
    question: "Matnga qator oralig‘ini 1,5 ga o‘zgartirish uchun?",
    options: ["Ctrl+5","Ctrl+1","Ctrl+2","Ctrl+Shift+5"],
    answer: "Ctrl+5"
  },
  {
    question: "Matnga qator oralig‘ini 2 ga o‘zgartirish uchun?",
    options: ["Ctrl+2","Ctrl+5","Ctrl+1","Ctrl+Alt+2"],
    answer: "Ctrl+2"
  },
  {
    question: "Matnga qator oralig‘ini 1 ga o‘zgartirish uchun?",
    options: ["Ctrl+1","Ctrl+2","Ctrl+5","Ctrl+Alt+1"],
    answer: "Ctrl+1"
  },
  {
    question: "Matnga havola qo‘shish uchun?",
    options: ["Ctrl+K","Ctrl+L","Ctrl+H","Ctrl+Alt+K"],
    answer: "Ctrl+K"
  },
  {
    question: "Matndan havolani olib tashlash uchun?",
    options: ["Ctrl+Shift+F9","Ctrl+K","Ctrl+Alt+F9","Ctrl+H"],
    answer: "Ctrl+Shift+F9"
  },
  {
    question: "Matnni katta harflarga aylantirish uchun?",
    options: ["Shift+F3","Ctrl+Shift+A","Ctrl+Alt+F3","Ctrl+F3"],
    answer: "Shift+F3"
  },
  {
    question: "Hujjatni “ochiq” hujjatlar orasida almashtirish uchun?",
    options: ["Ctrl+Tab","Alt+Tab","Ctrl+Shift+Tab","Shift+Esc"],
    answer: "Ctrl+Tab"
  },
  {
    question: "Belgilangan matnga izoh qo‘shish uchun?",
    options: ["Ctrl+Alt+M","Ctrl+M","Alt+M","Shift+M"],
    answer: "Ctrl+Alt+M"
  },
  {question:"Microsoft Excel dasturi nima uchun ishlatiladi?",
   options:["Matnlarni tahrirlash","Grafik chizish","Elektron jadvallar bilan ishlash","Internetdan yuklab olish"],
   answer:"Elektron jadvallar bilan ishlash" // 1-c
  },
  {question:"Excel faylining kengaytmasi qanday bo‘ladi?",
   options:[".docx",".pptx",".xlsx",".txt"],
   answer:".xlsx" // 2-c
  },
  {question:"Excelda yangi hujjat ochish uchun qaysi buyruq ishlatiladi?",
   options:["Создать","Открыть","Сохранить","Печать"],
   answer:"Создать" // 3-a
  },
  {question:"“Сохранить” tugmasi nima vazifa bajaradi?",
   options:["Hujjatni o‘chirish","Hujjatni bosib chiqarish","Hujjatni saqlash","Hujjatni yopish"],
   answer:"Hujjatni saqlash" // 4-c
  },
  {question:"Excel oynasining yuqori qismida joylashgan menyular paneli nima deyiladi?",
   options:["Лента","Строка состояния","Панель задач","Формат"],
   answer:"Лента" // 5-a
  },
  {question:"Matnni qalin qilish uchun qanday tugma bosiladi?",
   options:["B","I","U","C"],
   answer:"B" // 6-a
  },
  {question:"Ctrl + S bu qanday amal bajaradi?",
   options:["Копировать","Сохранить","Печать","Новый файл"],
   answer:"Сохранить" // 7-b
  },
  {question:"Excel faylini PDF formatda saqlash uchun qaysi menyu ishlatiladi?",
   options:["Главная","Вставка","Файл","Рецензирование"],
   answer:"Файл" // 8-c
  },
  {question:"Katak ichidagi matnni markazga joylashtirish uchun qaysi tugma tanlanadi?",
   options:["По центру","По левому краю","По правому краю","По ширине"],
   answer:"По центру" // 9-a
  },
  {question:"Ctrl + C bu qanday amal?",
   options:["Вырезать","Вставить","Копировать","Сохранить"],
   answer:"Копировать" //10-c
  },
  {question:"Excelda jadval chizish uchun qaysi buyruq ishlatiladi?",
   options:["Главная > Таблица","Вставка > Таблица","Макет > Таблица","Файл > Создать"],
   answer:"Вставка > Таблица" //11-b
  },
  {question:"Ctrl + V bu qanday amal?",
   options:["Копировать","Вставить","Удалить","Отменить"],
   answer:"Вставить" //12-b
  },
  {question:"Excelning asosiy vazifasi nima?",
   options:["Matnni tahrirlash","Hisob-kitob va jadval yuritish","Internetdan yuklab olish","O‘yin o‘ynash"],
   answer:"Hisob-kitob va jadval yuritish" //13-b
  },
  {question:"Ctrl + Z bu qanday amal?",
   options:["Повторить","Отменить","Копировать","Вставить"],
   answer:"Отменить" //14-b
  },
  {question:"Hujjatni yopish uchun qaysi buyruq ishlatiladi?",
   options:["Закрыть","Сохранить как","Печать","Главная"],
   answer:"Закрыть" //15-a
  },
  {question:"Matnni kursiv (egri) qilish qanday tugma orqali amalga oshiriladi?",
   options:["B","I","U","C"],
   answer:"I" //16-b
  },
  {question:"Hujjatni chop etish uchun qanday klaviatura tugmalari ishlatiladi?",
   options:["Ctrl + S","Ctrl + P","Ctrl + V","Ctrl + N"],
   answer:"Ctrl + P" //17-b
  },
  {question:"“Формулы” menyusi nima uchun kerak?",
   options:["Matnni formatlash","Formulalar bilan ishlash","Rasm joylashtirish","Jadval qo‘shish"],
   answer:"Formulalar bilan ishlash" //18-b
  },
  {question:"Katakning manzili qanday belgilanadi?",
   options:["Raqam bilan","Harf va raqam kombinatsiyasi bilan","Faqat harf bilan","Faqat raqam bilan"],
   answer:"Harf va raqam kombinatsiyasi bilan" //19-b
  },
  {question:"Excelda kataklarni birlashtirish qanday amalga oshiriladi?",
   options:["Слияние ячеек","Вставить","Удалить","Печать"],
   answer:"Слияние ячеек" //20-a
  },
  {question:"SUM funksiyasi nima uchun ishlatiladi?",
   options:["Yig‘indini hisoblash","Eng katta sonni topish","O‘rtacha qiymatni topish","Ko‘paytirish"],
   answer:"Yig‘indini hisoblash" //21-a
  },
  {question:"Katakni o‘chirish uchun qaysi tugma bosiladi?",
   options:["Delete","Enter","Esc","Tab"],
   answer:"Delete" //22-a
  },
  {question:"Excelda qatordagi barcha kataklarni tanlash uchun qaysi tugma bosiladi?",
   options:["Ctrl + A","Shift + Enter","Alt + Q","Ctrl + Z"],
   answer:"Ctrl + A" //23-a
  },
  {question:"Excelning asosiy hujjati nima deyiladi?",
   options:["Hujjat","Fayl","Ish varaqasi","Matn"],
   answer:"Ish varaqasi" //24-c
  },
  {question:"MAX funksiyasi nima qiladi?",
   options:["Minimal qiymatni topadi","Maksimal qiymatni topadi","Sonlarni qo‘shadi","Sonlarni o‘rtacha qiladi"],
   answer:"Maksimal qiymatni topadi" //25-b
  },
  {question:"Excelda jadvalga ustun qo‘shish uchun qaysi menyudan foydalaniladi?",
   options:["Вставка","Файл","Вид","Главная"],
   answer:"Вставка" //26-b
  },
  {question:"Excelda formulalar qaysi belgidan boshlanadi?",
   options:["+", "=", "-", "*"],
   answer:"=" //27-b
  },
  {question:"AVERAGE funksiyasi nima qiladi?",
   options:["O‘rtacha qiymatni hisoblaydi","Sonlarni qo‘shadi","Minimal sonni topadi","Katakni bo‘shatadi"],
   answer:"O‘rtacha qiymatni hisoblaydi" //28-a
  },
  {question:"Excelda qator va ustun kesishgan joy nima deyiladi?",
   options:["Formula","Katak","Fayl","Hujjat"],
   answer:"Katak" //29-b
  },
  {question:"MIN funksiyasi nima qiladi?",
   options:["Maksimal sonni topadi","Minimal sonni topadi","Sonlarni qo‘shadi","O‘rtacha qiymatni chiqaradi"],
   answer:"Minimal sonni topadi" //30-b
  },
  {question:"IF funksiyasi nima uchun ishlatiladi?",
   options:["Shartni tekshirish","Eng katta qiymatni topish","O‘rtacha hisoblash","Diagramma chizish"],
   answer:"Shartni tekshirish" //31-a
  },
  {question:"COUNT funksiyasi nima qiladi?",
   options:["Kataklarni sanaydi","Qo‘shadi","Ayradi","Ko‘paytiradi"],
   answer:"Kataklarni sanaydi" //32-a
  },
  {question:"Ctrl + Home bu qanday amal?",
   options:["Sahifa oxiriga o‘tish","Hujjatni saqlash","Hujjat boshiga o‘tish","Katakni bo‘shatish"],
   answer:"Hujjat boshiga o‘tish" //33-c
  },
  {question:"“Ориентация страницы” qanday bo‘ladi?",
   options:["Книжная / альбомная","Сверху / снизу","Светлая / тёмная","Слева / справа"],
   answer:"Книжная / альбомная" //34-a
  },
  {question:"Diagramma joylashtirish uchun qanday menyu ishlatiladi?",
   options:["Главная","Вставка","Макет","Файл"],
   answer:"Вставка" //35-b
  },
  {question:"Watermark (Водяной знак) Excelda nima bildiradi?",
   options:["Fon matni","Grafik","Jadval","Rasm"],
   answer:"Fon matni" //36-a
  },
  {question:"Ctrl + Y bu qanday amal?",
   options:["Bekor qilish","Qayta bajarish","Nusxa olish","Chop etish"],
   answer:"Qayta bajarish" //37-b
  },
  {question:"Excel fayliga parol qo‘yish mumkinmi?",
   options:["Yo‘q","Ha","Faqat ko‘rish uchun","Faqat chop etish uchun"],
   answer:"Ha" //38-b
  },
  {question:"Diagramma turlariga qaysilar kiradi?",
   options:["Ustunli, chiziqli, doira","Matn, rasm, jadval","Formula, katak, qator","Fayl, hujjat, varaqa"],
   answer:"Ustunli, chiziqli, doira" //39-a
  },
  {question:"MEDIAN funksiyasi nima qiladi?",
   options:["Eng katta qiymatni topadi","O‘rtadagi qiymatni topadi","Yig‘indini chiqaradi","Qatorlarni sanaydi"],
   answer:"O‘rtadagi qiymatni topadi" //40-b
  },
  {question:"Qaysi menyuda “Sortirovka va Filtr” funksiyasi joylashgan?",
   options:["Главная","Данные","Вставка","Вид"],
   answer:"Данные" //41-b
  },
  {question:"CONCAT funksiyasi nima qiladi?",
   options:["Matnlarni birlashtiradi","Sonlarni qo‘shadi","Minimal qiymatni chiqaradi","Diagramma chizadi"],
   answer:"Matnlarni birlashtiradi" //42-a
  },
  {question:"PivotTable (Сводная таблица) nima uchun ishlatiladi?",
   options:["Kataklarni birlashtirish","Ma’lumotlarni tahlil qilish","Rasm joylash","Matn yozish"],
   answer:"Ma’lumotlarni tahlil qilish" //43-b
  },
  {question:"Excelda qatordan ustunga o‘tkazish qanday amalga oshiriladi?",
   options:["Копировать → Транспонировать","Вставить рисунок","Удалить строку","Центрировать"],
   answer:"Копировать → Транспонировать" //44-a
  },
  {question:"Matnni qiyoslash uchun qaysi funksiyadan foydalaniladi?",
   options:["MATCH","TEXT","EXACT","VALUE"],
   answer:"EXACT" //45-c
  },
  {question:"ROUND funksiyasi nima qiladi?",
   options:["Butun sonni chiqaradi","Sonni yaxlitlaydi","Sonlarni sanaydi","Sonlarni kamaytiradi"],
   answer:"Sonni yaxlitlaydi" //46-b
  },
  {question:"Excelda shartli formatlash qayerda joylashgan?",
   options:["Главная > Условное форматирование","Вставка > Формат","Вид > Стили","Файл > Параметры"],
   answer:"Главная > Условное форматирование" //47-a
  },
  {question:"Ctrl + Shift + L bu qanday amal?",
   options:["Avtomatik filtr qo‘yadi","Hujjatni yopadi","Katakni tozalaydi","Diagramma chizadi"],
   answer:"Avtomatik filtr qo‘yadi" //48-a
  },
  {question:"SUMIF funksiyasi nima uchun ishlatiladi?",
   options:["Shart asosida yig‘indini hisoblash","Maksimal qiymatni topish","O‘rtacha qiymatni topish","Katakni sanash"],
   answer:"Shart asosida yig‘indini hisoblash" //49-a
  },
  {question:"Excelda avtomatik to‘ldirish nima uchun ishlatiladi?",
   options:["Formulani kiritish","Bir xil yoki ketma-ket qiymatlarni tez yozish","Faylni saqlash","Jadvalni o‘chirish"],
   answer:"Bir xil yoki ketma-ket qiymatlarni tez yozish" //50-b
  }
];

