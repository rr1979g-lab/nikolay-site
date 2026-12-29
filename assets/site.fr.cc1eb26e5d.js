/* not inside other sites' frames (clickjacking) */
(function(){try{if(window.top===window.self)return;}catch(e){}try{window.top.location.replace(window.location.href);}catch(e){}document.documentElement.style.display='none';})();
const PATH_POSTS={"en": [["How to stop overthinking and break the thought loop", "/en/blog/how-to-stop-overthinking/"], ["How to make a hard decision when your head and heart disagree", "/en/blog/how-to-make-a-hard-decision/"], ["Breathing exercises for calm: 4 simple techniques", "/en/blog/breathing-exercises-for-calm/"]], "ru": [["Мысли по кругу: как остановить мысленную жвачку", "/ru/blog/kak-perestat-dumat-po-krugu/"], ["Как принять трудное решение, когда голова и сердце спорят", "/ru/blog/kak-prinyat-trudnoe-reshenie/"], ["Дыхательные практики для спокойствия: 4 простые техники", "/ru/blog/dyhatelnye-praktiki-dlya-spokojstviya/"]], "uk": [["Думки по колу: як зупинити мисленнєву жуйку", "/uk/blog/how-to-stop-overthinking/"], ["Як ухвалити складне рішення, коли голова і серце сперечаються", "/uk/blog/how-to-make-a-hard-decision/"], ["Дихальні практики для спокою: 4 прості техніки", "/uk/blog/breathing-exercises-for-calm/"]], "ar": [["كيف تتوقف عن التفكير الزائد وتخرج من دائرة الأفكار", "/ar/blog/how-to-stop-overthinking/"], ["كيف تتخذ قرارًا صعبًا حين يختلف عقلك وقلبك", "/ar/blog/how-to-make-a-hard-decision/"], ["تمارين التنفس للهدوء: 4 تقنيات بسيطة", "/ar/blog/breathing-exercises-for-calm/"]], "zh": [["如何停止过度思考，跳出思维循环", "/zh/blog/how-to-stop-overthinking/"], ["理智与内心意见不一时，如何做出艰难的决定", "/zh/blog/how-to-make-a-hard-decision/"], ["平静呼吸练习：4 种简单的技巧", "/zh/blog/breathing-exercises-for-calm/"]], "fr": [["Comment arrêter de ruminer et sortir de la boucle des pensées", "/fr/blog/how-to-stop-overthinking/"], ["Comment prendre une décision difficile quand la tête et le cœur ne sont pas d’accord", "/fr/blog/how-to-make-a-hard-decision/"], ["Exercices de respiration pour se calmer : 4 techniques simples", "/fr/blog/breathing-exercises-for-calm/"]], "de": [["Grübeln stoppen: So steigen Sie aus dem Gedankenkarussell aus", "/de/blog/how-to-stop-overthinking/"], ["Wie Sie eine schwierige Entscheidung treffen, wenn Kopf und Herz uneins sind", "/de/blog/how-to-make-a-hard-decision/"], ["Atemübungen zur Beruhigung: 4 einfache Techniken", "/de/blog/breathing-exercises-for-calm/"]], "he": [["איך להפסיק לחשוב יותר מדי ולצאת ממעגל המחשבות", "/he/blog/how-to-stop-overthinking/"], ["איך לקבל החלטה קשה כשהראש והלב לא מסכימים", "/he/blog/how-to-make-a-hard-decision/"], ["תרגילי נשימה להרגעה: 4 טכניקות פשוטות", "/he/blog/breathing-exercises-for-calm/"]], "hi": [["ज़्यादा सोचना कैसे बंद करें और विचारों के चक्र से कैसे निकलें", "/hi/blog/how-to-stop-overthinking/"], ["जब दिमाग और दिल सहमत न हों, तब मुश्किल फ़ैसला कैसे लें", "/hi/blog/how-to-make-a-hard-decision/"], ["शांति के लिए श्वास व्यायाम: 4 सरल तकनीकें", "/hi/blog/breathing-exercises-for-calm/"]], "id": [["Cara berhenti overthinking dan keluar dari pikiran yang berputar-putar", "/id/blog/how-to-stop-overthinking/"], ["Cara mengambil keputusan sulit saat logika dan hati tidak sejalan", "/id/blog/how-to-make-a-hard-decision/"], ["Latihan pernapasan untuk tenang: 4 teknik sederhana", "/id/blog/breathing-exercises-for-calm/"]], "it": [["Come smettere di rimuginare e uscire dal circolo dei pensieri", "/it/blog/how-to-stop-overthinking/"], ["Come prendere una decisione difficile quando testa e cuore non vanno d’accordo", "/it/blog/how-to-make-a-hard-decision/"], ["Esercizi di respirazione per calmarsi: 4 tecniche semplici", "/it/blog/breathing-exercises-for-calm/"]], "ja": [["考えすぎをやめて、思考のループから抜け出す方法", "/ja/blog/how-to-stop-overthinking/"], ["頭と心が食い違うとき、難しい決断をするには", "/ja/blog/how-to-make-a-hard-decision/"], ["心を落ち着ける呼吸法：簡単な4つのテクニック", "/ja/blog/breathing-exercises-for-calm/"]], "ko": [["생각이 너무 많을 때 멈추고 생각의 고리에서 벗어나는 법", "/ko/blog/how-to-stop-overthinking/"], ["머리와 마음이 엇갈릴 때 어려운 결정을 내리는 법", "/ko/blog/how-to-make-a-hard-decision/"], ["마음을 가라앉히는 호흡법: 간단한 4가지 기법", "/ko/blog/breathing-exercises-for-calm/"]], "pt": [["Como parar de pensar demais e sair do ciclo de pensamentos", "/pt/blog/how-to-stop-overthinking/"], ["Como tomar uma decisão difícil quando a razão e o coração discordam", "/pt/blog/how-to-make-a-hard-decision/"], ["Exercícios de respiração para acalmar: 4 técnicas simples", "/pt/blog/breathing-exercises-for-calm/"]], "es": [["Cómo dejar de sobrepensar y salir del bucle de pensamientos", "/es/blog/how-to-stop-overthinking/"], ["Cómo tomar una decisión difícil cuando la cabeza y el corazón no están de acuerdo", "/es/blog/how-to-make-a-hard-decision/"], ["Ejercicios de respiración para calmarte: 4 técnicas sencillas", "/es/blog/breathing-exercises-for-calm/"]], "tr": [["Fazla düşünmeyi bırakmak ve düşünce döngüsünü kırmak", "/tr/blog/how-to-stop-overthinking/"], ["Aklınız ve kalbiniz anlaşamadığında zor bir karar nasıl verilir", "/tr/blog/how-to-make-a-hard-decision/"], ["Sakinleşmek için nefes egzersizleri: 4 basit teknik", "/tr/blog/breathing-exercises-for-calm/"]], "bn": [["অতিরিক্ত চিন্তা বন্ধ করে চিন্তার চক্র ভাঙার উপায়", "/bn/blog/how-to-stop-overthinking/"], ["মাথা আর মন একমত না হলে কঠিন সিদ্ধান্ত কীভাবে নেবেন", "/bn/blog/how-to-make-a-hard-decision/"], ["শান্ত হতে শ্বাসের ব্যায়াম: ৪টি সহজ কৌশল", "/bn/blog/breathing-exercises-for-calm/"]], "mr": [["जास्त विचार करणे थांबवून विचारचक्र कसे तोडावे", "/mr/blog/how-to-stop-overthinking/"], ["बुद्धी आणि मन एकमत नसताना कठीण निर्णय कसा घ्यावा", "/mr/blog/how-to-make-a-hard-decision/"], ["शांततेसाठी श्वासाचे व्यायाम: ४ सोपी तंत्रे", "/mr/blog/breathing-exercises-for-calm/"]], "te": [["అతిగా ఆలోచించడం ఆపి, ఆలోచనల చక్రాన్ని ఎలా ఛేదించాలి", "/te/blog/how-to-stop-overthinking/"], ["బుద్ధి, మనసు ఏకీభవించనప్పుడు కష్టమైన నిర్ణయం ఎలా తీసుకోవాలి", "/te/blog/how-to-make-a-hard-decision/"], ["ప్రశాంతత కోసం శ్వాస వ్యాయామాలు: 4 సులభమైన పద్ధతులు", "/te/blog/breathing-exercises-for-calm/"]], "ta": [["அதிகமாக யோசிப்பதை நிறுத்தி எண்ணச் சுழலை உடைப்பது எப்படி", "/ta/blog/how-to-stop-overthinking/"], ["அறிவும் மனமும் ஒத்துப்போகாதபோது கடினமான முடிவை எப்படி எடுப்பது", "/ta/blog/how-to-make-a-hard-decision/"], ["அமைதிக்கான மூச்சுப் பயிற்சிகள்: 4 எளிய நுட்பங்கள்", "/ta/blog/breathing-exercises-for-calm/"]]};

/* SEO build: language comes from the path (/ru/, /en/ ...); app and book pages live at /<lang>/apps|books/<slug>/ */
const PATH_LANG=(location.pathname.match(/^\/([a-z]{2})(?:\/|$)/)||[])[1]||"";
const __T0=document.title;
const BOOK_SLUGS_RU=["mysli-po-krugu", "a-chto-esli-vse-budet-horosho", "sudba-po-zakazu", "kod-intuicii", "pravilnyj-vybor", "minus-25-kg", "otkrojsya-svoim-mechtam", "anatomiya-pribylnogo-magazina"];
const APP_SLUGS=["intuition-trainer", "moment-now", "breath-prana-moment", "head-heart", "phone-detox", "perennial", "affirmation", "figure-out-why", "free-again", "pill-reminder", "parent-lock", "ferment-lab", "fridge", "life-compass", "frame-ai", "soul-code"];
const MORE_TXT={"en": "Learn more", "ru": "Подробнее", "uk": "Докладніше", "ar": "اعرف المزيد", "zh": "了解更多", "fr": "En savoir plus", "de": "Mehr erfahren", "he": "קראו עוד", "hi": "और जानें", "id": "Selengkapnya", "it": "Scopri di più", "ja": "詳しく見る", "ko": "자세히 보기", "pt": "Saiba mais", "es": "Saber más", "tr": "Daha fazla bilgi", "bn": "আরও জানুন", "mr": "अधिक जाणून घ्या", "te": "మరింత తెలుసుకోండి", "ta": "மேலும் அறிய"};
const PAGE_LANGS=["en", "ru", "uk", "ar", "zh", "fr", "de", "he", "hi", "id", "it", "ja", "ko", "pt", "es", "tr", "bn", "mr", "te", "ta"];
function pl(){ const l=PATH_LANG||lang; return PAGE_LANGS.indexOf(l)>=0?l:"en"; }
function bookHref(i){ const l=pl(); return "/"+l+"/books/"+(l==="ru"?BOOK_SLUGS_RU[i]:SLUGS[i])+"/"; }
function appHref(i){ return "/"+pl()+"/apps/"+APP_SLUGS[i]+"/"; }
function goLang(){ if(PATH_LANG && lang!==PATH_LANG){ location.href="/"+lang+"/"+location.hash; return true; } return false; }

const T = {
  ru:{
    nav_books:"Книги",nav_apps:"Приложения",nav_courses:"Курсы",nav_about:"Об авторе",nav_contact:"Контакты",
    hero_eyebrow:"Книги • Приложения • Курсы",
    hero_title:"Меняйте свою жизнь — шаг за шагом",
    hero_lead:"Откройте для себя книги, мобильные приложения и практические программы, которые помогают лучше понимать себя, развивать интуицию, освобождаться от навязчивых мыслей, формировать полезные привычки и жить осознанно.",
    hero_small:"Маленькие ежедневные действия способны привести к большим переменам.",
    cta_books:"Исследовать книги",cta_apps:"Скачать приложения",cta_courses:"Открыть курсы",
    sig:"ПЕРВЫЙ СИГНАЛ",
    books_eyebrow:"Мои книги",books_title:"Книги, которые меняют мышление",
    books_lead:"Книги для тех, кто хочет изменить мышление, научиться доверять себе и создавать более спокойную, осознанную жизнь.",
    more_book:"Подробнее о книге",en_version:"Английская версия",
    apps_eyebrow:"Мои мобильные приложения",apps_title:"Практические инструменты для повседневной жизни",
    apps_lead:"Каждое приложение создано с определённой целью: помочь человеку сделать полезное действие проще, доступнее и удобнее.",
    gp:"Google Play",learn:"Узнать больше",soon:"Скоро",buy:"Купить на",litres:"Литрес",beta:"Присоединиться к тестированию",
    courses_eyebrow:"Курсы и практические программы",courses_title:"Не просто знания — ежедневная практика",
    courses_lead:"Здесь собраны программы для самостоятельного развития, основанные на темах моих книг и приложений.",
    courses_note:"Статус программ и возможность записи указываются отдельно после подтверждения их готовности.",
    status_soon:"Скоро",with_book:"По книге",with_app:"Вместе с приложением",program:"Программа",days30:"30 дней",
    about_eyebrow:"Об авторе",about_name:"Николай Щербаков",about_role:"Автор книг и разработчик мобильных приложений для личного развития.",
    about_p1:"Я создаю книги, приложения и практические инструменты, которые помогают людям лучше понимать себя, развивать осознанность, формировать полезные привычки и находить собственные ответы.",
    about_p2:"Мой подход основан на простой идее: изменения начинаются не с больших обещаний, а с небольших действий, которые мы повторяем каждый день.",
    about_p3:"Я стремлюсь делать сложные темы понятными, а полезные практики — доступными каждому.",
    about_phil:"Моя философия",
    quotes:["«Не проживайте плохое будущее заранее».","«Мысль не нужно побеждать. Её можно не продолжать».","«Перестаньте решать завтра сегодня»."],
    free_eyebrow:"Бесплатные материалы",free_title:"Практики и новости в Telegram",
    free_lead:"Получайте полезные упражнения, короткие практики и новости о новых книгах и приложениях.",
    free:["Практики развития интуиции","Упражнения для возвращения внимания","Советы по формированию привычек","Дыхательные практики","Новые книги и программы"],
    tg1:"Telegram-канал",tg2:"Telegram «Мысли по кругу»",join:"Присоединиться →",
    contact_eyebrow:"Контакты",contact_title:"Напишите мне",
    contact_lead:"Есть вопросы, предложения о сотрудничестве или идеи для новых проектов? Свяжитесь со мной через контактную форму.",
    f_name:"Имя",f_msg:"Сообщение",f_send:"Отправить сообщение",
    f_err:"Заполните имя, корректный email и сообщение.",
    f_ok:"Сообщение подготовлено. Скопируйте его и отправьте мне в Telegram — так я отвечу быстрее всего.",
    copy_btn:"Скопировать текст",copied:"Скопировано",open_tg:"Открыть Telegram",
    privacy:"Политика конфиденциальности",terms:"Условия использования",
    copy:"© 2026 Nikolay Shcherbakov. Все права защищены.",
    disc:"Материалы сайта предназначены для образования и саморазвития и не заменяют медицинскую или психологическую помощь.",
    legal_body:"Полный текст документа будет опубликован здесь. По вопросам обработки данных пишите через форму контактов или в Telegram.",
    close:"Закрыть"
  },
  en:{
    nav_books:"Books",nav_apps:"Apps",nav_courses:"Courses",nav_about:"About",nav_contact:"Contact",
    hero_eyebrow:"Books • Apps • Courses",
    hero_title:"Change your life, one step at a time",
    hero_lead:"Discover books, mobile apps and practical programs that help you understand yourself, develop intuition, break free from intrusive thoughts, build healthy habits and live mindfully.",
    hero_small:"Small daily actions can lead to big changes.",
    cta_books:"Explore books",cta_apps:"Get the apps",cta_courses:"See courses",
    sig:"FIRST SIGNAL",
    books_eyebrow:"My books",books_title:"Books that change how you think",
    books_lead:"For those who want to change their thinking, learn to trust themselves and build a calmer, more mindful life.",
    more_book:"About the book",en_version:"English edition",
    apps_eyebrow:"My mobile apps",apps_title:"Practical tools for everyday life",
    apps_lead:"Each app has one purpose: to make a helpful action simpler, more accessible and easier to do.",
    gp:"Google Play",learn:"Learn more",soon:"Coming soon",buy:"Buy on",litres:"Litres",beta:"Join the beta",
    courses_eyebrow:"Courses and practical programs",courses_title:"Not just knowledge — daily practice",
    courses_lead:"Self-development programs based on the themes of my books and apps.",
    courses_note:"Program status and enrollment will be announced once each program is ready.",
    status_soon:"Coming soon",with_book:"Based on the book",with_app:"Pairs with the app",program:"Program",days30:"30 days",
    about_eyebrow:"About the author",about_name:"Nikolay Shcherbakov",about_role:"Author and developer of mobile apps for personal growth.",
    about_p1:"I create books, apps and practical tools that help people understand themselves better, develop mindfulness, build healthy habits and find their own answers.",
    about_p2:"My approach rests on a simple idea: change starts not with big promises but with small actions we repeat every day.",
    about_p3:"I aim to make complex topics clear and useful practices available to everyone.",
    about_phil:"My philosophy",
    quotes:["“Don’t live a bad future in advance.”","“A thought doesn’t need to be defeated. You can simply not continue it.”","“Stop solving tomorrow today.”"],
    free_eyebrow:"Free materials",free_title:"Practices and news on Telegram",
    free_lead:"Get helpful exercises, short practices and news about new books and apps.",
    free:["Intuition practices","Exercises to bring attention back","Habit-building tips","Breathing practices","New books and programs"],
    tg1:"Telegram channel",tg2:"Telegram “Thoughts in Circles”",join:"Join →",
    contact_eyebrow:"Contact",contact_title:"Get in touch",
    contact_lead:"Questions, partnership offers or ideas for new projects? Reach me through the contact form.",
    f_name:"Name",f_msg:"Message",f_send:"Send message",
    f_err:"Please fill in your name, a valid email and a message.",
    f_ok:"Your message is ready. Copy it and send it to me on Telegram — that’s the fastest way to get a reply.",
    copy_btn:"Copy text",copied:"Copied",open_tg:"Open Telegram",
    privacy:"Privacy Policy",terms:"Terms of Use",
    copy:"© 2026 Nikolay Shcherbakov. All rights reserved.",
    disc:"The materials on this site are for education and self-development and do not replace medical or psychological care.",
    legal_body:"The full text of this document will be published here. For data questions, use the contact form or Telegram.",
    close:"Close"
  }
};

const IMG = {"b0": "/img/435c8428bf.webp", "b1": "/img/ecfd016b5b.webp", "b2": "/img/bbc04fbfa0.webp", "b3": "/img/d883762388.webp", "a0": "/img/89f6b86143.webp", "a1": "/img/e46ac4704c.webp", "a2": "/img/9a5fa0c869.webp", "a3": "/img/8c85850a0f.webp", "a4": "/img/c2b0ef5669.webp", "a5": "/img/55c20313b2.webp", "a6": "/img/5f4ea98c89.webp", "a8": "/img/8badfbc4b2.webp", "a9": "/img/4e5d0e1a90.webp", "a10": "/img/f51bdf82bd.webp"};
const LINKS = {"b0": ["https://a.co/d/00wHJlcQ", "Amazon"], "b1": ["https://a.co/d/0cz6YLfF", "Amazon"], "b2": ["https://www.litres.ru/74262924/", "Литрес"], "b3": ["https://www.litres.ru/74229332/", "Литрес"], "a0": "https://play.google.com/store/apps/details?id=com.nikolay.intuitiontrainer", "a1": "https://play.google.com/store/apps/details?id=com.nikolay.momentanchor", "a2": "https://play.google.com/store/apps/details?id=com.nikolay.breathpranamoment", "a3": "https://play.google.com/store/apps/details?id=com.nikolay.shouldi", "a4": "https://play.google.com/store/apps/details?id=com.nikolay.phonedetox", "a5": "https://play.google.com/store/apps/details?id=com.nikolay.perennial", "a6": "https://play.google.com/store/apps/details?id=com.nikolay.affirm", "a8": "https://play.google.com/store/apps/details?id=com.nikolay.freeagain", "a9": "https://play.google.com/store/apps/details?id=com.nikolay.pillreminder", "a10": "https://play.google.com/store/apps/details?id=com.nikolay.parentlock"};
const BOOKS = [
  {c:"#2C4A6B",ru:{t:"Мысли по кругу",s:"Как выйти из круга навязчивых мыслей, не споря с собой",d:["Практическое руководство для людей, которые устали от постоянного анализа, сомнений и повторяющихся мыслей.","Вы узнаете, как перестать бесконечно искать ответы, уменьшить вовлечённость в тревожные размышления и возвращать внимание к настоящему.","Внутри — практические упражнения и 30-дневная программа."],q:"«Мысль не нужно побеждать. Её можно не продолжать»."},
    en:{t:"Thoughts in Circles",s:"How to step out of the loop of intrusive thoughts without arguing with yourself",d:["A practical guide for people tired of constant analysis, doubt and repetitive thoughts.","Learn to stop endlessly searching for answers, reduce your involvement in anxious rumination and bring attention back to the present.","Includes practical exercises and a 30-day program."],q:"“A thought doesn’t need to be defeated. You can simply not continue it.”"},enT:"Thoughts in Circles"},
  {c:"#B8643A",ru:{t:"А что, если всё будет хорошо?",s:"Новый взгляд на будущее",d:["Мы часто представляем худшие сценарии, хотя они могут никогда не произойти.","Эта книга помогает изменить привычный способ думать о будущем, перестать заранее проживать неприятности и научиться замечать хорошие возможности."],q:"«Не платите сегодняшним днём за будущее, которого ещё нет»."},
    en:{t:"What If Everything Turns Out Well?",s:"A new way to look at the future",d:["We often imagine worst-case scenarios that may never happen.","This book helps you change how you think about the future, stop living through troubles in advance and start noticing good possibilities."],q:"“Don’t pay with today for a future that doesn’t exist yet.”"},enT:"What If Everything Turns Out Well?"},
  {c:"#5B4A7A",ru:{t:"Судьба по заказу",s:"Метод аффирмаций, который изменил мою жизнь",d:["Книга о силе ежедневных установок, внимании к своим целям и сознательном формировании привычек мышления.","Внутри — объяснения, личный опыт, практические задания и 30-дневная программа работы с аффирмациями."]},
    en:{t:"Destiny by Design",s:"The affirmation method that changed my life",d:["A book about the power of daily intentions, attention to your goals and consciously shaping your thinking habits.","Inside: explanations, personal experience, practical tasks and a 30-day affirmation program."]}},
  {c:"#2F6B5E",ru:{t:"Код интуиции",s:"Как научиться замечать внутренние сигналы, отличать первое ощущение от последующих сомнений и развивать доверие к себе.",d:["Книга о практическом развитии интуиции через наблюдение, упражнения и личный опыт."]},
    en:{t:"The Intuition Code",s:"How to notice inner signals, tell the first sense apart from the doubts that follow, and build self-trust.",d:["A book on developing intuition in practice through observation, exercises and personal experience."]}},
  {c:"#7A3B46",ru:{t:"Правильный выбор",s:"Как принимать решения, когда разум и чувства предлагают разные ответы.",d:["Практический подход к анализу вариантов, пониманию собственных желаний и преодолению нерешительности."]},
    en:{t:"The Right Choice",s:"How to decide when your mind and your feelings give different answers.",d:["A practical approach to weighing options, understanding what you really want and overcoming indecision."]}},
  {c:"#3D5560",ru:{t:"Распознай первый сигнал",s:"Книга о первом интуитивном отклике, который часто появляется раньше длительных размышлений.",d:["Упражнения и наблюдения помогают лучше замечать собственные реакции и осознанно использовать их при принятии решений."]},
    en:{t:"Recognize the First Signal",s:"A book about the first intuitive response that often comes before long deliberation.",d:["Exercises and observations help you notice your own reactions and use them consciously when making decisions."]}}
];

const APPS = [
  {k:"IT",c:"#2F6B5E",n:"Intuition Trainer: Psychic ESP",ru:["Тренажёр интуиции","Тренируйте интуитивное восприятие с помощью коротких интерактивных упражнений. Учитесь замечать первый сигнал, проверять свои ощущения и отслеживать прогресс."],en:["Intuition trainer","Train intuitive perception with short interactive exercises. Learn to notice the first signal, check your sense and track your progress."]},
  {k:"MN",c:"#2C577F",n:"Moment Now: Mindfulness Bell",ru:["Момент сейчас","Практики возвращения внимания в настоящий момент. Помогают сделать паузу, выйти из потока размышлений и сосредоточиться на том, что происходит сейчас."],en:["The present moment","Practices that bring attention back to the present. They help you pause, step out of the stream of thoughts and focus on what is happening now."]},
  {k:"BP",c:"#3E7A8C",n:"Breathing Exercises – Prana",ru:["Дыхательные практики","Дыхательные техники, настраиваемые сессии, голосовые подсказки и статистика прогресса. Box Breathing, 4-7-8, Equal Breathing, Coherent Breathing и другие — плюс собственные упражнения."],en:["Breathing practices","Breathing techniques, custom sessions, voice guidance and progress stats. Box Breathing, 4-7-8, Equal Breathing, Coherent Breathing and more — plus your own exercises."],tags:["Box","4-7-8","Equal","Coherent"]},
  {k:"H&H",c:"#7A3B46",n:"Decision Maker: Head & Heart",ru:["Помощник в принятии решений","Когда трудно сделать выбор, приложение помогает рассмотреть ситуацию с разных сторон. Ответьте на несколько вопросов, сравните аргументы и определите следующий шаг."],en:["Decision helper","When a choice is hard, the app helps you look at the situation from different sides. Answer a few questions, compare arguments and find your next step."]},
  {k:"PD",c:"#4A5866",n:"Phone Detox: Block Apps, Focus",ru:["Цифровой баланс","Уменьшайте отвлечения на телефон, выделяйте время для важных дел и отслеживайте время, которое удалось освободить."],en:["Digital balance","Cut down phone distractions, set aside time for what matters and track the time you’ve freed up."]},
  {k:"PE",c:"#4F7A3A",n:"Habit Tracker: Quit Bad Habits",ru:["Трекер привычек","Создавайте полезные привычки, отмечайте ежедневный прогресс, наблюдайте за достижениями и сохраняйте последовательность."],en:["Habit tracker","Build healthy habits, mark daily progress, watch your achievements and stay consistent."]},
  {k:"AF",c:"#5B4A7A",n:"Daily Affirmations: Positive",ru:["Ежедневные аффирмации","Позитивные установки и тематические практики для развития уверенности, мотивации и осознанного отношения к своим целям."],en:["Daily affirmations","Positive statements and themed practices for confidence, motivation and a mindful approach to your goals."]},
  {k:"WHY",c:"#8A6A2E",n:"Why? AI Contract Checker",ru:["Понятные анализы", "Не понимаете результаты анализов? Получайте понятные объяснения с помощью ИИ и лучше ориентируйтесь в вопросах своего здоровья."],en:["Lab results explained", "Don't understand your lab results? Get clear explanations with AI and find your way in health questions with more confidence."]},
  {k:"FA",c:"#B8643A",n:"FreeAgain: Quit Vape & Smoking",ru:["Возвращение свободы","Приложение, посвящённое формированию более осознанных привычек и возвращению контроля над повседневными действиями."],en:["Freedom regained","An app for building more mindful habits and regaining control over everyday actions."]},
  {k:"PR",c:"#3D5560",n:"Vovremya: Daily Reminders App",ru:["Напоминания о лекарствах", "Забываете принимать витамины и лекарства? Получайте своевременные напоминания и заботьтесь о себе."],en:["Medicine reminders", "Forget to take vitamins and medicines? Get timely reminders and take care of yourself."]},
  {k:"PL",c:"#2C4A6B",n:"Parent Lock: Parental Control",ru:["Родительский контроль","Помогает родителям устанавливать правила использования телефона ребёнком, настраивать разрешённые приложения и время отдыха."],en:["Parental control","Helps parents set rules for a child’s phone use, choose allowed apps and set rest time."]}
];

const COURSES = [
  {d30:true,book:0,ru:["Свобода от навязчивых мыслей","Учитесь замечать повторяющиеся мысли, уменьшать вовлечённость в бесконечный анализ и возвращаться к повседневным действиям."],en:["Freedom from Intrusive Thoughts","Learn to notice repetitive thoughts, reduce involvement in endless analysis and return to everyday actions."]},
  {d30:true,book:2,ru:["Сила аффирмаций","Создавайте личные аффирмации, практикуйте их ежедневно и наблюдайте за изменениями в привычках мышления."],en:["The Power of Affirmations","Create personal affirmations, practice them daily and watch your thinking habits change."]},
  {app:0,ru:["Развитие интуиции","Практические упражнения для тренировки первого сигнала, внимания и осознанного выбора."],en:["Developing Intuition","Practical exercises to train the first signal, attention and conscious choice."]},
  {app:2,ru:["Осознанное дыхание","Знакомство с дыхательными техниками, регулярными короткими практиками и индивидуальным ритмом занятий."],en:["Mindful Breathing","An introduction to breathing techniques, regular short practices and your own pace."]},
  {app:1,ru:["Жизнь в настоящем моменте","Практики внимания, осознанных пауз и возвращения к текущим действиям."],en:["Living in the Present Moment","Practices of attention, mindful pauses and returning to what you are doing."]},
  {app:3,ru:["Искусство принимать решения","Программа для тех, кто хочет меньше сомневаться, лучше понимать собственные приоритеты и принимать более взвешенные решения."],en:["The Art of Decision-Making","For those who want to doubt less, understand their priorities and make more balanced decisions."]}
];

BOOKS.forEach((b,i)=>{ b.img=IMG["b"+i]; const l=LINKS["b"+i]; if(l){b.url=l[0]; b.store=l[1];} });
APPS.forEach((a,i)=>{ a.img=IMG["a"+i]; a.url=LINKS["a"+i]; });

Object.assign(T.ru,{
  brand_sub:"Книги • Приложения • Курсы",nav_home:"Главная",nav_me:"Обо мне",nav_books_h:"Мои книги",apps_h:"Мои приложения",courses_h:"Практические курсы",
  h1a:"Меняйте свою ",h1b:"жизнь",h1c:" — шаг за ",h1d:"шагом",
  hero_lead2:"Книги, приложения и практические программы, которые помогают лучше понимать себя, развивать интуицию, освобождаться от навязчивых мыслей, формировать полезные привычки и жить осознанно.",
  courses_lead2:"Пошаговые программы для спокойствия, осознанности и развития интуиции.",
  apps_hint:"Нажмите на иконку, чтобы прочитать о приложении и скачать его в Google Play.",
  benefits:["Спокойствие и ясность","Развитие интуиции","Выход из круга навязчивых мыслей","Полезные привычки","Больше энергии и осознанности"]
});
Object.assign(T.en,{
  brand_sub:"Books • Apps • Courses",nav_home:"Home",nav_me:"About me",nav_books_h:"My books",apps_h:"My apps",courses_h:"Practical courses",
  h1a:"Change your ",h1b:"life",h1c:", one step at a ",h1d:"time",
  hero_lead2:"Books, apps and practical programs that help you understand yourself, develop intuition, break free from intrusive thoughts, build healthy habits and live mindfully.",
  courses_lead2:"Step-by-step programs for calm, mindfulness and intuition.",
  apps_hint:"Tap an icon to read about the app and download it from Google Play.",
  benefits:["Calm and clarity","Developing intuition","Breaking the loop of intrusive thoughts","Healthy habits","More energy and mindfulness"]
});
const BEN_ICONS=[
 '<path d="M24 9c4 4 5 11 0 19-5-8-4-15 0-19z"/><path d="M24 28c-4-6-9-8-15-8 1 7 7 10 15 8z"/><path d="M24 28c4-6 9-8 15-8-1 7-7 10-15 8z"/><path d="M10 33c6 3 22 3 28 0"/>',
 '<circle cx="24" cy="24" r="16"/><path d="M30 18l-4 8-8 4 4-8z"/><path d="M24 6v3M24 39v3M6 24h3M39 24h3"/>',
 '<path d="M38 20a15 15 0 0 0-27-5"/><path d="M10 9v6h6"/><path d="M10 28a15 15 0 0 0 27 5"/><path d="M38 39v-6h-6"/>',
 '<path d="M10 38V28M20 38V22M30 38V16M40 38V10"/><path d="M28 10h8v8" />',
 '<path d="M24 39S8 29 8 18a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 11-16 21-16 21z"/>'
];

BOOKS[1].urlRu="https://www.litres.ru/74485039/"; BOOKS[1].storeRu="Литрес"; BOOKS[1].imgRu="/img/de6d03d046.webp";

BOOKS.push({"c": "#8A2E1E", "img": "/img/a059a7a8e3.webp", "url": "https://www.litres.ru/74358153/", "store": "Литрес", "ru": {"t": "Минус 25 кг — и лицо без морщин!", "s": "15 лет без привычной еды. Почему я потерял 25 кг за 2 месяца.", "d": ["Честный личный опыт и разбор ошибок: без кофе, без сахара, без мучного, без мяса и без рыбы."]}, "en": {"t": "Minus 25 kg — and a Face Without Wrinkles!", "s": "15 years without my usual food. How I lost 25 kg in 2 months.", "d": ["An honest personal story with a breakdown of mistakes: no coffee, no sugar, no flour, no meat, no fish."]}});
BOOKS.push({"c": "#9A6A12", "img": "/img/cc51504deb.webp", "url": "https://www.litres.ru/74237733/", "store": "Литрес", "ru": {"t": "Откройся своим мечтам", "s": "Как интуиция помогает принимать правильные решения", "d": ["Книга, основанная на 20-летнем опыте: как прислушиваться к интуиции, доверять себе и делать выбор, который ведёт к вашим мечтам."]}, "en": {"t": "Open Yourself to Your Dreams", "s": "How intuition helps you make the right decisions", "d": ["Based on 20 years of experience: how to listen to your intuition, trust yourself and make choices that lead toward your dreams."]}}); BOOKS.push({"c": "#2E4A3A", "img": "/img/e563ab1571.webp", "url": "https://www.litres.ru/75326309/", "store": "Литрес", "ru": {"t": "Анатомия прибыльного магазина", "s": "Как увеличить продажи, сократить потери и построить эффективную команду", "d": ["Практическая система управления магазином на основе опыта работы с 41 магазином."]}, "en": {"t": "Anatomy of a Profitable Store", "s": "How to increase sales, cut losses and build an effective team", "d": ["A practical store management system based on experience with 41 stores."]}});
BOOKS[4].img="/img/4ee7f0bbb6.webp"; BOOKS[4].url="https://www.litres.ru/74333723/"; BOOKS[4].store="Литрес";
BOOKS.splice(BOOKS.findIndex(b=>b.ru.t==="Распознай первый сигнал"),1);
const BEN_IMG=["/img/61c98064da.webp", "/img/eee75808c2.webp", "/img/0f1ac38045.webp", "/img/46f614988a.webp", "/img/1b440bc74f.webp"];
const BTN_IMG={"book": "/img/785954497d.webp", "phone": "/img/197c37591f.webp", "cap": "/img/1727b67a38.webp"};
for(const k in BTN_IMG){ const el=document.getElementById("bi-"+k); if(el) el.src=BTN_IMG[k]; }
const BEN_TXT={
 "Мысли по кругу":["Научитесь выходить из круга навязчивых мыслей и возвращать внимание к настоящему.","Learn to step out of looping thoughts and bring your attention back to the present."],
 "А что, если всё будет хорошо?":["Перестаньте ждать худшего и научитесь замечать хорошие возможности.","Stop expecting the worst and start noticing good possibilities."],
 "Судьба по заказу":["Научитесь использовать аффирмации, чтобы менять мышление и двигаться к своим целям.","Learn to use affirmations to change your thinking and move toward your goals."],
 "Код интуиции":["Научитесь слышать внутренние сигналы и увереннее принимать решения.","Learn to hear your inner signals and make decisions with more confidence."],
 "Правильный выбор":["Меньше сомнений — больше уверенности в важных жизненных решениях.","Less doubt, more confidence in important life decisions."],
 "Минус 25 кг — и лицо без морщин!":["Личный опыт изменения питания, снижения веса и заботы о внешности.","A personal story of changing diet, losing weight and caring for your looks."],
 "Откройся своим мечтам":["Научитесь доверять интуиции и делать шаги навстречу своим мечтам.","Learn to trust your intuition and take steps toward your dreams."],
 "Анатомия прибыльного магазина":["Пошаговая система: продажи, потери, команда и управление магазином.", "A step-by-step system for sales, losses, team and store management."]
};
BOOKS.forEach(b=>{ const x=BEN_TXT[b.ru.t]; if(x){ b.ru.ben=x[0]; b.en.ben=x[1]; } });
APPS.push(...[{"k": "FL", "c": "#8A6A2E", "n": "FERMENT LAB: Sourdough Starter", "img": "/img/ad91a9400a.webp", "url": "https://play.google.com/store/apps/details?id=com.fermentlab.app", "ru": ["Домашняя ферментация", "Хотите ферментировать дома? Готовьте хлеб на закваске, соленья, квас и йогурт шаг за шагом."], "en": ["Home fermentation", "Want to ferment at home? Make sourdough bread, pickles, kvass and yogurt step by step."]}, {"k": "FR", "c": "#2F6B5E", "n": "My Fridge: Leftover Recipes", "img": "/img/adc1df88a7.webp", "url": "https://play.google.com/store/apps/details?id=com.nikolay.myfridge", "ru": ["Рецепты из холодильника", "Не знаете, что приготовить? Находите рецепты из того, что уже есть в холодильнике."], "en": ["Recipes from your fridge", "Don’t know what to cook? Find recipes from what’s already in your fridge."]}]);
APPS.push({"k": "LC", "c": "#1F6B45", "n": "Life Compass: Personal Growth", "img": "/img/d7c916322b.webp", "url": "https://play.google.com/store/apps/details?id=com.nikolay.lifecompass", "ru": ["Компас жизни", "Один небольшой шаг каждый день в важной сфере жизни, программы на 30 дней, карта баланса и вечерний дневник."], "en": ["Life compass", "One small step every day in an important area of life, 30-day programs, a life balance map and an evening journal."]});
APPS.push({"k": "FA", "c": "#4B2A8A", "n": "Frame AI: Video Editor & Maker", "img": "/img/bde9b69e11.webp", "url": "https://play.google.com/store/apps/details?id=com.nikolay.frameai", "ru": ["Видеоредактор с ИИ", "Видео из фото, автомонтаж, озвучка текста и автосубтитры — короткие ролики прямо на телефоне."], "en": ["AI video editor", "Photo to video, auto-edit, text to speech and auto subtitles — short videos right on your phone."]});
/* Apps still in Google Play closed testing: show "Coming soon to Google Play" instead of a download button. Remove an id when the app goes public. */
const SOON_IDS=[];
const SOON_TXT={"en": "Coming soon to Google Play", "ru": "Скоро в Google Play", "uk": "Незабаром у Google Play", "ar": "قريبًا على Google Play", "zh": "即将登陆 Google Play", "fr": "Bientôt sur Google Play", "de": "Bald bei Google Play", "he": "בקרוב ב-Google Play", "hi": "जल्द ही Google Play पर", "id": "Segera hadir di Google Play", "it": "Presto su Google Play", "ja": "まもなく Google Play で公開", "ko": "곧 Google Play 출시", "pt": "Em breve no Google Play", "es": "Próximamente en Google Play", "tr": "Yakında Google Play'de", "bn": "শীঘ্রই Google Play-তে", "mr": "लवकरच Google Play वर", "te": "త్వరలో Google Play లో", "ta": "விரைவில் Google Play-இல்"};
const COURSE_SOON_H={"en": "In the works", "ru": "В работе", "uk": "У роботі", "ar": "قيد الإعداد", "zh": "筹备中", "fr": "En préparation", "de": "In Vorbereitung", "he": "בהכנה", "hi": "तैयारी में", "id": "Sedang disiapkan", "it": "In preparazione", "ja": "準備中", "ko": "준비 중", "pt": "Em preparação", "es": "En preparación", "tr": "Hazırlanıyor", "bn": "প্রস্তুতি চলছে", "mr": "तयारी सुरू आहे", "te": "సిద్ధమవుతోంది", "ta": "தயாராகிறது"};
const HEALTH_NOTE={"en": "Personal experience of the author, not medical advice.", "ru": "Личный опыт автора, не медицинская рекомендация.", "uk": "Особистий досвід автора, не медична рекомендація.", "ar": "تجربة شخصية للمؤلف، وليست نصيحة طبية.", "zh": "作者的个人经历，并非医疗建议。", "fr": "Expérience personnelle de l'auteur, pas un avis médical.", "de": "Persönliche Erfahrung des Autors, keine medizinische Empfehlung.", "he": "ניסיון אישי של המחבר, לא המלצה רפואית.", "hi": "लेखक का निजी अनुभव, चिकित्सकीय सलाह नहीं।", "id": "Pengalaman pribadi penulis, bukan saran medis.", "it": "Esperienza personale dell'autore, non un consiglio medico.", "ja": "著者の個人的な体験であり、医学的な助言ではありません。", "ko": "저자의 개인적인 경험이며 의학적 조언이 아닙니다.", "pt": "Experiência pessoal do autor, não é recomendação médica.", "es": "Experiencia personal del autor, no es un consejo médico.", "tr": "Yazarın kişisel deneyimidir, tıbbi tavsiye değildir.", "bn": "লেখকের ব্যক্তিগত অভিজ্ঞতা, চিকিৎসা পরামর্শ নয়।", "mr": "लेखकाचा वैयक्तिक अनुभव, वैद्यकीय सल्ला नाही.", "te": "రచయిత వ్యక్తిగత అనుభవం, వైద్య సలహా కాదు.", "ta": "ஆசிரியரின் தனிப்பட்ட அனுபவம், மருத்துவ ஆலோசனை அல்ல."};
const LITRES_SALE={"until": "2027-01-01T00:00:00+02:00", "pct": 30, "items": [[4, "2026-12-03", "2026-12-09"], [2, "2026-12-03", "2026-12-09"], [6, "2026-12-04", "2026-12-10"], [1, "2026-12-07", "2026-12-13"], [5, "2026-12-07", "2026-12-13"], [3, "2026-12-24", "2026-12-30"]], "img": {"ru": "/img/promo/litres-sale-2026b-ru", "en": "/img/promo/litres-sale-2026b-en"}, "alt": {"ru": "Новогодняя распродажа на Литрес: −30% на мои книги в декабре", "en": "Holiday sale on Litres: 30% off my books in December"}, "t": {"ru": ["Электронные книги на русском языке. Нажмите на книгу, чтобы открыть её на Литрес.", "Сейчас −30%", "Скоро", "Скидка закончилась"], "uk": ["Електронні книги російською мовою. Натисніть на книгу, щоб відкрити її на Litres.", "Зараз −30%", "Незабаром", "Знижка закінчилась"], "en": ["Russian-language e-books. Tap a book to open it on Litres.", "Now −30%", "Coming soon", "Sale ended"], "ar": ["كتب إلكترونية باللغة الروسية. اضغط على الكتاب لفتحه على Litres.", "الآن −30%", "قريبًا", "انتهى الخصم"], "zh": ["俄语电子书。点击书籍即可在 Litres 打开。", "现在 −30%", "即将开始", "折扣已结束"], "fr": ["Livres numériques en russe. Touchez un livre pour l'ouvrir sur Litres.", "Maintenant −30 %", "Bientôt", "Promotion terminée"], "de": ["E-Books auf Russisch. Tippen Sie auf ein Buch, um es auf Litres zu öffnen.", "Jetzt −30 %", "Bald", "Aktion beendet"], "he": ["ספרים אלקטרוניים ברוסית. הקישו על ספר כדי לפתוח אותו ב-Litres.", "עכשיו ‎−30%", "בקרוב", "ההנחה הסתיימה"], "hi": ["रूसी भाषा की ई-बुक्स। Litres पर खोलने के लिए किताब पर टैप करें।", "अभी −30%", "जल्द", "छूट समाप्त"], "id": ["E-book berbahasa Rusia. Ketuk buku untuk membukanya di Litres.", "Sekarang −30%", "Segera", "Diskon berakhir"], "it": ["E-book in lingua russa. Tocca un libro per aprirlo su Litres.", "Ora −30%", "Presto", "Sconto terminato"], "ja": ["ロシア語の電子書籍です。本をタップすると Litres で開きます。", "今なら −30%", "まもなく", "セール終了"], "ko": ["러시아어 전자책입니다. 책을 누르면 Litres에서 열립니다.", "지금 −30%", "곧 시작", "할인 종료"], "pt": ["E-books em russo. Toque em um livro para abri-lo na Litres.", "Agora −30%", "Em breve", "Promoção encerrada"], "es": ["E-books en ruso. Toca un libro para abrirlo en Litres.", "Ahora −30 %", "Próximamente", "Oferta terminada"], "tr": ["Rusça e-kitaplar. Litres'te açmak için bir kitaba dokunun.", "Şimdi −%30", "Yakında", "İndirim bitti"], "bn": ["রুশ ভাষার ই-বুক। Litres-এ খুলতে বইটিতে ট্যাপ করুন।", "এখন −৩০%", "শীঘ্রই", "ছাড় শেষ"], "mr": ["रशियन भाषेतील ई-बुक्स. Litres वर उघडण्यासाठी पुस्तकावर टॅप करा.", "आता −30%", "लवकरच", "सूट संपली"], "te": ["రష్యన్ భాషా ఇ-బుక్స్. Litres లో తెరవడానికి పుస్తకంపై నొక్కండి.", "ఇప్పుడు −30%", "త్వరలో", "తగ్గింపు ముగిసింది"], "ta": ["ரஷ்ய மொழி மின்னூல்கள். Litres-இல் திறக்க புத்தகத்தைத் தட்டவும்.", "இப்போது −30%", "விரைவில்", "தள்ளுபடி முடிந்தது"]}};
const AMZ_SALE={"until": "2027-01-01T00:00:00+02:00", "books": [0, 1], "img": {"ru": "/img/promo/amazon-sale-2026-ru", "en": "/img/promo/amazon-sale-2026-en"}, "alt": {"ru": "Новогодняя распродажа книг на Amazon: скидки до 80%, 1–31 декабря 2026", "en": "Christmas book sale on Amazon: up to 80% off, Dec 1–31, 2026"}, "t": {"en": "English e-books on Amazon for $0.99 from December 1 to 31, 2026: “Thoughts in Circles” (instead of $4.99) and “What If Everything Turns Out Well?” (instead of $3.99).", "ru": "Электронные книги на английском на Amazon за $0,99 с 1 по 31 декабря 2026: «Thoughts in Circles» (вместо $4,99) и «What If Everything Turns Out Well?» (вместо $3,99).", "uk": "Електронні книги англійською на Amazon за $0,99 з 1 по 31 грудня 2026: «Thoughts in Circles» (замість $4,99) і «What If Everything Turns Out Well?» (замість $3,99).", "ar": "كتب إلكترونية بالإنجليزية على Amazon بسعر 0.99$ من 1 إلى 31 ديسمبر 2026: «Thoughts in Circles» (بدلًا من 4.99$) و«What If Everything Turns Out Well?» (بدلًا من 3.99$).", "zh": "2026 年 12 月 1 日至 31 日，Amazon 英文电子书仅 0.99 美元：《Thoughts in Circles》（原价 4.99 美元）和《What If Everything Turns Out Well?》（原价 3.99 美元）。", "fr": "Livres numériques en anglais sur Amazon à 0,99 $ du 1er au 31 décembre 2026 : « Thoughts in Circles » (au lieu de 4,99 $) et « What If Everything Turns Out Well? » (au lieu de 3,99 $).", "de": "Englische E-Books auf Amazon für 0,99 $ vom 1. bis 31. Dezember 2026: „Thoughts in Circles“ (statt 4,99 $) und „What If Everything Turns Out Well?“ (statt 3,99 $).", "he": "ספרים אלקטרוניים באנגלית ב-Amazon ב-0.99$ מ-1 עד 31 בדצמבר 2026: «Thoughts in Circles» (במקום 4.99$) ו-«What If Everything Turns Out Well?» (במקום 3.99$).", "hi": "1 से 31 दिसंबर 2026 तक Amazon पर अंग्रेज़ी ई-बुक्स $0.99 में: «Thoughts in Circles» ($4.99 की जगह) और «What If Everything Turns Out Well?» ($3.99 की जगह)।", "id": "E-book berbahasa Inggris di Amazon seharga $0,99 pada 1–31 Desember 2026: «Thoughts in Circles» (dari $4,99) dan «What If Everything Turns Out Well?» (dari $3,99).", "it": "E-book in inglese su Amazon a 0,99 $ dal 1 al 31 dicembre 2026: «Thoughts in Circles» (invece di 4,99 $) e «What If Everything Turns Out Well?» (invece di 3,99 $).", "ja": "2026年12月1日〜31日、Amazon の英語版電子書籍が 0.99 ドル：『Thoughts in Circles』（通常 4.99 ドル）と『What If Everything Turns Out Well?』（通常 3.99 ドル）。", "ko": "2026년 12월 1일~31일 Amazon 영어 전자책 0.99달러: 「Thoughts in Circles」(정가 4.99달러), 「What If Everything Turns Out Well?」(정가 3.99달러).", "pt": "E-books em inglês na Amazon por US$ 0,99 de 1 a 31 de dezembro de 2026: «Thoughts in Circles» (em vez de US$ 4,99) e «What If Everything Turns Out Well?» (em vez de US$ 3,99).", "es": "E-books en inglés en Amazon por 0,99 $ del 1 al 31 de diciembre de 2026: «Thoughts in Circles» (en lugar de 4,99 $) y «What If Everything Turns Out Well?» (en lugar de 3,99 $).", "tr": "1–31 Aralık 2026'da Amazon'da İngilizce e-kitaplar 0,99 $: «Thoughts in Circles» (4,99 $ yerine) ve «What If Everything Turns Out Well?» (3,99 $ yerine).", "bn": "১–৩১ ডিসেম্বর ২০২৬ Amazon-এ ইংরেজি ই-বুক $0.99: «Thoughts in Circles» ($4.99-এর বদলে) ও «What If Everything Turns Out Well?» ($3.99-এর বদলে)।", "mr": "1–31 डिसेंबर 2026 दरम्यान Amazon वर इंग्रजी ई-बुक्स $0.99 मध्ये: «Thoughts in Circles» ($4.99 ऐवजी) आणि «What If Everything Turns Out Well?» ($3.99 ऐवजी).", "te": "2026 డిసెంబర్ 1–31 వరకు Amazon లో ఆంగ్ల ఇ-బుక్స్ $0.99: «Thoughts in Circles» ($4.99 కు బదులు) మరియు «What If Everything Turns Out Well?» ($3.99 కు బదులు).", "ta": "2026 டிசம்பர் 1–31 வரை Amazon-இல் ஆங்கில மின்னூல்கள் $0.99: «Thoughts in Circles» ($4.99 க்கு பதிலாக) மற்றும் «What If Everything Turns Out Well?» ($3.99 க்கு பதிலாக)."}};
const SALE={"url": "https://books2read.com/u/b61P6x", "until": "2027-01-01T00:00:00+02:00", "img": "/img/promo/smashwords-sale-2026-wide.webp", "img2": "/img/promo/smashwords-sale-2026-wide@2x.webp", "t": {"en": ["End of Year Sale on Smashwords", "“What If Everything Turns Out Well?” — English e-book for $0.99 instead of $3.99 (75% off). December 1–31, 2026.", "Get the book"], "ru": ["Новогодняя распродажа на Smashwords", "«What If Everything Turns Out Well?» — электронная книга на английском за $0,99 вместо $3,99 (−75%). С 1 по 31 декабря 2026.", "Купить книгу"], "uk": ["Новорічний розпродаж на Smashwords", "«What If Everything Turns Out Well?» — електронна книга англійською за $0,99 замість $3,99 (−75%). З 1 по 31 грудня 2026.", "Купити книгу"], "ar": ["تخفيضات نهاية العام على Smashwords", "«What If Everything Turns Out Well?» — كتاب إلكتروني بالإنجليزية بسعر 0.99$ بدلًا من 3.99$ (خصم 75%). من 1 إلى 31 ديسمبر 2026.", "احصل على الكتاب"], "zh": ["Smashwords 年终特卖", "《What If Everything Turns Out Well?》英文电子书 0.99 美元（原价 3.99 美元，优惠 75%）。2026 年 12 月 1 日至 31 日。", "获取本书"], "fr": ["Soldes de fin d'année sur Smashwords", "« What If Everything Turns Out Well? » — livre numérique en anglais à 0,99 $ au lieu de 3,99 $ (−75 %). Du 1er au 31 décembre 2026.", "Obtenir le livre"], "de": ["Jahresend-Sale auf Smashwords", "„What If Everything Turns Out Well?“ — englisches E-Book für 0,99 $ statt 3,99 $ (−75 %). Vom 1. bis 31. Dezember 2026.", "Zum Buch"], "he": ["מבצע סוף שנה ב-Smashwords", "«What If Everything Turns Out Well?» — ספר אלקטרוני באנגלית ב-0.99$ במקום 3.99$ (‎−75%). 1–31 בדצמבר 2026.", "לקנות את הספר"], "hi": ["Smashwords पर साल के अंत की सेल", "«What If Everything Turns Out Well?» — अंग्रेज़ी ई-बुक $3.99 की जगह $0.99 में (75% छूट)। 1–31 दिसंबर 2026।", "किताब लें"], "id": ["Obral Akhir Tahun di Smashwords", "«What If Everything Turns Out Well?» — e-book berbahasa Inggris seharga $0,99 dari $3,99 (diskon 75%). 1–31 Desember 2026.", "Dapatkan bukunya"], "it": ["Saldi di fine anno su Smashwords", "«What If Everything Turns Out Well?» — e-book in inglese a 0,99 $ invece di 3,99 $ (−75%). Dal 1 al 31 dicembre 2026.", "Prendi il libro"], "ja": ["Smashwords 年末セール", "『What If Everything Turns Out Well?』英語版電子書籍が 3.99 ドル → 0.99 ドル（75%オフ）。2026年12月1日〜31日。", "本を手に入れる"], "ko": ["Smashwords 연말 세일", "「What If Everything Turns Out Well?」 영어 전자책을 3.99달러 대신 0.99달러에(75% 할인). 2026년 12월 1일~31일.", "책 구매하기"], "pt": ["Promoção de fim de ano na Smashwords", "«What If Everything Turns Out Well?» — e-book em inglês por US$ 0,99 em vez de US$ 3,99 (−75%). De 1 a 31 de dezembro de 2026.", "Comprar o livro"], "es": ["Rebajas de fin de año en Smashwords", "«What If Everything Turns Out Well?» — e-book en inglés por 0,99 $ en lugar de 3,99 $ (−75 %). Del 1 al 31 de diciembre de 2026.", "Conseguir el libro"], "tr": ["Smashwords'te Yıl Sonu İndirimi", "«What If Everything Turns Out Well?» — İngilizce e-kitap 3,99 $ yerine 0,99 $ (%75 indirim). 1–31 Aralık 2026.", "Kitabı al"], "bn": ["Smashwords-এ বছর শেষের সেল", "«What If Everything Turns Out Well?» — ইংরেজি ই-বুক $3.99-এর বদলে $0.99 (৭৫% ছাড়)। ১–৩১ ডিসেম্বর ২০২৬।", "বইটি নিন"], "mr": ["Smashwords वर वर्षअखेर सेल", "«What If Everything Turns Out Well?» — इंग्रजी ई-बुक $3.99 ऐवजी $0.99 मध्ये (75% सूट). 1–31 डिसेंबर 2026.", "पुस्तक घ्या"], "te": ["Smashwords లో సంవత్సరాంత సేల్", "«What If Everything Turns Out Well?» — ఆంగ్ల ఇ-బుక్ $3.99 కు బదులు $0.99 (75% తగ్గింపు). 2026 డిసెంబర్ 1–31.", "పుస్తకం పొందండి"], "ta": ["Smashwords ஆண்டு இறுதி விற்பனை", "«What If Everything Turns Out Well?» — ஆங்கில மின்னூல் $3.99 க்குப் பதிலாக $0.99 (75% தள்ளுபடி). 2026 டிசம்பர் 1–31.", "புத்தகத்தைப் பெறுங்கள்"]}, "imgS": "/img/promo/smashwords-sale-2026-wide-s.webp", "ru": {"img": "/img/promo/smashwords-sale-2026-wide-ru.webp", "img2": "/img/promo/smashwords-sale-2026-wide-ru@2x.webp", "imgS": "/img/promo/smashwords-sale-2026-wide-ru-s.webp"}};
const isSoon=a=>{ const m=a&&a.url&&a.url.match(/[?&]id=([\w.]+)/); return !!m&&SOON_IDS.indexOf(m[1])>=0; };
const soonBtn=()=>`<span class="btn sm off" aria-disabled="true">${esc(SOON_TXT[lang]||SOON_TXT.en)}</span>`;
COURSES[2].free=true;
const COURSE_FREE_TXT={"en": "The course is free", "ru": "Курс бесплатный", "uk": "Курс безкоштовний", "ar": "الدورة مجانية", "zh": "课程免费", "fr": "Cours gratuit", "de": "Der Kurs ist kostenlos", "he": "הקורס חינמי", "hi": "कोर्स मुफ़्त है", "id": "Kursus gratis", "it": "Il corso è gratuito", "ja": "講座は無料", "ko": "강좌는 무료", "pt": "O curso é gratuito", "es": "El curso es gratuito", "tr": "Kurs ücretsiz", "bn": "কোর্সটি বিনামূল্যে", "mr": "कोर्स मोफत आहे", "te": "కోర్సు ఉచితం", "ta": "பாடநெறி இலவசம்"};
APPS.push({"k": "SC", "c": "#2A1F5C", "n": "Tarot & Astrology Horoscope", "img": "/img/b172e5face.webp", "url": "https://play.google.com/store/apps/details?id=com.nikolay.soulcode", "ru": ["Астрология и Таро", "Персональный гороскоп по дате и времени рождения, натальная карта, ежедневные предупреждения, Таро, нумерология и ИИ-астролог — на 16 языках."], "en": ["Astrology & tarot", "Personal horoscope from your birth date and time, natal chart, daily alerts, tarot, numerology and an AI astrologer — in 16 languages."]});
COURSES[2].url="https://t.me/+2fahYtmjKA1lNGJk";
Object.assign(T.ru,{status_open:"Открыт",join_course:"Присоединиться в Telegram"});
Object.assign(T.en,{status_open:"Open",join_course:"Join on Telegram"});
const I18N={"fr": {"ui": {"brand_sub": "Livres • Applications • Cours", "nav_home": "Accueil", "nav_books": "Livres", "nav_apps": "Applications", "nav_courses": "Cours", "nav_me": "À propos de moi", "h1a": "Changez votre ", "h1b": "vie", "h1c": ", pas à ", "h1d": "pas", "hero_lead2": "Des livres, des applications et des programmes pratiques pour mieux vous comprendre, développer votre intuition, vous libérer des pensées envahissantes, prendre de bonnes habitudes et vivre en pleine conscience.", "hero_small": "De petites actions au quotidien peuvent mener à de grands changements.", "cta_books": "Découvrir les livres", "cta_apps": "Télécharger les applications", "cta_courses": "Voir les cours", "nav_books_h": "Mes livres", "books_lead": "Pour celles et ceux qui veulent changer leur façon de penser, apprendre à se faire confiance et construire une vie plus sereine et plus consciente.", "apps_h": "Mes applications", "apps_lead": "Chaque application a un seul but : rendre un geste bienfaisant plus simple, plus accessible et plus facile à accomplir.", "apps_hint": "Touchez une icône pour découvrir l’application et la télécharger sur Google Play.", "courses_h": "Cours pratiques", "courses_lead2": "Des programmes progressifs pour le calme, la pleine conscience et l’intuition.", "courses_note": "Le statut et les inscriptions de chaque programme seront annoncés dès qu’il sera prêt.", "about_eyebrow": "À propos de l’auteur", "about_name": "Nikolay Shcherbakov", "about_role": "Auteur et développeur d’applications mobiles de développement personnel.", "about_p1": "Je crée des livres, des applications et des outils pratiques qui aident chacun à mieux se comprendre, à cultiver la pleine conscience, à prendre de bonnes habitudes et à trouver ses propres réponses.", "about_p2": "Mon approche repose sur une idée simple : le changement ne commence pas par de grandes promesses, mais par de petites actions répétées chaque jour.", "about_p3": "Je m’efforce de rendre les sujets complexes clairs et les pratiques utiles accessibles à tous.", "free_eyebrow": "Ressources gratuites", "free_title": "Pratiques et actualités sur Telegram", "free_lead": "Recevez des exercices utiles, de courtes pratiques et des nouvelles sur mes prochains livres et applications.", "tg1": "Chaîne Telegram", "join": "Rejoindre →", "tg2": "Telegram « Thoughts in Circles »", "contact_eyebrow": "Contact", "contact_title": "Écrivez-moi", "contact_lead": "Une question, une proposition de partenariat ou une idée de projet ? Contactez-moi via le formulaire.", "f_name": "Nom", "f_msg": "Message", "f_send": "Envoyer le message", "nav_about": "À propos", "nav_contact": "Contact", "privacy": "Politique de confidentialité", "terms": "Conditions d’utilisation", "copy": "© 2026 Nikolay Shcherbakov. Tous droits réservés.", "disc": "Les contenus de ce site sont destinés à l’apprentissage et au développement personnel. Ils ne remplacent pas un accompagnement médical ou psychologique.", "litres": "Litres", "buy": "Acheter sur", "benefits": ["Calme et clarté", "Développer son intuition", "Sortir du cercle des pensées envahissantes", "De bonnes habitudes", "Plus d’énergie et de pleine conscience"], "en_version": "Édition anglaise", "more_book": "À propos du livre", "with_book": "D’après le livre", "with_app": "À associer à l’application", "days30": "30 jours", "program": "Programme", "status_open": "Ouvert", "status_soon": "Bientôt disponible", "join_course": "Rejoindre sur Telegram", "quotes": ["« Ne vivez pas à l’avance un avenir sombre. »", "« Une pensée n’a pas besoin d’être vaincue. Vous pouvez simplement ne pas la poursuivre. »", "« Arrêtez de régler aujourd’hui les problèmes de demain. »"], "free": ["Pratiques d’intuition", "Exercices pour ramener l’attention", "Conseils pour prendre de bonnes habitudes", "Pratiques de respiration", "Nouveaux livres et programmes"], "close": "Fermer", "gp": "Google Play", "soon": "Bientôt disponible", "legal_body": "Le texte complet de ce document sera publié ici. Pour toute question sur vos données, utilisez le formulaire de contact ou Telegram.", "f_err": "Veuillez indiquer votre nom, une adresse e-mail valide et un message.", "f_ok": "Votre message est prêt. Copiez-le et envoyez-le-moi sur Telegram : c’est le moyen le plus rapide d’obtenir une réponse.", "copy_btn": "Copier le texte", "open_tg": "Ouvrir Telegram", "copied": "Copié"}, "books": [{"t": "Thoughts in Circles", "s": "Comment sortir du cercle des pensées envahissantes sans lutter contre soi-même", "d": ["Un guide pratique pour celles et ceux qui sont las d’analyser sans cesse, de douter et de ressasser les mêmes pensées.", "Apprenez à ne plus chercher des réponses sans fin, à moins vous laisser happer par les ruminations anxieuses et à ramener votre attention au présent.", "Avec des exercices pratiques et un programme de 30 jours."], "q": "« Une pensée n’a pas besoin d’être vaincue. Vous pouvez simplement ne pas la poursuivre. »", "ben": "Apprenez à sortir des pensées en boucle et à ramener votre attention au présent."}, {"t": "What If Everything Turns Out Well?", "s": "Un nouveau regard sur l’avenir", "d": ["Nous imaginons souvent le pire, alors qu’il n’arrivera peut-être jamais.", "Ce livre vous aide à changer votre regard sur l’avenir, à cesser de vivre les difficultés à l’avance et à remarquer enfin les belles possibilités."], "q": "« Ne payez pas avec votre présent un avenir qui n’existe pas encore. »", "ben": "Cessez de vous attendre au pire et commencez à voir les belles possibilités."}, {"t": "Destiny by Design", "s": "La méthode des affirmations qui a changé ma vie", "d": ["Un livre sur la force des intentions quotidiennes, l’attention portée à vos objectifs et la façon de façonner consciemment vos habitudes de pensée.", "Au programme : des explications, une expérience personnelle, des exercices pratiques et un programme d’affirmations sur 30 jours."], "ben": "Apprenez à utiliser les affirmations pour changer votre façon de penser et avancer vers vos objectifs."}, {"t": "The Intuition Code", "s": "Comment percevoir vos signaux intérieurs, distinguer la première impression des doutes qui suivent et gagner en confiance en vous.", "d": ["Un livre pour développer concrètement son intuition grâce à l’observation, aux exercices et à l’expérience personnelle."], "ben": "Apprenez à écouter vos signaux intérieurs et à décider avec plus d’assurance."}, {"t": "The Right Choice", "s": "Comment décider quand la raison et les sentiments ne disent pas la même chose.", "d": ["Une approche pratique pour peser les options, comprendre ce que vous voulez vraiment et surmonter l’indécision."], "ben": "Moins de doutes, plus d’assurance dans les décisions importantes de la vie."}, {"t": "Minus 25 kg — and a Face Without Wrinkles!", "s": "15 ans sans mon alimentation habituelle. Comment j’ai perdu 25 kg en 2 mois.", "d": ["Un récit personnel et sincère, avec une analyse des erreurs : sans café, sans sucre, sans farine, sans viande, sans poisson."], "ben": "L’histoire personnelle d’un changement d’alimentation, d’une perte de poids et d’un nouveau soin de soi."}, {"t": "Open Yourself to Your Dreams", "s": "Comment l’intuition vous aide à prendre les bonnes décisions", "d": ["Fruit de 20 ans d’expérience : comment écouter votre intuition, vous faire confiance et faire des choix qui vous rapprochent de vos rêves."], "ben": "Apprenez à faire confiance à votre intuition et à avancer vers vos rêves."}, {"t": "Anatomy of a Profitable Store", "s": "Comment augmenter les ventes, réduire les pertes et bâtir une équipe efficace", "d": ["Un système pratique de gestion de magasin fondé sur l'expérience de 41 magasins."], "ben": "Un système pas à pas : ventes, pertes, équipe et gestion du magasin."}], "apps": [{"name": "Intuition Trainer: Psychic ESP", "sub": "Entraîneur d’intuition", "desc": "Entraînez votre perception intuitive grâce à de courts exercices interactifs. Apprenez à repérer le premier signal, à vérifier votre ressenti et à suivre vos progrès."}, {"name": "Moment Now: Mindfulness Bell", "sub": "L’instant présent", "desc": "Des pratiques pour ramener l’attention au présent. Elles vous aident à faire une pause, à sortir du flot des pensées et à vous concentrer sur ce qui se passe maintenant."}, {"name": "Breathing Exercises – Prana", "sub": "Pratiques de respiration", "desc": "Techniques de respiration, séances personnalisées, guidage vocal et statistiques de progression. Box Breathing, 4-7-8, respiration égale, cohérence cardiaque et bien plus, sans oublier vos propres exercices."}, {"name": "Decision Maker: Head & Heart", "sub": "Aide à la décision", "desc": "Quand un choix est difficile, l’application vous aide à examiner la situation sous différents angles. Répondez à quelques questions, comparez les arguments et trouvez votre prochaine étape."}, {"name": "Phone Detox: Block Apps, Focus", "sub": "Équilibre numérique", "desc": "Réduisez les distractions du téléphone, réservez du temps à l’essentiel et suivez le temps que vous avez libéré."}, {"name": "Habit Tracker: Quit Bad Habits", "sub": "Suivi d’habitudes", "desc": "Prenez de bonnes habitudes, notez vos progrès chaque jour, suivez vos réussites et gardez le cap."}, {"name": "Daily Affirmations: Positive", "sub": "Affirmations quotidiennes", "desc": "Des phrases positives et des pratiques thématiques pour la confiance, la motivation et une approche consciente de vos objectifs."}, {"name": "Why? AI Contract Checker", "sub": "Analyses expliquées", "desc": "Vous ne comprenez pas vos résultats d'analyses ? Obtenez des explications claires grâce à l'IA et orientez-vous mieux dans les questions de santé."}, {"name": "FreeAgain: Quit Vape & Smoking", "sub": "Liberté retrouvée", "desc": "Une application pour adopter des habitudes plus conscientes et reprendre le contrôle de vos gestes du quotidien."}, {"name": "Vovremya: Daily Reminders App", "sub": "Rappels", "desc": "Vous oubliez de prendre vos vitamines et médicaments ? Recevez des rappels à temps et prenez soin de vous."}, {"name": "Parent Lock: Parental Control", "sub": "Contrôle parental", "desc": "Aide les parents à fixer des règles d’utilisation du téléphone pour leur enfant, à choisir les applications autorisées et à définir des temps de repos."}, {"name": "FERMENT LAB: Sourdough Starter", "sub": "Fermentation maison", "desc": "Envie de faire vos fermentations à la maison ? Préparez pain au levain, légumes lactofermentés, kvas et yaourt, étape par étape."}, {"name": "My Fridge: Leftover Recipes", "sub": "Recettes avec ce que vous avez", "desc": "Vous ne savez pas quoi cuisiner ? Trouvez des recettes avec ce qu’il y a déjà dans votre frigo."}, {"name": "Life Compass: Personal Growth", "sub": "Boussole de vie", "desc": "Un petit pas chaque jour dans un domaine important de la vie, des programmes de 30 jours, une carte de l'équilibre et un journal du soir."}, {"name": "Frame AI: Video Editor & Maker", "sub": "Éditeur vidéo IA", "desc": "Photo en vidéo, montage auto, voix off et sous-titres automatiques : des vidéos courtes directement sur votre téléphone."}, {"name": "Tarot & Astrology Horoscope", "sub": "Astrologie et tarot", "desc": "Horoscope personnel selon votre date et heure de naissance, thème astral, alertes quotidiennes, tarot, numérologie et astrologue IA, en 16 langues."}], "courses": [{"t": "Se libérer des pensées envahissantes", "d": "Apprenez à repérer les pensées répétitives, à moins vous perdre dans l’analyse sans fin et à revenir à vos actions du quotidien."}, {"t": "Le pouvoir des affirmations", "d": "Créez vos propres affirmations, pratiquez-les chaque jour et observez vos habitudes de pensée évoluer."}, {"t": "Développer son intuition", "d": "Des exercices pratiques pour entraîner le premier signal, l’attention et le choix conscient."}, {"t": "Respiration consciente", "d": "Une initiation aux techniques de respiration, avec de courtes pratiques régulières, à votre rythme."}, {"t": "Vivre l’instant présent", "d": "Des pratiques d’attention, des pauses conscientes et un retour à ce que vous êtes en train de faire."}, {"t": "L’art de prendre des décisions", "d": "Pour celles et ceux qui veulent moins douter, clarifier leurs priorités et prendre des décisions plus équilibrées."}]}};
for (const lg in I18N){ const L=I18N[lg]; T[lg]=L.ui;
  L.books.forEach((x,i)=>{ if(BOOKS[i]) BOOKS[i][lg]=x; });
  L.apps.forEach((x,i)=>{ if(APPS[i]) APPS[i][lg]=[x.sub,x.desc]; });
  L.courses.forEach((x,i)=>{ if(COURSES[i]) COURSES[i][lg]=[x.t,x.d]; }); }
const APP_TXT={"en": [{"head": "Trust Your First Instinct", "desc": "Stop second-guessing yourself. Train your intuition through fun challenges, discover how accurate your instincts are, and build confidence in your first impressions."}, {"head": "Stop Overthinking. Start Living.", "desc": "Caught in worries about the past or future? Return to the present moment, calm your thoughts, and focus on what matters right now."}, {"head": "Breathe Away Stress. Find Your Calm.", "desc": "Feeling stressed or overwhelmed? Explore guided breathing techniques to relax, regain focus, and build a daily habit of calm."}, {"head": "Make Decisions With Confidence", "desc": "Torn between two choices? Understand what your mind and heart are telling you, uncover what holds you back, and find your next step."}, {"head": "Take Back Control of Your Time", "desc": "Tired of endless scrolling? Reduce phone distractions, break unhealthy screen habits, and reclaim time for real life."}, {"head": "Small Habits. Lasting Change.", "desc": "Struggling to stay consistent? Build positive routines, track your progress, and turn small daily actions into lasting habits."}, {"head": "Change Your Thoughts. Empower Your Life.", "desc": "Replace negative self-talk with encouraging affirmations. Strengthen your mindset, build confidence, and bring more positivity into your day."}, {"head": "Understand your test results", "desc": "Don't understand your lab results? Get clear explanations with AI and find your way in health questions with more confidence."}, {"head": "Break Free. Take Back Control.", "desc": "Feel trapped by unwanted habits? Build awareness, track your progress, and take meaningful steps toward greater personal freedom."}, {"head": "Never Miss an Important Reminder", "desc": "Forget to take vitamins and medicines? Get timely reminders and take care of yourself."}, {"head": "Protect Their Digital World", "desc": "Worried about your child's screen time? Set healthy boundaries, manage app access, and encourage safer digital habits."}, {"head": "Master the Art of Fermentation", "desc": "Struggling with homemade fermentation? Organize your recipes, follow the process, and confidently explore homemade bread, yogurt, kombucha, and more."}, {"head": "Turn What You Have Into Something Delicious", "desc": "Don't know what to cook? Discover meal ideas using ingredients already in your fridge, reduce food waste, and make everyday cooking easier."}, {"head": "Create the life you want", "desc": "One small step every day in an important area of life, 30-day programs, a life balance map and an evening journal."}, {"head": "Photo to video and AI editing", "desc": "Photo to video, auto-edit, text to speech and auto subtitles — short videos right on your phone."}, {"head": "Know yourself through the stars", "desc": "Personal horoscope from your birth date and time, natal chart, daily alerts, tarot, numerology and an AI astrologer — in 16 languages."}], "fr": [{"head": "Fiez-vous à votre instinct", "desc": "Fini les doutes ! Entraînez votre intuition avec des défis ludiques, mesurez la justesse de votre instinct et gagnez en confiance dans vos premières impressions."}, {"head": "Pensez moins. Vivez plus.", "desc": "Prisonnier de vos soucis d'hier ou de demain ? Revenez à l'instant présent, apaisez vos pensées et concentrez-vous sur l'essentiel, ici et maintenant."}, {"head": "Respirez. Retrouvez votre calme.", "desc": "Stressé ou débordé ? Découvrez des exercices de respiration guidés pour vous détendre, retrouver votre concentration et faire du calme une habitude quotidienne."}, {"head": "Décidez en toute confiance", "desc": "Tiraillé entre deux choix ? Écoutez ce que vous disent votre tête et votre cœur, identifiez ce qui vous freine et trouvez la prochaine étape."}, {"head": "Reprenez la maîtrise de votre temps", "desc": "Marre de scroller sans fin ? Limitez les distractions du téléphone, cassez les mauvaises habitudes d'écran et retrouvez du temps pour la vraie vie."}, {"head": "Petites habitudes, grands changements", "desc": "Du mal à tenir sur la durée ? Créez des routines positives, suivez vos progrès et transformez de petits gestes quotidiens en habitudes durables."}, {"head": "Changez vos pensées, changez votre vie", "desc": "Remplacez le discours intérieur négatif par des affirmations encourageantes. Renforcez votre état d'esprit, gagnez en confiance et mettez plus de positif dans vos journées."}, {"head": "Comprenez vos analyses", "desc": "Vous ne comprenez pas vos résultats d'analyses ? Obtenez des explications claires grâce à l'IA et orientez-vous mieux dans les questions de santé."}, {"head": "Libérez-vous. Reprenez le contrôle.", "desc": "Piégé par des habitudes dont vous ne voulez plus ? Prenez conscience de vos schémas, suivez vos progrès et avancez pas à pas vers plus de liberté."}, {"head": "Ne ratez plus aucun rappel", "desc": "Vous oubliez de prendre vos vitamines et médicaments ? Recevez des rappels à temps et prenez soin de vous."}, {"head": "Protégez leur univers numérique", "desc": "Inquiet du temps d'écran de votre enfant ? Fixez des limites saines, gérez l'accès aux applis et encouragez des habitudes numériques plus sûres."}, {"head": "Maîtrisez l'art de la fermentation", "desc": "La fermentation maison vous donne du fil à retordre ? Organisez vos recettes, suivez chaque étape et lancez-vous sereinement : pain, yaourt, kombucha et plus encore."}, {"head": "Cuisinez malin avec ce que vous avez", "desc": "Pas d'idée pour le repas ? Trouvez des recettes avec ce qu'il y a déjà dans votre frigo, réduisez le gaspillage et simplifiez la cuisine du quotidien."}, {"head": "Créez la vie que vous voulez", "desc": "Un petit pas chaque jour dans un domaine important de la vie, des programmes de 30 jours, une carte de l'équilibre et un journal du soir."}, {"head": "Photo en vidéo et montage IA", "desc": "Photo en vidéo, montage auto, voix off et sous-titres automatiques : des vidéos courtes directement sur votre téléphone."}, {"head": "Se connaître grâce aux étoiles", "desc": "Horoscope personnel selon votre date et heure de naissance, thème astral, alertes quotidiennes, tarot, numérologie et astrologue IA, en 16 langues."}]};
const APP_HINT={"en": "Tap «Google Play» to open the app in the store, or «Learn more» to read about it.", "fr": "Touchez « Google Play » pour ouvrir l'application dans la boutique, ou « En savoir plus » pour la découvrir."};
for(const lg in APP_HINT){ if(T[lg]) T[lg].apps_hint=APP_HINT[lg]; }
const BOOK_TXT={"en": [{"head": "Can't Stop Overthinking?", "desc": "The same thoughts keep coming back, stealing your peace? Learn how to break the cycle of repetitive thinking without fighting your mind — and finally make room for the present."}, {"head": "Always Expecting the Worst?", "desc": "Tired of worrying about problems that haven't even happened? Stop living through tomorrow's fears today. Discover how to face uncertainty with more calm, hope, and confidence."}, {"head": "Feel Stuck in the Same Life Patterns?", "desc": "Do negative thoughts and limiting beliefs keep holding you back? Discover a practical affirmation method to reshape your thinking, strengthen self-belief, and move toward the life you want."}, {"head": "Do You Ignore Your Inner Voice?", "desc": "Ever had a gut feeling you ignored — only to regret it later? Learn to recognize your first intuitive signals, understand them better, and trust yourself without endless second-guessing."}, {"head": "Afraid of Making the Wrong Decision?", "desc": "Do you overthink every important choice and fear making a mistake? Learn to separate fear from intuition, find clarity, and make decisions with greater confidence."}, {"head": "Tired of Diets That Never Last?", "desc": "Struggling with weight, restrictive diets, or concerns about aging? Discover my personal journey of losing 25 kg, changing my eating habits, and rethinking how I care for my appearance."}, {"head": "Are Fear and Doubt Holding You Back?", "desc": "Have you put your dreams aside because you're afraid of failing or choosing the wrong path? Learn to listen to your intuition, overcome hesitation, and take your first steps toward what truly matters."}, {"head": "Your store is open, but where's the profit?", "desc": "Why does one store make a steady profit while another in the same neighbourhood runs at a loss for months? A practical system from an author who was responsible for 41 stores."}], "fr": [{"head": "Vous n'arrivez pas à arrêter de ruminer ?", "desc": "Les mêmes pensées reviennent sans cesse et vous volent votre sérénité ? Apprenez à briser le cercle des pensées répétitives sans lutter contre votre esprit — et faites enfin place au moment présent."}, {"head": "Vous imaginez toujours le pire ?", "desc": "Épuisé de vous inquiéter pour des problèmes qui ne sont même pas arrivés ? Cessez de vivre aujourd'hui les peurs de demain. Découvrez comment affronter l'incertitude avec plus de calme, d'espoir et de confiance."}, {"head": "Vous avez l'impression de tourner en rond ?", "desc": "Les pensées négatives et les croyances limitantes vous freinent encore et encore ? Découvrez une méthode d'affirmations concrète pour transformer votre façon de penser, renforcer la confiance en vous et avancer vers la vie dont vous rêvez."}, {"head": "Vous ignorez votre voix intérieure ?", "desc": "Il vous est déjà arrivé d'ignorer une intuition… pour le regretter ensuite ? Apprenez à reconnaître vos premiers signaux intuitifs, à mieux les comprendre et à vous faire confiance, sans douter sans fin."}, {"head": "Peur de prendre la mauvaise décision ?", "desc": "Vous retournez chaque choix important dans tous les sens, de peur de vous tromper ? Apprenez à distinguer la peur de l'intuition, à y voir clair et à décider avec plus d'assurance."}, {"head": "Lassé des régimes qui ne durent jamais ?", "desc": "Le poids, les régimes trop stricts ou la peur de vieillir vous pèsent ? Découvrez mon parcours personnel : comment j'ai perdu 25 kg, changé mes habitudes alimentaires et repensé ma façon de prendre soin de mon apparence."}, {"head": "La peur et le doute vous retiennent ?", "desc": "Vous avez mis vos rêves de côté par peur d'échouer ou de vous tromper de chemin ? Apprenez à écouter votre intuition, à dépasser vos hésitations et à faire vos premiers pas vers ce qui compte vraiment."}, {"head": "Le magasin tourne, mais où est le profit ?", "desc": "Pourquoi un magasin dégage-t-il un bénéfice régulier quand un autre, dans le même quartier, perd de l'argent pendant des mois ? Un système pratique par un auteur responsable de 41 magasins."}]};
const LP_LANGS=[["en", "English", "English"], ["ar", "Arabic", "العربية"], ["bn", "Bengali", "বাংলা"], ["zh", "Chinese", "中文"], ["fr", "French", "Français"], ["de", "German", "Deutsch"], ["he", "Hebrew", "עברית"], ["hi", "Hindi", "हिन्दी"], ["id", "Indonesian", "Bahasa Indonesia"], ["it", "Italian", "Italiano"], ["ja", "Japanese", "日本語"], ["ko", "Korean", "한국어"], ["mr", "Marathi", "मराठी"], ["pt", "Portuguese (Brazil)", "Português"], ["ru", "Russian", "Русский"], ["es", "Spanish", "Español"], ["ta", "Tamil", "தமிழ்"], ["te", "Telugu", "తెలుగు"], ["tr", "Turkish", "Türkçe"], ["uk", "Ukrainian", "Українська"]];
const LP_TXT={"en": ["Language", "Choose the site language", "Continue"], "ru": ["Язык", "Выберите язык сайта", "Продолжить"], "uk": ["Мова", "Оберіть мову сайту", "Продовжити"], "ar": ["اللغة", "اختر لغة الموقع", "متابعة"], "he": ["שפה", "בחרו את שפת האתר", "המשך"], "tr": ["Dil", "Site dilini seçin", "Devam"], "fr": ["Langue", "Choisissez la langue du site", "Continuer"], "de": ["Sprache", "Wählen Sie die Sprache der Website", "Weiter"], "es": ["Idioma", "Elige el idioma del sitio", "Continuar"], "pt": ["Idioma", "Escolha o idioma do site", "Continuar"], "it": ["Lingua", "Scegli la lingua del sito", "Continua"], "zh": ["语言", "选择网站语言", "继续"], "ja": ["言語", "サイトの言語を選択", "続ける"], "ko": ["언어", "사이트 언어를 선택하세요", "계속"], "hi": ["भाषा", "साइट की भाषा चुनें", "आगे बढ़ें"], "id": ["Bahasa", "Pilih bahasa situs", "Lanjutkan"], "bn": ["ভাষা", "সাইটের ভাষা বেছে নিন", "চালিয়ে যান"], "mr": ["भाषा", "साइटची भाषा निवडा", "पुढे चला"], "te": ["భాష", "సైట్ భాషను ఎంచుకోండి", "కొనసాగించండి"], "ta": ["மொழி", "தளத்தின் மொழியைத் தேர்ந்தெடுங்கள்", "தொடரவும்"]};
const LP_FLAGS={"en": "/img/6410d6150f.webp", "ar": "/img/83f0b54709.webp", "zh": "/img/aa6060930b.webp", "fr": "/img/bb1146a1ab.webp", "de": "/img/404c2d0a68.webp", "he": "/img/743ea12bea.webp", "hi": "/img/3e25b8f394.webp", "id": "/img/06c906bcc8.webp", "it": "/img/9a522eeb3e.webp", "ja": "/img/da25fc0159.webp", "ko": "/img/177a992bf3.webp", "pt": "/img/89285bea8f.webp", "ru": "/img/3f51a96048.webp", "es": "/img/e64710b7dd.webp", "tr": "/img/8347013e27.webp", "uk": "/img/f563a74960.webp", "bn": "/img/3e25b8f394.webp", "mr": "/img/3e25b8f394.webp", "te": "/img/3e25b8f394.webp", "ta": "/img/3e25b8f394.webp"};
const LP_GLOBE="/img/09a39106e2.webp";
let lang = "en";

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t = k => (T[lang] && T[lang][k] !== undefined) ? T[lang][k] : T.en[k];
const arrow = '<svg class="i" viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const RV={"1": {"r": 5.0, "n": 90, "u": "https://www.litres.ru/74485039/"}, "2": {"r": 5.0, "n": 166, "u": "https://www.litres.ru/74262924/"}, "3": {"r": 4.8, "n": 115, "u": "https://www.litres.ru/74229332/"}, "4": {"r": 5.0, "n": 42, "u": "https://www.litres.ru/74333723/"}, "5": {"r": 5.0, "n": 79, "u": "https://www.litres.ru/74358153/"}, "6": {"r": 4.7, "n": 65, "u": "https://www.litres.ru/74237733/"}}, RV_TXT={"en": {"one": "{n} review", "other": "{n} reviews", "src": "on Litres", "sum": "Average rating {r} from {n} reader reviews on Litres", "read": "Read reviews"}, "ru": {"one": "{n} отзыв", "few": "{n} отзыва", "many": "{n} отзывов", "other": "{n} отзыва", "src": "на Литрес", "sum": "Средняя оценка {r} по {n} отзывам читателей на Литрес", "read": "Читать отзывы"}, "uk": {"one": "{n} відгук", "few": "{n} відгуки", "many": "{n} відгуків", "other": "{n} відгуку", "src": "на Літрес", "sum": "Середня оцінка {r} за {n} відгуками читачів на Літрес", "read": "Читати відгуки"}, "ar": {"zero": "{n} مراجعة", "one": "مراجعة واحدة", "two": "مراجعتان", "few": "{n} مراجعات", "many": "{n} مراجعة", "other": "{n} مراجعة", "src": "على Litres", "sum": "متوسط التقييم {r} من {n} مراجعة للقراء على Litres", "read": "اقرأ المراجعات"}, "he": {"one": "ביקורת אחת", "two": "{n} ביקורות", "many": "{n} ביקורות", "other": "{n} ביקורות", "src": "ב-Litres", "sum": "דירוג ממוצע {r} מתוך {n} ביקורות קוראים ב-Litres", "read": "לקריאת הביקורות"}, "tr": {"one": "{n} yorum", "other": "{n} yorum", "src": "Litres'te", "sum": "Litres'te {n} okur yorumuna göre ortalama puan {r}", "read": "Yorumları oku"}, "fr": {"one": "{n} avis", "many": "{n} avis", "other": "{n} avis", "src": "sur Litres", "sum": "Note moyenne {r} sur {n} avis de lecteurs sur Litres", "read": "Lire les avis"}, "de": {"one": "{n} Bewertung", "other": "{n} Bewertungen", "src": "auf Litres", "sum": "Durchschnittlich {r} aus {n} Leserbewertungen auf Litres", "read": "Bewertungen lesen"}, "es": {"one": "{n} reseña", "many": "{n} reseñas", "other": "{n} reseñas", "src": "en Litres", "sum": "Valoración media de {r} según {n} reseñas de lectores en Litres", "read": "Leer reseñas"}, "pt": {"one": "{n} avaliação", "many": "{n} avaliações", "other": "{n} avaliações", "src": "no Litres", "sum": "Nota média {r} em {n} avaliações de leitores no Litres", "read": "Ler avaliações"}, "it": {"one": "{n} recensione", "many": "{n} recensioni", "other": "{n} recensioni", "src": "su Litres", "sum": "Valutazione media {r} su {n} recensioni dei lettori su Litres", "read": "Leggi le recensioni"}, "zh": {"other": "{n} 条评论", "src": "来自 Litres", "sum": "Litres 上 {n} 条读者评论，平均评分 {r}", "read": "查看评论"}, "ja": {"other": "レビュー {n} 件", "src": "Litres", "sum": "Litresの読者レビュー {n} 件・平均評価 {r}", "read": "レビューを読む"}, "ko": {"other": "리뷰 {n}개", "src": "Litres 기준", "sum": "Litres 독자 리뷰 {n}개, 평균 평점 {r}", "read": "리뷰 보기"}, "hi": {"one": "{n} समीक्षा", "other": "{n} समीक्षाएँ", "src": "Litres पर", "sum": "Litres पर {n} पाठक समीक्षाओं के आधार पर औसत रेटिंग {r}", "read": "समीक्षाएँ पढ़ें"}, "id": {"other": "{n} ulasan", "src": "di Litres", "sum": "Rating rata-rata {r} dari {n} ulasan pembaca di Litres", "read": "Baca ulasan"}, "bn": {"one": "{n}টি রিভিউ", "other": "{n}টি রিভিউ", "src": "Litres-এ", "sum": "Litres-এ পাঠকদের {n}টি রিভিউয়ের গড় রেটিং {r}", "read": "রিভিউ পড়ুন"}, "mr": {"one": "{n} पुनरावलोकन", "other": "{n} पुनरावलोकने", "src": "Litres वर", "sum": "Litres वरील वाचकांच्या {n} पुनरावलोकनांचे सरासरी रेटिंग {r}", "read": "पुनरावलोकने वाचा"}, "te": {"one": "{n} సమీక్ష", "other": "{n} సమీక్షలు", "src": "Litres‌లో", "sum": "Litres‌లో పాఠకుల {n} సమీక్షల సగటు రేటింగ్ {r}", "read": "సమీక్షలు చదవండి"}, "ta": {"one": "{n} மதிப்புரை", "other": "{n} மதிப்புரைகள்", "src": "Litres-இல்", "sum": "Litres-இல் வாசகர்களின் {n} மதிப்புரைகளின் சராசரி மதிப்பீடு {r}", "read": "மதிப்புரைகளைப் படியுங்கள்"}}, RV_TOT=(()=>{ let n=0,w=0; for(const k in RV){ n+=RV[k].n; w+=RV[k].r*RV[k].n; } return {r:Math.round(w/n*10)/10,n}; })();
const rvLoc=()=>({pt:"pt-BR",zh:"zh-CN"})[lang]||lang;
const rvNum=x=>{ try{ return new Intl.NumberFormat(rvLoc(),{minimumFractionDigits:1,maximumFractionDigits:1}).format(x);}catch(e){return String(x);} };
const rvCount=n=>{ const L=RV_TXT[lang]||RV_TXT.en; let k="other"; try{ k=new Intl.PluralRules(rvLoc()).select(n);}catch(e){} return (L[k]||L.other).replace("{n}", n.toLocaleString(rvLoc())); };
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.4l6.6-.8z"/></svg>';
function rvBadge(i,big){ const R=RV[i]; if(!R) return ""; const L=RV_TXT[lang]||RV_TXT.en;
  return `<a class="rv${big?" big":""}" href="${R.u}" target="_blank" rel="noopener" title="${esc(L.read)}"><span class="rv-s">${STAR}<b>${rvNum(R.r)}</b></span><span class="rv-n">${esc(rvCount(R.n))} ${esc(L.src)}</span></a>`; }
function rvSummary(){ const el=document.getElementById("rv-sum"); if(!el) return; const L=RV_TXT[lang]||RV_TXT.en;
  el.innerHTML=`<span class="rv-stars">${STAR.repeat(5)}</span><span>${esc(L.sum.replace("{r}",rvNum(RV_TOT.r)).replace("{n}",RV_TOT.n.toLocaleString(rvLoc())))}</span>`; }


const FREE_TXT={"en": {"app_free": "The app is free", "free_banner": "Completely free: Moment Now and Breathing Exercises – Prana — download and use without paying anything."}, "fr": {"app_free": "Application gratuite", "free_banner": "Entièrement gratuites : Moment Now et Breathing Exercises – Prana — téléchargez-les et utilisez-les sans rien payer."}};
for(const lg in FREE_TXT){ if(T[lg]) Object.assign(T[lg],FREE_TXT[lg]); }
const FREE_APPS=["Moment Now: Mindfulness Bell", "Breathing Exercises – Prana"];
const NY={"until": "2027-01-01T00:00:00+02:00", "t": {"en": "Free — a New Year gift", "ru": "Бесплатно — подарок к Новому году", "uk": "Безкоштовно — подарунок до Нового року", "ar": "مجانًا — هدية بمناسبة رأس السنة", "zh": "免费——新年礼物", "fr": "Gratuit — un cadeau pour le Nouvel An", "de": "Kostenlos — ein Geschenk zum neuen Jahr", "he": "בחינם — מתנה לשנה החדשה", "hi": "मुफ़्त — नए साल का तोहफ़ा", "id": "Gratis — hadiah Tahun Baru", "it": "Gratis — un regalo per il nuovo anno", "ja": "無料 — 新年のプレゼント", "ko": "무료 — 새해 선물", "pt": "Grátis — um presente de Ano Novo", "es": "Gratis — un regalo de Año Nuevo", "tr": "Ücretsiz — Yeni Yıl hediyesi", "bn": "বিনামূল্যে — নববর্ষের উপহার", "mr": "मोफत — नववर्षाची भेट", "te": "ఉచితం — నూతన సంవత్సర కానుక", "ta": "இலவசம் — புத்தாண்டுப் பரிசு"}};
const isNY=()=>Date.now()<Date.parse(NY.until);
function nyRib(){ const x=NY.t[lang]||NY.t.en; return isNY()?`<div class="ny-rib"><span class="ny-gift" aria-hidden="true">🎁</span><span><b>${esc(x)}</b></span></div>`:""; }
/* "New Year gift = free" banner before Apps and Courses, until 1 February 2027 */
const NYGIFT={until:"2027-02-01T00:00:00+02:00",alt:{ru:"Новогодний подарок: Moment Now, Breathing Exercises – Prana и курс по интуиции с Intuition Trainer — бесплатно",en:"New Year gift: Moment Now, Breathing Exercises – Prana and the intuition course with Intuition Trainer — free"}};
function nyGift(){ const k=(lang==="ru"||lang==="uk")?"ru":"en", im="/img/promo/ny-gift-2026-"+k, on=Date.now()<Date.parse(NYGIFT.until);
  document.querySelectorAll(".nygift-slot").forEach(el=>{ el.innerHTML = on ? `<img loading="lazy" decoding="async" class="nygift" src="${im}.webp" srcset="${im}-s.webp 480w, ${im}.webp 800w, ${im}@2x.webp 1199w" sizes="(max-width:600px) 100vw, 560px" alt="${esc(NYGIFT.alt[k])}" width="800" height="876" loading="lazy">` : ""; }); }
function isFree(a){ return !!a && FREE_APPS.includes(a.n); }
function freeTag(a){ return isFree(a)?`<span class="free">${esc(t("app_free"))}</span>`:""; }


const ALSO_TXT={"en": {"also_on": "Also on"}, "fr": {"also_on": "Aussi sur"}};
for(const lg in ALSO_TXT){ if(T[lg]) Object.assign(T[lg],ALSO_TXT[lg]); }
function alsoBtn(b,cls){ if(!b.url||!b.urlRu) return ""; const ru=lang==="ru";
  const url=ru?b.url:b.urlRu, st=ru?b.store:b.storeRu;
  return `<a class="${cls||"btn gold sm"}" href="${url}" target="_blank" rel="noopener">${t("buy")} ${esc(storeName({store:st}))}</a>`; }
function buyStack(b,cls){ const two=alsoBtn(b,cls); return two?`<div class="buy-stack">${buyBtn(b,cls)}${two}</div>`:buyBtn(b,cls); }

function storeName(b){ return b.store==="Литрес" ? t("litres") : b.store; }
function buyBtn(b,cls){ const ru=lang==="ru"&&b.urlRu; const url=ru?b.urlRu:b.url; if(!url) return ""; const st=ru?{store:b.storeRu}:b; return `<a class="${cls||"btn gold sm"}" href="${url}" target="_blank" rel="noopener">${t("buy")} ${esc(storeName(st))}</a>`; }
function genCover(b,i){
  const off=[0,20,-15,30,10,-25][i];
  return `<span class="gen" style="background:linear-gradient(160deg,${b.c},#141B3D)"><small>Nikolay Shcherbakov</small><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="30"/><circle cx="100" cy="100" r="55"/><circle cx="100" cy="100" r="80"/><circle class="sd" cx="${40+off}" cy="${30+Math.abs(off)/2}" r="7"/></svg><b>${esc(b[lang].t)}</b></span>`;
}
function cov(b){ return (lang==="ru"&&b.imgRu)||b.img; }
function appIcon(a){ return a.img ? `<img loading="lazy" decoding="async" src="${a.img}" alt="${esc(a.n)}" loading="lazy">` : `<span class="gi" aria-hidden="true">${esc(a.k)}</span>`; }

function render(){
  document.documentElement.lang = ({pt:"pt-BR",zh:"zh-CN"})[lang] || lang;
  document.documentElement.dir = (lang==="ar"||lang==="he") ? "rtl" : "ltr";
  const cur=document.getElementById("lang-cur"); if(cur){ const L=LP_LANGS.find(x=>x[0]===lang); cur.textContent=L?L[2]:lang; }
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang===lang));
  document.getElementById("benefits").innerHTML = t("benefits").map((x,i)=>`<li><img loading="lazy" decoding="async" src="${BEN_IMG[i]}" alt="">${esc(x)}</li>`).join("");

  ["shelf","captions"].forEach(id=>document.getElementById(id).style.setProperty("--n",BOOKS.length));
  const bkOrder=BOOKS.map((b,i)=>i); if(lang!=="ru"&&lang!=="uk") bkOrder.sort((x,y)=>(hasEn(BOOKS[y])-hasEn(BOOKS[x]))||x-y);
  /* New Year "free" banner before apps and courses (Russian image: ru/uk only), until 1 February 2027 */
  { const on=(lang==="ru"||lang==="uk")&&Date.now()<Date.parse("2027-02-01T00:00:00+02:00"), im="/img/promo/ny-free-2026-ru";
    document.querySelectorAll(".nyb-slot").forEach(el=>{ el.innerHTML = on ? `<img loading="lazy" decoding="async" class="nyb" src="${im}.webp" srcset="${im}-s.webp 480w, ${im}.webp 800w, ${im}@2x.webp 1199w" sizes="(max-width:600px) 100vw, 560px" alt="Новогодний подарок — бесплатно: Moment Now, Breathing Exercises – Prana и курс «Развитие интуиции» с Intuition Trainer" width="800" height="875" loading="lazy">` : ""; }); }
  /* book sale banner (shown until SALE.until) */
  { const sb=document.getElementById("sale-box"), on=Date.now()<Date.parse(SALE.until), x=SALE.t[lang]||SALE.t.en;
    const SI=(lang==="ru"||lang==="uk")?SALE.ru:SALE;
    sb.innerHTML = on ? `<a class="sale" href="${SALE.url}" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="${SI.img}" srcset="${SI.imgS} 720w, ${SI.img} 1200w, ${SI.img2} 2172w" sizes="(max-width:1240px) 100vw, 1180px" alt="${esc(x[0])}: What If Everything Turns Out Well? — $0.99 instead of $3.99, Dec 1–31, 2026" width="1200" height="400" loading="lazy"><span class="sale-cap">${esc(x[1])} <b>${esc(x[2])} →</b></span></a>` : ""; }
  /* Amazon December sale for the two English e-books: banner + one Amazon button per book; gone on 1 January */
  { const box=document.getElementById("amz-sale"), k=(lang==="ru"||lang==="uk")?"ru":"en", im=AMZ_SALE.img[k];
    box.innerHTML = Date.now()<Date.parse(AMZ_SALE.until) ? `<section class="asale"><img loading="lazy" decoding="async" class="asale-img" src="${im}.webp" srcset="${im}-s.webp 720w, ${im}.webp 1200w, ${im}@2x.webp 1671w" sizes="(max-width:1240px) 100vw, 1180px" alt="${esc(AMZ_SALE.alt[k])}" width="1200" height="676" loading="lazy"><div class="asale-b"><p>${esc(AMZ_SALE.t[lang]||AMZ_SALE.t.en)}</p><div class="asale-a">${AMZ_SALE.books.map(i=>`<a class="btn gold sm" href="${BOOKS[i].url}" target="_blank" rel="noopener">${esc(BOOKS[i].en.t)} — Amazon →</a>`).join("")}</div></div></section>` : ""; }
  /* Litres 30% discounts banner (ru banner on ru/uk, English banner elsewhere) + the books with their dates; gone on 1 January */
  { const box=document.getElementById("litres-sale"), now=Date.now(), T=LITRES_SALE.t[lang]||LITRES_SALE.t.en, k=(lang==="ru"||lang==="uk")?"ru":"en", im=LITRES_SALE.img[k], dd=d=>d.slice(8,10)+"."+d.slice(5,7);
    box.innerHTML = now<Date.parse(LITRES_SALE.until) ? `<section class="lsale"><img loading="lazy" decoding="async" class="lsale-img" src="${im}.webp" srcset="${im}-s.webp 720w, ${im}.webp 1200w, ${im}@2x.webp 2172w" sizes="(max-width:1240px) 100vw, 1180px" alt="${esc(LITRES_SALE.alt[k])}" width="1200" height="400" loading="lazy"><div class="lsale-b"><p>${esc(T[0])}</p><ul>${LITRES_SALE.items.map(([i,f,to])=>{ const b=BOOKS[i], c=cov(b), u=b.urlRu||(b.store==="Литрес"?b.url:""), st=now>Date.parse(to+"T23:59:59+03:00")?2:now>=Date.parse(f+"T00:00:00+03:00")?1:0;
      return `<li class="${["","on","off"][st]}"><a href="${u}" target="_blank" rel="noopener">${c?`<img loading="lazy" decoding="async" src="${c}" alt="${esc(b[lang].t)}" loading="lazy">`:""}<span><b>${esc(b[lang].t)}</b><small>${esc([T[2],T[1],T[3]][st])} · ${dd(f)}–${dd(to)}</small></span></a></li>`; }).join("")}</ul></div></section>` : ""; }
  document.getElementById("shelf").innerHTML = bkOrder.map(i=>[BOOKS[i],i]).map(([b,i])=> `<button class="bk" type="button" data-book="${i}" aria-label="${esc(b[lang].t)}">${cov(b)?`<img loading="lazy" decoding="async" src="${cov(b)}" alt="">`:genCover(b,i)}</button>`).join("");
  document.getElementById("captions").innerHTML = bkOrder.map(i=>[BOOKS[i],i]).map(([b,i])=>{
    const L=b[lang]; const x=(BOOK_TXT[lang]||BOOK_TXT.en)[i]||{head:"",desc:L.ben||""}; const c=cov(b);
    return `<article class="bookc" id="book-${i}"><button class="bookc-cov" type="button" data-book="${i}" aria-label="${esc(L.t)}">${c?`<img loading="lazy" decoding="async" src="${c}" alt="">`:genCover(b,i)}</button><div class="bookc-b"><b>${esc(L.t)}</b>${rvBadge(i)}<h3>${esc(x.head)}</h3><p>${esc(x.desc)}</p>${/^Минус 25/.test(b.ru.t)?`<p class="hnote">${esc(HEALTH_NOTE[lang]||HEALTH_NOTE.en)}</p>`:""}${lang==="ru"&&b.enT?`<span class="en">${t("en_version")}: ${esc(b.enT)}</span>`:""}${edPill(b)}<div class="bookc-a">${buyStack(b,"btn gold sm cb")}${exBtn(b)}<a class="linkbtn" href="${bookHref(i)}">${t("more_book")} ${arrow}</a></div></div></article>`;
  }).join("");

  /* apps that are in Google Play first; apps still in closed testing in a compact "Coming soon" list */
  const appX=i=>(APP_TXT[lang]||APP_TXT.en)[i]||{head:APPS[i][lang]?APPS[i][lang][0]:"",desc:APPS[i][lang]?APPS[i][lang][1]:""};
  const appIdx=APPS.map((a,i)=>i), liveApps=appIdx.filter(i=>!isSoon(APPS[i])), soonApps=appIdx.filter(i=>isSoon(APPS[i]));
  document.getElementById("apps-list").innerHTML = liveApps.map(i=>{ const a=APPS[i], x=appX(i);
    const btn=a.url?`<a class="btn gold sm" href="${a.url}" target="_blank" rel="noopener">${t("gp")}</a>`:`<span class="btn sm off" aria-disabled="true">${t("soon")}</span>`;
    const ny=isFree(a)&&isNY();
    return `<article class="appc${isFree(a)?" is-free":""}${ny?" ny":""}">${appIcon(a)}<div class="appc-b"><b>${esc(a.n)} <span class="plat">${t("android")}</span>${freeTag(a)}</b><h3>${esc(x.head)}</h3><p>${esc(x.desc)}</p>${ny?nyRib():""}<div class="appc-a">${btn}<a class="linkbtn more-app" href="${appHref(i)}">${esc(MORE_TXT[lang]||MORE_TXT.en)} <span aria-hidden="true">→</span></a></div></div></article>`;
  }).join("") + (soonApps.length ? `<div class="soon-box"><h3 class="soon-h">${esc(SOON_TXT[lang]||SOON_TXT.en)}</h3><ul class="soon-list">${soonApps.map(i=>{ const a=APPS[i];
    return `<li><a href="${typeof appHref==="function"?appHref(i):"#apps"}">${appIcon(a)}<span><b>${esc(a.n)}</b><small>${esc(appX(i).head)}</small></span></a></li>`; }).join("")}</ul></div>` : "");

  const openC=COURSES.filter(c=>c.url), soonC=COURSES.filter(c=>!c.url);
  nyGift();
  document.getElementById("course-list").innerHTML = openC.map(c=>{
    const L=c[lang];
    const link = c.book!==undefined ? `${t("with_book")} <b>${esc(BOOKS[c.book][lang].t)}</b>` : `${t("with_app")} <b>${esc(APPS[c.app].n)}</b>`;
    return `<article class="course${c.free?" is-free":""}${c.free&&isNY()?" ny":""}"><div class="meta"><span class="pill">${c.d30?t("days30"):t("program")}</span>${c.url?`<span class="pill open">${t("status_open")}</span>`:`<span class="pill soon">${t("status_soon")}</span>`}</div>${c.free?`<div><span class="free free-c">${esc(COURSE_FREE_TXT[lang]||COURSE_FREE_TXT.en)}</span></div>`:""}<h3>${esc(L[0])}</h3><p>${esc(L[1])}</p><p class="link">${link}</p>${c.free?nyRib():""}${c.url?`<div><a class="btn gold sm" href="${c.url}" target="_blank" rel="noopener">${t("join_course")}</a></div>`:""}</article>`;
  }).join("") + (soonC.length ? `<div class="soon-box"><h3 class="soon-h">${esc(COURSE_SOON_H[lang]||COURSE_SOON_H.en)}</h3><ul class="soon-list soon-c">${soonC.map(c=>`<li><span><b>${esc(c[lang][0])}</b><small>${esc(c[lang][1])}</small></span></li>`).join("")}</ul></div>` : "");

  document.getElementById("quotes").innerHTML = t("quotes").map(q=>`<blockquote>${esc(q)}</blockquote>`).join("");
  document.getElementById("free-list").innerHTML = t("free").map(x=>`<li>${esc(x)}</li>`).join("");
}

const dlg = document.getElementById("dlg"), dlgBody = document.getElementById("dlg-body");
function openDialog(html){
  dlgBody.innerHTML = html + `<button class="btn sm close" type="button" id="dlg-close">${t("close")}</button>`;
  document.getElementById("dlg-close").onclick = () => dlg.close();
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open","");
}
dlg.addEventListener("click", e => { if(e.target===dlg) dlg.close(); });

document.addEventListener("click", e => {
  const bb = e.target.closest("[data-book]");
  if (bb){
    const B=BOOKS[+bb.dataset.book], L=B[lang];
    openDialog(`<div class="dlg-top">${cov(B)?`<img loading="lazy" decoding="async" src="${cov(B)}" alt="">`:""}<div style="display:grid;gap:10px;min-width:0"><h3>${esc(L.t)}</h3><p class="sub">${esc(L.s)}</p>${buyBtn(B)?`<div>${buyBtn(B)}</div>`:""}</div></div>
      ${L.d.map(p=>`<p>${esc(p)}</p>`).join("")}${L.q?`<blockquote>${esc(L.q)}</blockquote>`:""}`);
    return;
  }
  const ab = e.target.closest("[data-app]");
  if (ab){
    const A=APPS[+ab.dataset.app], L=A[lang];
    const btn = A.url ? `<a class="btn gold sm" href="${A.url}" target="_blank" rel="noopener">${t("gp")}</a>` : `<span class="btn sm off" aria-disabled="true">${t("soon")}</span>`;
    openDialog(`<div class="dlg-top app-d">${appIcon(A)}<div style="display:grid;gap:8px;min-width:0"><h3>${esc(A.n)}</h3><p class="sub">${esc(L[0])}</p><div>${btn}</div></div></div><p>${esc(L[1])}</p>`);
    return;
  }
  const lb = e.target.closest(".lang button");
  if (lb){ lang = lb.dataset.lang; try{localStorage.setItem("ns-lang",lang)}catch(err){} if(!goLang()) render(); }
});


const navLinks=[...document.querySelectorAll("nav.main a")];
const secs=["top","books","apps","courses","about"].map(id=>document.getElementById(id));
let navTick=false; addEventListener("scroll",()=>{ if(navTick) return; navTick=true; requestAnimationFrame(()=>{ navTick=false; let cur=0; secs.forEach((s,i)=>{ if(s && s.getBoundingClientRect().top<160) cur=i; }); navLinks.forEach((a,i)=>a.classList.toggle("on",i===cur)); }); },{passive:true});

(function(){
  const dlgL=document.getElementById("lp"), grid=document.getElementById("lp-grid");
  document.getElementById("lp-globe").src=LP_GLOBE;
  let pick=lang;
  function paint(){
    const s=LP_TXT[lang]||LP_TXT.en;
    document.getElementById("lp-title").textContent=s[0]; document.getElementById("lp-sub").textContent=s[1]; document.getElementById("lp-go-t").textContent=s[2];
    document.getElementById("lp-close").setAttribute("aria-label", t("close"));
    grid.innerHTML=LP_LANGS.map(([c,en,nat])=>`<button class="lp-btn" type="button" role="radio" aria-checked="${c===pick}" data-lg="${c}" lang="${c}"><img loading="lazy" decoding="async" src="${LP_FLAGS[c]}" alt=""><span class="nm"><b>${en}</b>${nat!==en?`<small>${nat}</small>`:""}</span><span class="ck"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></button>`).join("");
  }
  function open(){ pick=lang; paint(); if(dlgL.showModal) dlgL.showModal(); else dlgL.setAttribute("open",""); const c=grid.querySelector('[aria-checked="true"]'); if(c) c.focus(); }
  function close(){ if(dlgL.close) dlgL.close(); else dlgL.removeAttribute("open"); }
  document.getElementById("lang-open").addEventListener("click", open);
  document.getElementById("lp-close").addEventListener("click", close);
  dlgL.addEventListener("click", e=>{ if(e.target===dlgL) close(); });
  grid.addEventListener("click", e=>{ const b=e.target.closest(".lp-btn"); if(!b) return; pick=b.dataset.lg; grid.querySelectorAll(".lp-btn").forEach(x=>x.setAttribute("aria-checked", x===b)); });
  grid.addEventListener("dblclick", e=>{ const b=e.target.closest(".lp-btn"); if(b){ lang=b.dataset.lg; saveLang(); close(); if(!goLang()) render(); } });
  document.getElementById("lp-go").addEventListener("click", ()=>{ lang=pick; saveLang(); close(); if(!goLang()) render(); });
})();
const FX = k => ((FEAT[lang] && FEAT[lang][k]) || FEAT.en[k] || "");
const TOPICS = {
  overthink:{b:0,a:1,c:0,p:"thought"}, worry:{b:1,a:2,c:4,p:"breath"}, decide:{b:4,a:3,c:5,p:"signal"}, intuition:{b:3,a:0,c:2,p:"signal"},
  habits:{b:2,a:4,c:null,p:"thought"}, stress:{b:1,a:2,c:3,p:"breath"}, goals:{b:6,a:6,c:1,p:"signal"}, weight:{b:5,a:12,c:null,p:"breath"}
};
const PATHS = [{t:"path1",b:0,a:1,c:0},{t:"path2",b:4,a:3,c:5},{t:"path3",b:1,a:2,c:3}];
const LOTUS = '<svg class="lotus" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="lotus-g" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".5" stop-color="#FFC93C" stop-opacity=".55"/><stop offset="1" stop-color="#FFC93C" stop-opacity="0"/></radialGradient><linearGradient id="lotus-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1B0"/><stop offset="1" stop-color="#F2A31A"/></linearGradient></defs><circle cx="50" cy="58" r="40" fill="url(#lotus-g)"/><g fill="url(#lotus-p)" stroke="#FFE9A6" stroke-width=".8"><path d="M50 22c8 9 9 22 0 38-9-16-8-29 0-38z"/><path d="M50 60c-6-12-16-18-28-18 2 13 12 19 28 18z"/><path d="M50 60c6-12 16-18 28-18-2 13-12 19-28 18z"/><path d="M50 60c-10-6-22-6-32 0 10 7 22 7 32 0z" opacity=".85"/><path d="M50 60c10-6 22-6 32 0-10 7-22 7-32 0z" opacity=".85"/></g><g fill="#FFF8D8"><circle cx="20" cy="22" r=".9"/><circle cx="80" cy="18" r="1.1"/><circle cx="72" cy="80" r=".8"/><circle cx="26" cy="78" r="1"/><circle cx="86" cy="50" r=".7"/><circle cx="12" cy="52" r=".8"/></g></svg>';
const SUN = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="9" fill="#fff"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2"/></g></svg>';
const appBtn = a => isSoon(a) ? soonBtn() : a.url ? `<a class="btn gold sm" href="${a.url}" target="_blank" rel="noopener">${t("gp")}</a>` : `<span class="btn sm off" aria-disabled="true">${t("soon")}</span>`;
const bookHead = i => ((BOOK_TXT[lang]||BOOK_TXT.en)[i]||{}).head || "";
const appHead = i => ((APP_TXT[lang]||APP_TXT.en)[i]||{}).head || "";
function courseBtn(c){ return c.url ? `<a class="btn gold sm" href="${c.url}" target="_blank" rel="noopener">${t("join_course")}</a>` : `<span class="pill soon">${t("status_soon")}</span>`; }

/* quiz */
const QZ = {step:1, topic:null, fmt:null, time:null};
function qzOpts(list, key){ return `<div class="qz-opts${list.length<4?' one':''}">${list.map(([v,l])=>`<button type="button" class="qz-opt" data-k="${key}" data-v="${v}">${esc(FX(l))}</button>`).join("")}</div>`; }
function renderQuiz(){
  const el=document.getElementById("quiz"); if(!el) return;
  if(QZ.step<=3){
    const q = QZ.step===1 ? ["q1", qzOpts(Object.keys(TOPICS).map(k=>[k,"t_"+k]),"topic")]
            : QZ.step===2 ? ["q2", qzOpts([["book","f_book"],["app","f_app"],["course","f_course"]],"fmt")]
            : ["q3", qzOpts([["2","m_2"],["15","m_15"],["30","m_30"]],"time")];
    el.innerHTML = `<div class="qz-top"><span class="qz-step">${esc(FX("q_step").replace("{n}",QZ.step))}</span>${QZ.step>1?`<button type="button" class="qz-link" id="qz-back"><span class="arr">←</span> ${esc(FX("q_back"))}</button>`:""}</div>
      <div class="qz-bar"><i style="width:${(QZ.step-1)/3*100+8}%"></i></div><h3 class="qz-q">${esc(FX(q[0]))}</h3>${q[1]}`;
    return;
  }
  const T0=TOPICS[QZ.topic], b=BOOKS[T0.b], a=APPS[T0.a], c=T0.c!==null?COURSES[T0.c]:null;
  const cards={
    book:`<div class="qz-card" data-kind="book">${cov(b)?`<img loading="lazy" decoding="async" class="book" src="${cov(b)}" alt="">`:`<span class="cv">📖</span>`}<div><small>${esc(FX("r_book"))}</small><b>${esc(b[lang].t)}</b><p>${esc(bookHead(T0.b))}</p>${buyBtn(b)}</div></div>`,
    app:`<div class="qz-card" data-kind="app">${appIcon(a)}<div><small>${esc(FX("r_app"))}</small><b>${esc(a.n)}</b><p>${esc(appHead(T0.a))}</p>${appBtn(a)}</div></div>`,
    course: c ? `<div class="qz-card" data-kind="course"><span class="cv">✦</span><div><small>${esc(FX("r_course"))}</small><b>${esc(c[lang][0])}</b><p>${esc(c[lang][1])}</p>${courseBtn(c)}</div></div>` : ""
  };
  let order=[QZ.fmt, ...["book","app","course"].filter(x=>x!==QZ.fmt)].filter(k=>cards[k]);
  const html=order.map((k,i)=> i===0 ? cards[k].replace('class="qz-card"','class="qz-card best"').replace('<div><small>',`<span class="badge">${esc(FX("r_best"))}</span><div><small>`) : cards[k]).join("");
  el.innerHTML = `<div class="qz-res"><div class="qz-bar"><i style="width:100%"></i></div><h3>${esc(FX("r_title"))}</h3><p class="qz-tip">${esc(FX("r_tip_"+QZ.time))}</p><div class="qz-cards">${html}</div>
    <div class="qz-acts"><a class="btn sm" href="#practice" id="qz-try">${esc(FX("r_try"))} <span class="arr">→</span></a><button type="button" class="qz-link" id="qz-restart">↺ ${esc(FX("q_restart"))}</button></div></div>`;
}
document.addEventListener("click", e=>{
  const o=e.target.closest(".qz-opt");
  if(o){ QZ[o.dataset.k]=o.dataset.v; QZ.step++; renderQuiz(); const f=document.querySelector("#quiz .qz-opt, #quiz .qz-res h3"); if(f&&f.focus) f.setAttribute("tabindex","-1"), f.focus({preventScroll:true}); return; }
  if(e.target.closest("#qz-back")){ QZ.step=Math.max(1,QZ.step-1); renderQuiz(); return; }
  if(e.target.closest("#qz-restart")){ Object.assign(QZ,{step:1,topic:null,fmt:null,time:null}); renderQuiz(); return; }
  if(e.target.closest("#qz-try")){ const p=TOPICS[QZ.topic]; if(p) showTab(p.p); }
});

/* practice tabs */
function showTab(name){
  ["breath","signal","thought"].forEach(n=>{ document.getElementById("tab-"+n).setAttribute("aria-selected", n===name); document.getElementById("pp-"+n).hidden = n!==name; });
  if(name!=="breath") brStop(false);
}
document.querySelector(".pr-tabs").addEventListener("click", e=>{ const b=e.target.closest("[data-tab]"); if(b) showTab(b.dataset.tab); });
document.querySelector(".pr-tabs").addEventListener("keydown", e=>{
  if(e.key!=="ArrowRight" && e.key!=="ArrowLeft") return;
  const tabs=[...document.querySelectorAll(".pr-tabs [role=tab]")]; let i=tabs.findIndex(x=>x.getAttribute("aria-selected")==="true");
  i=(i+(e.key==="ArrowRight"?1:-1)+3)%3; if(document.documentElement.dir==="rtl") {}
  showTab(tabs[i].dataset.tab); tabs[i].focus();
});

/* breathing */
const BR = {mode:"box", run:false, timer:null, left:120, phase:0, sec:0};
const BR_PAT = {box:[["b_in",4],["b_hold",4],["b_out",4],["b_hold",4]], "478":[["b_in",4],["b_hold",7],["b_out",8]]};
const brEl = id => document.getElementById(id);
function brPaint(){
  brEl("br-go").innerHTML = (BR.run?'<svg viewBox="0 0 24 24" aria-hidden="true" class="pl"><rect x="6" y="5" width="4.5" height="14" rx="1"/><rect x="13.5" y="5" width="4.5" height="14" rx="1"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true" class="pl"><path d="M7 4.5v15l12-7.5z"/></svg>')+"<span>"+esc(FX(BR.run ? "b_stop" : "b_start"))+"</span>";
  brEl("br-time").textContent = Math.floor(BR.left/60)+":"+String(BR.left%60).padStart(2,"0");
  if(!BR.run){ brEl("br-phase").textContent=""; brEl("br-count").textContent=""; if(!brEl("br-done").hidden) brEl("br-msg").textContent=""; else brEl("br-msg").textContent=FX("b_ready"); }
  document.querySelectorAll(".br-modes .chip").forEach(c=>c.setAttribute("aria-pressed", c.dataset.mode===BR.mode));
}
function brPhase(){
  const [k,s]=BR_PAT[BR.mode][BR.phase]; const c=brEl("br-circle");
  brEl("br-phase").textContent=FX(k); BR.sec=s; brEl("br-count").textContent=s;
  c.style.transitionDuration = s+"s";
  if(k==="b_in") c.style.transform="scale(1)"; else if(k==="b_out") c.style.transform="scale(.55)";
}
function brTick(){
  BR.left--; BR.sec--;
  if(BR.left<=0){ brStop(true); return; }
  if(BR.sec<=0){ BR.phase=(BR.phase+1)%BR_PAT[BR.mode].length; brPhase(); } else brEl("br-count").textContent=BR.sec;
  brEl("br-time").textContent = Math.floor(BR.left/60)+":"+String(BR.left%60).padStart(2,"0");
}
function brStart(){ BR.run=true; BR.left=120; BR.phase=0; brEl("br-done").hidden=true; brEl("br-msg").textContent=""; brPhase(); BR.timer=setInterval(brTick,1000); brPaint(); }
function brStop(done){
  clearInterval(BR.timer); BR.timer=null; const wasRun=BR.run; BR.run=false; const c=brEl("br-circle"); c.style.transitionDuration="1s"; c.style.transform="scale(.55)";
  if(done && wasRun){ BR.left=0; const d=brEl("br-done"); d.hidden=false; d.innerHTML=`<p>${esc(FX("b_done"))}</p><span>${esc(FX("b_more"))}</span><div class="row">${appBtn(APPS[2])}<a class="btn sm" href="https://t.me/nikolay_intuition" target="_blank" rel="noopener">${esc(FX("tg_follow"))}</a></div>`; }
  if(!done) BR.left=120;
  brPaint();
}
brEl("br-go").addEventListener("click", ()=> BR.run ? brStop(false) : brStart());
document.querySelector(".br-modes").addEventListener("click", e=>{ const c=e.target.closest(".chip"); if(!c) return; BR.mode=c.dataset.mode; if(BR.run){ brStop(false); } brPaint(); });

/* first signal */
const SG = {round:1, score:0, target:0, busy:false};
function sgDeal(){
  SG.target=Math.floor(Math.random()*4); SG.busy=false;
  brEl("sg-round").textContent=FX("s_round").replace("{n}",SG.round); brEl("sg-msg").textContent="";
  brEl("sg-cards").innerHTML=[0,1,2,3].map(i=>`<button type="button" class="sg-card" data-i="${i}" aria-label="${i+1}"><span class="cb">${LOTUS}</span></button>`).join("");
}
function sgReset(){ SG.round=1; SG.score=0; brEl("sg-done").hidden=true; brEl("sg-cards").hidden=false; brEl("sg-round").hidden=false; sgDeal(); }
brEl("sg-cards").addEventListener("click", e=>{
  const b=e.target.closest(".sg-card"); if(!b||SG.busy) return; SG.busy=true;
  const pick=+b.dataset.i, hit=pick===SG.target; if(hit) SG.score++;
  brEl("sg-cards").querySelectorAll(".sg-card").forEach((c,i)=>{ c.disabled=true; c.classList.add("open"); c.textContent=""; if(i===SG.target){ c.classList.add("win"); c.innerHTML=SUN; } if(i===pick) c.classList.add("picked"); });
  brEl("sg-msg").textContent=FX(hit?"s_hit":"s_miss");
  setTimeout(()=>{
    if(SG.round>=10){ brEl("sg-cards").hidden=true; brEl("sg-round").hidden=true; brEl("sg-msg").textContent="";
      const d=brEl("sg-done"); d.hidden=false; d.innerHTML=`<p>${esc(FX("s_score").replace("{n}",SG.score))}</p><span>${esc(FX("s_note"))}</span><span>${esc(FX("s_more"))}</span><div class="row">${appBtn(APPS[0])}<button type="button" class="btn sm" id="sg-again">${esc(FX("s_again"))}</button></div>`;
    } else { SG.round++; sgDeal(); }
  }, 1300);
});
document.addEventListener("click", e=>{ if(e.target.closest("#sg-again")) sgReset(); });

/* let the thought go */
const TH_ILL="/img/723a87e794.webp";
const TH = {step:0, word:""};
function renderThought(){
  const el=brEl("th"); if(!el) return;
  const dots=`<div class="th-dots">${[1,2,3,4].map(i=>`<i class="${i<=TH.step?'on':''}"></i>`).join("")}</div>`;
  const nextBtn=`<button type="button" class="btn gold" id="th-next">${esc(FX("th_next"))}</button>`;
  if(TH.step===0) el.innerHTML=`<p class="th-q th-intro">${esc(FX("th_intro"))}</p><div class="th-ill"><img loading="lazy" decoding="async" src="${TH_ILL}" alt=""></div><button type="button" class="pr-go" id="th-next"><svg viewBox="0 0 24 24" aria-hidden="true" class="pl"><path d="M7 4.5v15l12-7.5z"/></svg><span>${esc(FX("th_begin"))}</span></button>`;
  else if(TH.step===1) el.innerHTML=`${dots}<p class="th-q">${esc(FX("th_1"))}</p><input id="th-word" maxlength="40" placeholder="${esc(FX("th_ph"))}" value="${esc(TH.word)}">${nextBtn}`;
  else if(TH.step===2) el.innerHTML=`${dots}<p class="th-q">${esc(FX("th_2"))}</p>${nextBtn}`;
  else if(TH.step===3) el.innerHTML=`${dots}<p class="th-q">${esc(FX("th_3"))}</p><div class="th-float"><span class="th-word">${esc(TH.word||"…")}</span></div>${nextBtn}`;
  else if(TH.step===4) el.innerHTML=`${dots}<p class="th-q">${esc(FX("th_4"))}</p>${nextBtn}`;
  else el.innerHTML=`<div class="pr-done"><p>${esc(FX("th_done"))}</p><span>${esc(FX("th_more"))}</span><div class="row">${buyBtn(BOOKS[0])}<button type="button" class="btn sm" id="th-again">${esc(FX("s_again"))}</button></div></div>`;
}
document.addEventListener("click", e=>{
  if(e.target.closest("#th-next")){ const w=document.getElementById("th-word"); if(w) TH.word=w.value.trim(); TH.step++; renderThought(); const i=document.getElementById("th-word"); if(i) i.focus(); return; }
  if(e.target.closest("#th-again")){ TH.step=0; TH.word=""; renderThought(); }
});
document.addEventListener("keydown", e=>{ if(e.key==="Enter" && e.target.id==="th-word"){ e.preventDefault(); document.getElementById("th-next").click(); } });

/* paths */
function renderPaths(){
  const el=document.getElementById("paths-list"); if(!el) return;
  el.innerHTML=PATHS.map((p,pi)=>{ const b=BOOKS[p.b], a=APPS[p.a], c=COURSES[p.c];
    return `<article class="path"><h3>${esc(FX(p.t))}</h3><ol>
      <li>${cov(b)?`<img loading="lazy" decoding="async" class="book" src="${cov(b)}" alt="">`:`<span class="cv">📖</span>`}<div><small>${esc(FX("step_book"))}</small><b>${esc(b[lang].t)}</b></div></li>
      <li>${appIcon(a)}<div><small>${esc(FX("step_app"))}</small><b>${esc(a.n)}</b></div></li>
      <li><span class="cv">✦</span><div><small>${esc(FX("step_course"))}</small>${!c.url && typeof PATH_POSTS!=="undefined" && PATH_POSTS[pl()] && PATH_POSTS[pl()][pi] ? `<b><a href="${PATH_POSTS[pl()][pi][1]}">${esc(PATH_POSTS[pl()][pi][0])}</a></b>` : c.url ? `<b><a href="${c.url}" target="_blank" rel="noopener">${esc(c[lang][0])}</a></b>` : `<b>${esc(c[lang][0])}</b>`}</div></li>
    </ol><div class="go">${b.url||b.urlRu ? buyBtn(b).replace(/>[^<]*<\/a>$/, `>${esc(FX("path_start"))}</a>`) : ""}</div></article>`; }).join("");
}

function renderFeat(){
  document.querySelectorAll("[data-f]").forEach(el=>{ el.textContent=FX(el.dataset.f); });
  renderQuiz(); brPaint(); renderPaths(); renderThought();
  if(!brEl("sg-cards").children.length) sgReset(); else { brEl("sg-round").textContent=FX("s_round").replace("{n}",SG.round); }
}
const __render = render; render = function(){ __render(); renderFeat(); };

const FEAT={"en": {"nav_start": "Start here", "start_cta": "Not sure where to start? Find your next step in 30 seconds", "q_eyebrow": "Start here", "q_title": "Find your next step in 30 seconds", "q_lead": "Answer three quick questions and get a personal recommendation: a book, an app and a practice.", "q_step": "Question {n} of 3", "q1": "What troubles you most right now?", "q2": "How do you prefer to make changes?", "q3": "How much time can you give it each day?", "t_overthink": "My thoughts keep going in circles", "t_worry": "I worry and expect the worst", "t_decide": "It's hard to make decisions", "t_intuition": "I don't trust my intuition", "t_habits": "Bad habits and too much phone time", "t_stress": "Stress and tension", "t_goals": "I feel stuck and lack self-belief", "t_weight": "Weight and healthy eating", "f_book": "Read a book", "f_app": "Practice with an app", "f_course": "Follow a guided program", "m_2": "2–5 minutes", "m_15": "10–15 minutes", "m_30": "30 minutes or more", "q_back": "Back", "q_restart": "Start over", "r_title": "Your next step", "r_best": "Best match for you", "r_tip_2": "Even 2–5 minutes a day works. Start with a short daily practice in the app.", "r_tip_15": "10–15 minutes a day is enough for real change: one chapter or one exercise at a time.", "r_tip_30": "With 30 minutes a day you can combine all three: read, practice and follow the program.", "r_try": "Try a free 2-minute practice now", "r_book": "Book", "r_app": "App", "r_course": "Program", "p_eyebrow": "Free practice", "p_title": "Try it free — 2 minutes, right here", "p_lead": "Three short exercises from my books and apps. No installation, no sign-up.", "p_tab_breath": "Calm breathing", "p_tab_signal": "First signal", "p_tab_thought": "Let the thought go", "b_box": "Box 4-4-4-4", "b_478": "4-7-8", "b_start": "Start", "b_stop": "Stop", "b_in": "Inhale", "b_hold": "Hold", "b_out": "Exhale", "b_ready": "Sit comfortably, relax your shoulders and press Start", "b_left": "Time left", "b_done": "Well done. Notice how your body feels now.", "b_more": "Guided sessions, voice prompts and progress stats are in Breathing Exercises – Prana.", "s_intro": "Four cards lie face down. One of them hides the sun. Don't think — tap the first card your hand reaches for.", "s_round": "Round {n} of 10", "s_hit": "Yes! You felt it.", "s_miss": "Not this time. Notice what you felt just before choosing.", "s_score": "Your result: {n} of 10. Random guessing averages 2–3.", "s_note": "This is a game, not a test. What matters is learning to notice your first impulse.", "s_again": "Play again", "s_more": "Train your first signal every day in Intuition Trainer.", "th_intro": "A 60-second exercise from the book “Thoughts in Circles”.", "th_1": "Name the thought that keeps coming back — in one or two words.", "th_ph": "for example: work, money, that conversation", "th_2": "Say to yourself: “This is just a thought. I don't have to continue it.”", "th_3": "Watch it float away. You don't push it away — you simply don't follow it.", "th_4": "Come back to now: name three things you can see around you.", "th_next": "Next", "th_begin": "Begin", "th_done": "A thought doesn't need to be defeated. You can simply not continue it.", "th_more": "The full method and a 30-day program are in the book.", "paths_eyebrow": "Ready-made paths", "paths_title": "Choose your path", "paths_lead": "A book to understand, an app to practice every day, a program to make the change last.", "path1": "From racing thoughts to calm", "path2": "From doubt to confident decisions", "path3": "From stress to inner balance", "path_start": "Start with the book", "step_book": "Understand", "step_app": "Practice", "step_course": "Make it a habit", "tg_follow": "Get new free practices on Telegram"}, "fr": {"nav_start": "Commencer ici", "start_cta": "Vous ne savez pas par où commencer ? Trouvez votre prochaine étape en 30 secondes", "q_eyebrow": "Commencer ici", "q_title": "Trouvez votre prochaine étape en 30 secondes", "q_lead": "Répondez à trois questions rapides et recevez une recommandation personnalisée : un livre, une application et une pratique.", "q_step": "Question {n} sur 3", "q1": "Qu'est-ce qui vous pèse le plus en ce moment ?", "q2": "Comment préférez-vous changer les choses ?", "q3": "Combien de temps pouvez-vous y consacrer chaque jour ?", "t_overthink": "Mes pensées tournent en rond", "t_worry": "Je m'inquiète et j'imagine le pire", "t_decide": "J'ai du mal à prendre des décisions", "t_intuition": "Je ne fais pas confiance à mon intuition", "t_habits": "Mauvaises habitudes et trop de temps sur le téléphone", "t_stress": "Stress et tensions", "t_goals": "Je n'avance plus et je manque de confiance en moi", "t_weight": "Poids et alimentation saine", "f_book": "Lire un livre", "f_app": "Pratiquer avec une application", "f_course": "Suivre un programme guidé", "m_2": "2 à 5 minutes", "m_15": "10 à 15 minutes", "m_30": "30 minutes ou plus", "q_back": "Retour", "q_restart": "Recommencer", "r_title": "Votre prochaine étape", "r_best": "Le plus adapté pour vous", "r_tip_2": "Même 2 à 5 minutes par jour suffisent. Commencez par une courte pratique quotidienne dans l'application.", "r_tip_15": "10 à 15 minutes par jour suffisent pour un vrai changement : un chapitre ou un exercice à la fois.", "r_tip_30": "Avec 30 minutes par jour, vous pouvez tout combiner : lire, pratiquer et suivre le programme.", "r_try": "Essayez maintenant une pratique gratuite de 2 minutes", "r_book": "Livre", "r_app": "Application", "r_course": "Programme", "p_eyebrow": "Pratique gratuite", "p_title": "Essayez gratuitement — 2 minutes, ici même", "p_lead": "Trois courts exercices tirés de mes livres et applications. Sans installation, sans inscription.", "p_tab_breath": "Respiration apaisante", "p_tab_signal": "Premier signal", "p_tab_thought": "Laisser partir la pensée", "b_box": "Carré 4-4-4-4", "b_478": "4-7-8", "b_start": "Commencer", "b_stop": "Arrêter", "b_in": "Inspirez", "b_hold": "Retenez", "b_out": "Expirez", "b_ready": "Installez-vous confortablement, relâchez les épaules et appuyez sur Commencer", "b_left": "Temps restant", "b_done": "Bravo. Remarquez ce que ressent votre corps à présent.", "b_more": "Séances guidées, instructions vocales et statistiques de progression : tout est dans Breathing Exercises – Prana.", "s_intro": "Quatre cartes sont posées face cachée. L'une d'elles cache le soleil. Ne réfléchissez pas — touchez la première carte vers laquelle votre main se tend.", "s_round": "Manche {n} sur 10", "s_hit": "Oui ! Vous l'avez senti.", "s_miss": "Pas cette fois. Remarquez ce que vous avez ressenti juste avant de choisir.", "s_score": "Votre résultat : {n} sur 10. Le hasard donne en moyenne 2 à 3.", "s_note": "C'est un jeu, pas un test. L'essentiel est d'apprendre à remarquer votre première impulsion.", "s_again": "Rejouer", "s_more": "Entraînez votre premier signal chaque jour avec Intuition Trainer.", "th_intro": "Un exercice de 60 secondes tiré du livre « Pensées en boucle ».", "th_1": "Nommez la pensée qui revient sans cesse — en un ou deux mots.", "th_ph": "par exemple : travail, argent, cette conversation", "th_2": "Dites-vous : « Ce n'est qu'une pensée. Rien ne m'oblige à la poursuivre. »", "th_3": "Regardez-la s'éloigner. Vous ne la repoussez pas — vous ne la suivez simplement pas.", "th_4": "Revenez à l'instant présent : nommez trois choses que vous voyez autour de vous.", "th_next": "Suivant", "th_begin": "Commencer", "th_done": "Une pensée n'a pas besoin d'être vaincue. Vous pouvez simplement ne pas la poursuivre.", "th_more": "La méthode complète et un programme de 30 jours se trouvent dans le livre.", "paths_eyebrow": "Parcours tout prêts", "paths_title": "Choisissez votre parcours", "paths_lead": "Un livre pour comprendre, une application pour pratiquer chaque jour, un programme pour ancrer le changement.", "path1": "Des pensées qui s'emballent au calme", "path2": "Du doute aux décisions assurées", "path3": "Du stress à l'équilibre intérieur", "path_start": "Commencer par le livre", "step_book": "Comprendre", "step_app": "Pratiquer", "step_course": "En faire une habitude", "tg_follow": "Recevez de nouvelles pratiques gratuites sur Telegram"}};
function renderStory(){
  const el=document.getElementById("story"); if(!el || typeof STORY==="undefined") return;
  const S=STORY[lang]||STORY.en;
  let html=`<div class="eyebrow">${esc(S.eyebrow)}</div><h3 class="st-title">${esc(S.title)}</h3><div class="stats">${S.stats.map(([n,l])=>`<div class="stat"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>`;
  S.blocks.forEach(b=>{
    if(b.p) html+=`<p>${esc(b.p)}</p>`;
    else if(b.h) html+=`<h4>${esc(b.h)}</h4>`;
    else if(b.ul) html+=`<ul class="st-q">${b.ul.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
    else if(b.books) html+=`<ul class="st-items">${b.books.map(([i,tx])=>{ const B=BOOKS[i]; if(!B) return ""; const c=cov(B); return `<li>${c?`<img loading="lazy" decoding="async" class="book" src="${c}" alt="">`:"<span></span>"}<p><b>${esc(B[lang].t)}</b>${/^[：:]/.test(tx)?"":" "}${esc(tx)}</p></li>`; }).join("")}</ul>`;
    else if(b.apps) html+=`<ul class="st-items">${b.apps.map(([i,tx])=>{ const A=APPS[i]; if(!A) return ""; return `<li>${appIcon(A)}<p><b>${esc(A.n)}</b>${/^[：:]/.test(tx)?"":" "}${esc(tx)}</p></li>`; }).join("")}</ul>`;
    else if(b.final) html+=`<blockquote class="st-final">${b.final.map(x=>`<span>${esc(x)}</span>`).join("")}</blockquote>`;
  });
  el.innerHTML=html;
}
const __render2 = render; render = function(){ __render2(); renderStory(); };
const STORY={"en": {"eyebrow": "My story", "title": "More than 20 years of personal experience, turned into books, practices and apps", "stats": [["20+", "years of personal practice"], ["15+", "years of changing how I eat"], ["7", "books"], ["13", "apps"], ["30", "days in hands-on programs"], ["20", "site languages"]], "blocks": [{"p": "My name is Nikolay Shcherbakov. I write books about thinking, intuition, mindfulness, habits and personal change, and I create practical mobile apps."}, {"p": "My journey didn't begin with a wish to write books. It began with a wish to understand myself better — my thoughts, and what a person is truly capable of."}, {"p": "For more than 20 years I have been studying and practicing meditation, breathwork, affirmations, attention techniques and self-observation."}, {"p": "I have always been drawn to questions like these:"}, {"ul": ["Why do some thoughts help us move forward, while others keep us trapped in endless doubt?", "Why do we so often worry about a future that hasn't even arrived yet?", "Can we learn to hear our intuition more clearly?", "How do small daily actions gradually change our lives?"]}, {"p": "I didn't want to stop at beautiful theories. It mattered to me to test ideas against my own experience, watch the results, notice my mistakes and find what truly works in everyday life."}, {"h": "Why I started writing books"}, {"p": "Over time I gathered observations, exercises and practical methods that I wanted to share."}, {"p": "That is how my books came about — on intuition, decision-making, affirmations, intrusive thoughts and fear of the future. Each book is devoted to one specific problem."}, {"books": [[3, "helps you learn to notice the first inner signal."], [4, "— about the moments when fear and doubt get in the way of making a decision."], [2, "shares my many years of experience working with affirmations."], [0, "helps you relate differently to recurring thoughts, without getting pulled into an endless argument with them."], [1, "— about anxiety over the future and the skill of bringing your attention back to the present."]]}, {"p": "My experience of changing how I eat holds a special place. For more than 15 years I have lived without many everyday foods. This path has given me a chance to observe how habits, well-being and my relationship with my own body change."}, {"p": "I don't write to promise instant transformation. I write to give people clear tools they can practice on their own."}, {"h": "Why I started creating apps"}, {"p": "At some point I realized that reading a book isn't enough. We can learn a useful technique or feel inspired by a new idea, and a few days later slip back into old habits."}, {"p": "That's where the idea came from: mobile apps that help carry knowledge into everyday life. You don't need to reread a whole chapter every time to remember your breathing, your attention or how to make a decision. You can open the app, do a short practice and get on with your day."}, {"apps": [[1, "— to bring your attention back to the present moment."], [2, "— to use breathing practices to relax and restore a sense of calm."], [0, "— to train your attention to the first intuitive answer."], [3, "— to make decisions more consciously."], [4, "— to reduce the distracting pull of your phone and take your time back."]]}, {"p": "Gradually, other projects followed, focused on habits, everyday tasks and personal growth."}, {"h": "My core principle"}, {"p": "I'm convinced that change doesn't always require complex systems or hours of practice. Sometimes it's enough to notice a thought, take a few mindful breaths, pause before a habitual reaction or take one small action."}, {"p": "That's why my books and apps are built around simple, practical steps. My goal is to help people get lost in their thoughts less, understand themselves better and find more calm and clarity in everyday life."}, {"p": "I keep learning, experimenting, writing and creating new tools. Because working on yourself isn't a destination — it's a path that continues every single day."}, {"final": ["Don't pay with today for a future that doesn't exist yet.", "Life is happening now.", "And right now is when you can take the next step."]}]}, "fr": {"eyebrow": "Mon histoire", "title": "Plus de 20 ans d'expérience personnelle que je transforme en livres, en pratiques et en applications", "stats": [["20+", "ans de pratique personnelle"], ["15+", "ans à faire évoluer mon alimentation"], ["7", "livres"], ["13", "applications"], ["30", "jours de programmes pratiques"], ["20", "langues sur le site"]], "blocks": [{"p": "Je m'appelle Nikolay Shcherbakov. Je suis l'auteur de livres sur la pensée, l'intuition, la pleine conscience, les habitudes et le changement personnel, et je crée aussi des applications mobiles pratiques."}, {"p": "Mon chemin n'a pas commencé par l'envie d'écrire des livres. Il a commencé par le désir de mieux me comprendre, de comprendre mes pensées et ce dont l'être humain est capable."}, {"p": "Depuis plus de 20 ans, j'étudie et je pratique la méditation, les exercices de respiration, les affirmations, ainsi que des techniques d'attention et d'observation de soi."}, {"p": "Certaines questions m'ont toujours habité :"}, {"ul": ["Pourquoi certaines pensées nous aident-elles à avancer, alors que d'autres nous font douter sans fin ?", "Pourquoi nous inquiétons-nous si souvent d'un avenir qui n'est pas encore arrivé ?", "Peut-on apprendre à mieux entendre son intuition ?", "Comment de petites actions quotidiennes transforment-elles peu à peu notre vie ?"]}, {"p": "Je ne voulais pas m'en tenir à de belles théories. Il était important pour moi de mettre les idées à l'épreuve de ma propre expérience, d'observer les résultats, de repérer mes erreurs et de trouver ce qui peut vraiment s'appliquer au quotidien."}, {"h": "Pourquoi j'ai commencé à écrire des livres"}, {"p": "Au fil du temps, j'ai accumulé des observations, des exercices et des méthodes pratiques que j'ai eu envie de partager."}, {"p": "C'est ainsi que sont nés des livres sur l'intuition, la prise de décision, les affirmations, les pensées obsédantes et la peur de l'avenir. Chaque livre est consacré à un problème précis."}, {"books": [[3, "vous aide à apprendre à remarquer le premier signal intérieur."], [4, "— sur ces situations où la peur et le doute empêchent de prendre une décision."], [2, "raconte mes nombreuses années d'expérience avec les affirmations."], [0, "vous aide à voir autrement les pensées qui reviennent sans cesse, sans vous lancer avec elles dans une dispute sans fin."], [1, "— sur l'anxiété face à l'avenir et l'art de ramener son attention au présent."]]}, {"p": "Mon expérience du changement d'alimentation occupe une place à part. Depuis plus de 15 ans, je vis sans de nombreux aliments habituels. Ce chemin m'a permis d'observer comment évoluent les habitudes, le bien-être et la relation à son propre corps."}, {"p": "Je n'écris pas pour promettre des changements instantanés, mais pour offrir des outils clairs que chacun peut pratiquer par lui-même."}, {"h": "Pourquoi j'ai commencé à créer des applications"}, {"p": "À un moment donné, j'ai compris qu'il ne suffit pas de lire un livre. On peut découvrir une technique utile, être inspiré par une idée nouvelle… et, quelques jours plus tard, retomber dans ses anciennes habitudes."}, {"p": "C'est ainsi qu'est née l'idée de créer des applications mobiles qui aident à faire entrer ces connaissances dans la vie de tous les jours. Inutile de relire tout un chapitre pour penser à sa respiration, à son attention ou à une décision à prendre. Il suffit d'ouvrir l'application, de faire une courte pratique et de poursuivre sa journée."}, {"apps": [[1, "— pour ramener votre attention au moment présent."], [2, "— pour vous détendre et retrouver votre calme grâce aux exercices de respiration."], [0, "— pour entraîner votre attention à la première réponse intuitive."], [3, "— pour prendre des décisions de façon plus consciente."], [4, "— pour réduire l'emprise distrayante du téléphone et reprendre du temps pour vous."]]}, {"p": "Peu à peu, d'autres projets ont vu le jour, consacrés aux habitudes, aux tâches du quotidien et au développement personnel."}, {"h": "Mon principe essentiel"}, {"p": "Je suis convaincu que le changement ne demande pas toujours des systèmes complexes ni des heures d'entraînement. Parfois, il suffit de remarquer une pensée, de prendre quelques respirations conscientes, de s'arrêter avant une réaction habituelle ou d'accomplir une seule petite action."}, {"p": "C'est pourquoi mes livres et mes applications reposent sur des étapes simples et concrètes. Mon objectif : aider chacun à moins se perdre dans ses pensées, à mieux se comprendre et à trouver plus de calme et de clarté au quotidien."}, {"p": "Je continue d'apprendre, d'expérimenter, d'écrire et de créer de nouveaux outils. Car le travail sur soi n'est pas une destination, mais un chemin qui se poursuit chaque jour."}, {"final": ["Ne payez pas de votre aujourd'hui un avenir qui n'existe pas encore.", "La vie, c'est maintenant.", "Et c'est maintenant que vous pouvez faire le pas suivant."]}]}};
BOOKS[0].imgRu="/img/b7c4e3b871.webp";
const EXTRA={"en": {"ed_en": "English edition", "ed_ru": "Russian edition", "read_free": "Read a free excerpt", "android": "Android", "ios_note": "Not on iPhone yet — get the news on Telegram", "back_books": "All books", "pairs": "Goes well with", "copy_link": "Copy link", "link_copied": "Link copied"}, "fr": {"ed_en": "Édition en anglais", "ed_ru": "Édition en russe", "read_free": "Lire un extrait gratuit", "android": "Android", "ios_note": "Pas encore sur iPhone — suivez les nouvelles sur Telegram", "back_books": "Tous les livres", "pairs": "Se combine bien avec", "copy_link": "Copier le lien", "link_copied": "Lien copié"}};
for(const lg in EXTRA){ if(T[lg]) Object.assign(T[lg],EXTRA[lg]); }
const SLUGS=["thoughts-in-circles","what-if-everything-turns-out-well","destiny-to-order","the-intuition-code","the-right-choice","minus-25-kg","open-up-to-your-dreams","anatomy-of-a-profitable-store"];
const BOOK_PAIRS=[[1,0],[2,4],[6,1],[0,2],[3,5],[12,null],[0,2]];
function bookLink(b){ const ru=lang==="ru"&&b.urlRu; return ru?{url:b.urlRu,store:b.storeRu}:{url:b.url,store:b.store}; }
function hasEn(b){ return (b.url&&b.store!=="Литрес")||(b.urlRu&&b.url&&b.store!=="Литрес")?1:0; }
function edPill(b){ const l=bookLink(b); if(!l.url) return ""; return `<span class="ed">${l.store==="Литрес"?"🇷🇺 "+esc(t("ed_ru")):"🇬🇧 "+esc(t("ed_en"))}</span>`; }
function exBtn(b){ const l=bookLink(b); return l.url?`<a class="btn sm ghost2" href="${l.url}" target="_blank" rel="noopener">${esc(t("read_free"))}</a>`:""; }
function renderBookPage(i){
  const b=BOOKS[i], L=b[lang], x=(BOOK_TXT[lang]||BOOK_TXT.en)[i]||{head:"",desc:""}, c=cov(b), pr=BOOK_PAIRS[i]||[];
  const A=APPS[pr[0]], C=pr[1]!=null?COURSES[pr[1]]:null;
  const appCard = A ? (()=>{ const ax=(APP_TXT[lang]||APP_TXT.en)[pr[0]]||{head:"",desc:""}; return `<article class="appc">${appIcon(A)}<div class="appc-b"><b>${esc(A.n)} <span class="plat">${t("android")}</span>${freeTag(A)}</b><h3>${esc(ax.head)}</h3><p>${esc(ax.desc)}</p><div class="appc-a">${appBtn(A)}</div></div></article>`; })() : "";
  const courseCard = C ? `<article class="course"><div class="meta"><span class="pill">${C.d30?t("days30"):t("program")}</span>${C.url?`<span class="pill open">${t("status_open")}</span>`:`<span class="pill soon">${t("status_soon")}</span>`}</div><h3>${esc(C[lang][0])}</h3><p>${esc(C[lang][1])}</p>${C.url?`<div><a class="btn gold sm" href="${C.url}" target="_blank" rel="noopener">${t("join_course")}</a></div>`:""}</article>` : "";
  document.getElementById("bookpage-in").innerHTML = `<a class="bp-back" href="#books"><span class="arr">←</span> ${esc(t("back_books"))}</a>
    <div class="bp"><div class="bp-cov">${c?`<img loading="lazy" decoding="async" src="${c}" alt="${esc(L.t)}">`:genCover(b,i)}</div>
    <div class="bp-main">${edPill(b)}<h1>${esc(L.t)}</h1>${rvBadge(i,true)}<p class="pain">${esc(x.head)}</p><p class="lead">${esc(x.desc)}</p>
      <div class="bp-acts">${buyStack(b,"btn gold")}${exBtn(b)}<button type="button" class="linkbtn" id="bp-copy">🔗 ${esc(t("copy_link"))}</button></div>
      ${L.s?`<p class="sub">${esc(L.s)}</p>`:""}${(L.d||[]).map(p=>`<p class="d">${esc(p)}</p>`).join("")}${L.q?`<blockquote>${esc(L.q)}</blockquote>`:""}
    </div></div>
    ${appCard||courseCard?`<div class="bp-pairs"><h2>${esc(t("pairs"))}</h2><div class="grid">${appCard}${courseCard}</div></div>`:""}`;
  document.title = L.t + " — Nikolay Shcherbakov";
}
let wasBook=false;
function route(){
  const m=location.hash.match(/^#book-([a-z0-9-]+)$/), i=m?SLUGS.indexOf(m[1]):-1;
  document.body.classList.toggle("route-book", i>=0);
  if(i>=0){ location.replace(bookHref(i)); return; renderBookPage(i); if(!wasBook) window.scrollTo(0,0); wasBook=true; return; }
  document.title=__T0;
  if(wasBook){ wasBook=false; const tg=document.getElementById(location.hash.slice(1)); if(tg) tg.scrollIntoView(); }
}
addEventListener("hashchange", route);
document.addEventListener("click", e=>{
  const bb=e.target.closest("[data-book]"); if(!bb) return;
  e.preventDefault(); e.stopPropagation(); location.href=bookHref(+bb.dataset.book);
}, true);
document.addEventListener("click", async e=>{
  const c=e.target.closest("#bp-copy"); if(!c) return;
  try{ await navigator.clipboard.writeText(location.href); c.textContent="✓ "+t("link_copied"); }catch(err){ c.textContent=location.href; }
});
const __render3 = render; render = function(){ __render3(); rvSummary(); if(document.body.classList.contains("route-book")) route(); };

APPS.forEach(a=>{ if(a.k==="WHY"){ a.img="/img/a69e9fd36a.webp"; a.url="https://play.google.com/store/apps/details?id=com.nikolay.why"; } });
const ML_TXT={"en": {"ml_title": "Free practices by email", "ml_lead": "Short exercises, new books and apps — about twice a month.", "ml_ph": "Your email", "ml_btn": "Subscribe", "ml_ok": "Almost done! Check your inbox and confirm your subscription.", "ml_note": "No spam. Unsubscribe anytime.", "ml_bad": "Enter a valid email address.", "ml_err": "Couldn't subscribe right now. Please try again later or join on Telegram."}, "fr": {"ml_title": "Pratiques gratuites par e-mail", "ml_lead": "Exercices courts, nouveaux livres et applis — environ deux fois par mois.", "ml_ph": "Votre e-mail", "ml_btn": "S'abonner", "ml_ok": "Presque fini ! Vérifiez votre boîte mail et confirmez votre inscription.", "ml_note": "Pas de spam. Désinscription à tout moment.", "ml_bad": "Saisissez une adresse e-mail valide.", "ml_err": "Impossible de vous inscrire pour le moment. Réessayez plus tard ou rejoignez-nous sur Telegram."}};
for(const lg in ML_TXT){ if(T[lg]) Object.assign(T[lg],ML_TXT[lg]); }
const ML_URL="https://assets.mailerlite.com/jsonp/2795156/forms/204109170489689154/subscribe";
(function(){
  const f=document.getElementById("ml-form"); if(!f) return;
  const inp=document.getElementById("ml-email"), msg=document.getElementById("ml-msg"), btn=document.getElementById("ml-btn");
  const paintPh=()=>{ inp.placeholder=t("ml_ph"); };
  const __r=render; render=function(){ __r(); paintPh(); };
  paintPh();
  f.addEventListener("submit", async e=>{
    e.preventDefault();
    const em=inp.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){ msg.className="ml-msg err"; msg.textContent=t("ml_bad"); inp.focus(); return; }
    btn.disabled=true; msg.className="ml-msg"; msg.textContent="…";
    const body=new URLSearchParams({"fields[email]":em,"ml-submit":"1","anticsrf":"true"});
    try{
      await fetch(ML_URL,{method:"POST",mode:"no-cors",body});
      f.classList.add("done"); msg.className="ml-msg ok"; msg.textContent=t("ml_ok");
    }catch(err){
      msg.className="ml-msg err"; msg.innerHTML=esc(t("ml_err"))+' <a href="https://t.me/nikolayintuition" target="_blank" rel="noopener">Telegram →</a>';
    }finally{ btn.disabled=false; }
  });
})();

const CT_TXT={"en": {"ct_note": "Write to me — I read every message.", "ct_mail": "Email me", "ct_copy": "Copy address", "ct_copied": "Address copied", "ct_tg": "Or follow the Telegram channel"}, "fr": {"ct_note": "Écrivez-moi — je lis chaque message.", "ct_mail": "M'écrire", "ct_copy": "Copier l'adresse", "ct_copied": "Adresse copiée", "ct_tg": "Ou suivez la chaîne Telegram"}};
for(const lg in CT_TXT){ if(T[lg]) Object.assign(T[lg],CT_TXT[lg]); }
document.getElementById("ct-copy")?.addEventListener("click", async e=>{
  const b=e.currentTarget, a="hello@nikolayshcherbakov.com";
  try{ await navigator.clipboard.writeText(a); b.textContent="✓ "+t("ct_copied"); setTimeout(()=>{ b.textContent=t("ct_copy"); },2500); }
  catch(err){ const r=document.createRange(); r.selectNodeContents(document.getElementById("ct-addr")); const s=getSelection(); s.removeAllRanges(); s.addRange(r); }
});

const CF_TXT={"en": {"cf_sending": "Sending…", "cf_ok": "Thank you! Your message has been sent. I'll reply to your email.", "cf_fail": "Couldn't send the message. Please try again later or write to me on Telegram.", "cf_tg": "Or write on Telegram"}, "fr": {"cf_sending": "Envoi…", "cf_ok": "Merci ! Votre message a été envoyé. Je vous répondrai par e-mail.", "cf_fail": "Le message n'a pas pu être envoyé. Réessayez plus tard ou écrivez-moi sur Telegram.", "cf_tg": "Ou écrivez-moi sur Telegram"}};
for(const lg in CF_TXT){ if(T[lg]) Object.assign(T[lg],CF_TXT[lg]); }
(function(){
  const f=document.getElementById("contact-form"); if(!f) return;
  const msg=document.getElementById("cf-msg"), btn=document.getElementById("cf-btn");
  f.addEventListener("submit", async e=>{
    e.preventDefault();
    const name=f.name.value.trim(), email=f.email.value.trim(), text=f.message.value.trim();
    if(!name || !text || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ msg.className="cf-msg err"; msg.textContent=t("f_err"); return; }
    if(document.getElementById("cf-bot").checked) return;
    btn.disabled=true; msg.className="cf-msg"; msg.textContent=t("cf_sending");
    try{
      const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({access_key:"b9e900ae-aaca-4c7c-9569-b0e3089bacbb",subject:"Сообщение с сайта nikolayshcherbakov.com",from_name:"nikolayshcherbakov.com",name,email,message:text,language:lang,botcheck:false})});
      const d=await r.json().catch(()=>({}));
      if(!r.ok || d.success===false) throw new Error(d.message||r.status);
      f.classList.add("done"); msg.className="cf-msg ok"; msg.textContent=t("cf_ok"); f.reset();
    }catch(err){ msg.className="cf-msg err"; msg.textContent=t("cf_fail"); }
    finally{ btn.disabled=false; }
  });
})();

/* GoatCounter: private stats — outbound clicks and book pages */
(function(){
  const gc=(path,title)=>{ try{ if(window.goatcounter && window.goatcounter.count) window.goatcounter.count({path,title,event:true}); }catch(e){} };
  const slug=s=>String(s||"").toLowerCase().replace(/[^a-z0-9а-яё]+/gi,"-").replace(/^-|-$/g,"").slice(0,60);
  document.addEventListener("click", e=>{
    const a=e.target.closest("a[href]"); if(!a) return;
    const u=a.href; let kind=null;
    if(/play\.google\.com/.test(u)) kind="google-play";
    else if(/litres\.ru/.test(u)) kind="litres";
    else if(/(^https?:\/\/)?(a\.co|[^\/]*amazon\.)/.test(u)) kind="amazon";
    else if(/t\.me\//.test(u)) kind="telegram";
    if(!kind) return;
    let what="";
    const card=a.closest(".appc,.qz-card,.bookc,.bp,.path,.st-items li");
    if(kind==="google-play"){ const m=u.match(/id=([\w.]+)/); what=m?m[1].replace(/^com\.(nikolay\.)?/,""):""; }
    else if(kind==="telegram"){ what=u.split("t.me/")[1]||""; }
    else { const b=card&&card.querySelector("h1,b,h3"); what=b?b.textContent:""; }
    const where=a.closest("section,[id]"); const from=where?(where.id||""):"";
    gc("click/"+kind+"/"+slug(what), kind+" · "+(what||"")+(from?" · from "+from:""));
  }, true);
  const f1=document.getElementById("ml-form"); if(f1) f1.addEventListener("submit",()=>gc("event/subscribe-email","Email subscription"));
  const f2=document.getElementById("contact-form"); if(f2) f2.addEventListener("submit",()=>gc("event/contact-message","Contact form sent"));
  document.addEventListener("click", e=>{ const o=e.target.closest(".qz-opt"); if(o && o.dataset.k==="time") gc("event/quiz-finished/"+(QZ.topic||""),"Quiz finished: "+(QZ.topic||"")); 
    const tb=e.target.closest(".pr-tabs [data-tab]"); if(tb) gc("event/practice/"+tb.dataset.tab,"Practice opened: "+tb.dataset.tab);
    if(e.target.closest("#br-go") && !BR.run) gc("event/practice/breath-start","Breathing started"); });
  addEventListener("hashchange", ()=>{ const m=location.hash.match(/^#book-([a-z0-9-]+)$/); if(m) setTimeout(()=>{ try{ window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:"/book/"+m[1], title:"Book page: "+m[1]}); }catch(e){} },50); });
})();

/* Start language: 1) ?lang= in the ad link, 2) the visitor's earlier choice, 3) the phone's language, 4) English */
function saveLang(){ try{ localStorage.setItem("ns-lang",lang); }catch(err){} }
(function(){
  const ok=c=>LP_LANGS.some(x=>x[0]===c);
  const norm=c=>{ c=String(c||"").toLowerCase().split(/[-_]/)[0]; return ({iw:"he",in:"id",ua:"uk"})[c]||c; };
  if(PATH_LANG && ok(PATH_LANG)){ lang=PATH_LANG; saveLang(); return; }
  let q=""; try{ q=norm(new URLSearchParams(location.search).get("lang")); }catch(err){}
  if(ok(q)){ lang=q; saveLang(); return; }
  let s=""; try{ s=localStorage.getItem("ns-lang")||""; }catch(err){}
  if(ok(s)){ lang=s; return; }
  const list=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language];
  for(const c of list){ const n=norm(c); if(ok(n)){ lang=n; return; } }
  lang="en";
})();
render();
route();

/* On Android phones open Google Play links straight in the Play Store app (market://), with the web page as a fallback */
window.nsGo=window.nsGo||function(u){ location.href=u; };
document.addEventListener("click",function(e){
  if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey) return;
  const a=e.target.closest&&e.target.closest('a[href*="play.google.com/store/apps/details"]'); if(!a) return;
  const ua=navigator.userAgent, isAndroid=/Android/i.test(ua)||(navigator.userAgentData&&navigator.userAgentData.platform==="Android")||(/Linux/i.test(ua)&&!/CrOS/i.test(ua)&&navigator.maxTouchPoints>0);
  if(!isAndroid) return;
  let id=""; try{ id=new URL(a.href).searchParams.get("id")||""; }catch(err){} if(!/^[\w.]+$/.test(id)) return;
  e.preventDefault(); const web=a.href; let left=false;
  const onHide=()=>{ if(document.hidden) left=true; }; document.addEventListener("visibilitychange",onHide);
  const inApp=/FBAN|FBAV|FB_IAB|Instagram/i.test(navigator.userAgent);
  window.nsGo(inApp ? "market://details?id="+id
    : "intent://details?id="+id+"#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url="+encodeURIComponent(web)+";end");
  setTimeout(()=>{ document.removeEventListener("visibilitychange",onHide); if(!left && !document.hidden) window.nsGo(web); },1600);
});

/* ===== Promo popup: the app or book of the day =====
   Default for everyone: PROMO_DEFAULT. An ad link can override it: ?promo=<slug>, or ?promo=none to switch it off. */
const PM_COURSE_BTN={"en": "Free course", "ru": "Бесплатный курс", "uk": "Безкоштовний курс", "ar": "دورة مجانية", "zh": "免费课程", "fr": "Cours gratuit", "de": "Kostenloser Kurs", "he": "קורס חינמי", "hi": "मुफ़्त कोर्स", "id": "Kursus gratis", "it": "Corso gratuito", "ja": "無料コース", "ko": "무료 강좌", "pt": "Curso gratuito", "es": "Curso gratuito", "tr": "Ücretsiz kurs", "bn": "বিনামূল্যে কোর্স", "mr": "मोफत कोर्स", "te": "ఉచిత కోర్సు", "ta": "இலவசப் பாடநெறி"};
const PROMO_DEFAULT="intuition-course";
const PROMO_EXTRA={"parent-lock": {"img": "/img/22073441a8.webp", "icons": [["#1E7BF2", "<circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\"/><path d=\"M12 7.5V12l3 2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>"], ["#7B4DF0", "<rect x=\"5\" y=\"5\" width=\"6\" height=\"6\" rx=\"1.6\" fill=\"#fff\"/><rect x=\"13\" y=\"5\" width=\"6\" height=\"6\" rx=\"1.6\" fill=\"#fff\"/><rect x=\"5\" y=\"13\" width=\"6\" height=\"6\" rx=\"1.6\" fill=\"#fff\"/><rect x=\"13\" y=\"13\" width=\"6\" height=\"6\" rx=\"1.6\" fill=\"#fff\"/>"], ["#20A845", "<path d=\"M12 4l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V7z\" fill=\"#fff\"/><path d=\"M8.8 12.2l2.2 2.2 4.2-4.4\" fill=\"none\" stroke=\"#20A845\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"], ["#F5891A", "<rect x=\"5\" y=\"12\" width=\"3.4\" height=\"7\" rx=\"1\" fill=\"#fff\"/><rect x=\"10.3\" y=\"8\" width=\"3.4\" height=\"11\" rx=\"1\" fill=\"#fff\"/><rect x=\"15.6\" y=\"5\" width=\"3.4\" height=\"14\" rx=\"1\" fill=\"#fff\"/>"], ["#EC3E8F", "<circle cx=\"8.5\" cy=\"7\" r=\"2.4\" fill=\"#fff\"/><circle cx=\"15.5\" cy=\"7\" r=\"2.4\" fill=\"#fff\"/><path d=\"M5 19v-6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v6zM12 19v-6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v6z\" fill=\"#fff\"/>"]], "feats": {"en": ["Screen time control", "App limits", "Safe use", "Reports & stats", "Healthy digital habits"], "ru": ["Контроль экранного времени", "Ограничение приложений", "Безопасное использование", "Отчёты и статистика", "Полезные цифровые привычки"], "uk": ["Контроль екранного часу", "Обмеження застосунків", "Безпечне користування", "Звіти й статистика", "Корисні цифрові звички"], "ar": ["التحكم في وقت الشاشة", "تقييد التطبيقات", "استخدام آمن", "تقارير وإحصاءات", "عادات رقمية صحية"], "zh": ["屏幕时间管理", "应用限制", "安全使用", "报告与统计", "健康的数字习惯"], "fr": ["Contrôle du temps d'écran", "Limites d'applis", "Usage sécurisé", "Rapports et statistiques", "Bonnes habitudes numériques"], "de": ["Bildschirmzeit steuern", "App-Limits", "Sichere Nutzung", "Berichte & Statistik", "Gesunde digitale Gewohnheiten"], "he": ["שליטה בזמן מסך", "הגבלת אפליקציות", "שימוש בטוח", "דוחות וסטטיסטיקה", "הרגלים דיגיטליים בריאים"], "hi": ["स्क्रीन टाइम नियंत्रण", "ऐप सीमाएँ", "सुरक्षित उपयोग", "रिपोर्ट और आँकड़े", "अच्छी डिजिटल आदतें"], "id": ["Kontrol waktu layar", "Batas aplikasi", "Penggunaan aman", "Laporan & statistik", "Kebiasaan digital sehat"], "it": ["Controllo del tempo schermo", "Limiti alle app", "Uso sicuro", "Report e statistiche", "Sane abitudini digitali"], "ja": ["スクリーンタイム管理", "アプリ制限", "安全な使い方", "レポートと統計", "健全なデジタル習慣"], "ko": ["화면 시간 관리", "앱 사용 제한", "안전한 사용", "보고서와 통계", "건강한 디지털 습관"], "pt": ["Controle do tempo de tela", "Limite de apps", "Uso seguro", "Relatórios e estatísticas", "Hábitos digitais saudáveis"], "es": ["Control del tiempo de pantalla", "Límites de apps", "Uso seguro", "Informes y estadísticas", "Hábitos digitales sanos"], "tr": ["Ekran süresi kontrolü", "Uygulama sınırları", "Güvenli kullanım", "Raporlar ve istatistikler", "Sağlıklı dijital alışkanlıklar"], "bn": ["স্ক্রিন টাইম নিয়ন্ত্রণ", "অ্যাপ সীমা", "নিরাপদ ব্যবহার", "রিপোর্ট ও পরিসংখ্যান", "ভালো ডিজিটাল অভ্যাস"], "mr": ["स्क्रीन टाइम नियंत्रण", "ॲप मर्यादा", "सुरक्षित वापर", "अहवाल आणि आकडेवारी", "चांगल्या डिजिटल सवयी"], "te": ["స్క్రీన్ టైమ్ నియంత్రణ", "యాప్ పరిమితులు", "సురక్షిత వినియోగం", "నివేదికలు, గణాంకాలు", "మంచి డిజిటల్ అలవాట్లు"], "ta": ["திரை நேரக் கட்டுப்பாடு", "செயலி வரம்புகள்", "பாதுகாப்பான பயன்பாடு", "அறிக்கைகள், புள்ளிவிவரம்", "நல்ல டிஜிட்டல் பழக்கங்கள்"]}}};
const PROMO_TXT={"en": ["Today's pick", "Download on Google Play", "Maybe later", "Buy the book", "The app is", "FREE", "Choose site language"], "ru": ["Выбор дня", "Скачать в Google Play", "Не сейчас", "Купить книгу", "Приложение", "БЕСПЛАТНОЕ", "Выбрать язык сайта"], "uk": ["Вибір дня", "Завантажити з Google Play", "Не зараз", "Купити книгу", "Застосунок", "БЕЗКОШТОВНИЙ", "Обрати мову сайту"], "ar": ["اختيار اليوم", "التنزيل من Google Play", "ليس الآن", "اشترِ الكتاب", "التطبيق", "مجاني", "اختر لغة الموقع"], "zh": ["今日推荐", "在 Google Play 下载", "以后再说", "购买本书", "应用", "完全免费", "选择网站语言"], "fr": ["Le choix du jour", "Télécharger sur Google Play", "Plus tard", "Acheter le livre", "Application", "GRATUITE", "Choisir la langue"], "de": ["Tipp des Tages", "Bei Google Play laden", "Später", "Buch kaufen", "Die App ist", "KOSTENLOS", "Sprache wählen"], "he": ["הבחירה של היום", "להורדה מ-Google Play", "לא עכשיו", "לקנות את הספר", "האפליקציה", "בחינם", "בחירת שפת האתר"], "hi": ["आज की पसंद", "Google Play से डाउनलोड करें", "अभी नहीं", "किताब खरीदें", "ऐप", "बिल्कुल मुफ़्त", "साइट की भाषा चुनें"], "id": ["Pilihan hari ini", "Unduh di Google Play", "Nanti saja", "Beli bukunya", "Aplikasi", "GRATIS", "Pilih bahasa situs"], "it": ["La scelta di oggi", "Scarica da Google Play", "Più tardi", "Acquista il libro", "App", "GRATUITA", "Scegli la lingua"], "ja": ["今日のおすすめ", "Google Play でダウンロード", "あとで", "本を購入", "アプリは", "無料", "言語を選択"], "ko": ["오늘의 추천", "Google Play에서 다운로드", "나중에", "책 구매하기", "앱", "무료", "사이트 언어 선택"], "pt": ["Escolha do dia", "Baixar no Google Play", "Agora não", "Comprar o livro", "App", "GRATUITO", "Escolher idioma"], "es": ["La elección del día", "Descargar en Google Play", "Ahora no", "Comprar el libro", "App", "GRATIS", "Elegir idioma"], "tr": ["Günün seçimi", "Google Play'den indir", "Şimdi değil", "Kitabı satın al", "Uygulama", "ÜCRETSİZ", "Site dilini seç"], "bn": ["আজকের বাছাই", "Google Play থেকে ডাউনলোড করুন", "এখন নয়", "বইটি কিনুন", "অ্যাপটি", "বিনামূল্যে", "সাইটের ভাষা বাছুন"], "mr": ["आजची निवड", "Google Play वरून डाउनलोड करा", "आत्ता नाही", "पुस्तक खरेदी करा", "ॲप", "मोफत", "साइटची भाषा निवडा"], "te": ["ఈరోజు ఎంపిక", "Google Play నుండి డౌన్‌లోడ్ చేయండి", "ఇప్పుడు కాదు", "పుస్తకం కొనండి", "యాప్", "ఉచితం", "సైట్ భాష ఎంచుకోండి"], "ta": ["இன்றைய தேர்வு", "Google Play-இல் பதிவிறக்குங்கள்", "இப்போது வேண்டாம்", "புத்தகத்தை வாங்குங்கள்", "செயலி", "இலவசம்", "தள மொழியைத் தேர்ந்தெடு"]};
(function(){
  const PT=k=>{ const L=PROMO_TXT[lang]||PROMO_TXT.en; return L[{label:0,dl:1,later:2,buy:3,free1:4,free2:5,lang:6}[k]]; };
  const slugOf=a=>a.n.toLowerCase().replace(/&/g," ").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  let q=""; try{ q=(new URLSearchParams(location.search).get("promo")||"").toLowerCase().trim(); }catch(e){}
  const fromAd=!!q||/[?&](utm_[a-z]+|fbclid|gclid|yclid)=/i.test(location.search); if(!fromAd) return;
  const slug=q||PROMO_DEFAULT; if(!slug||slug==="none") return;
  let item=null;
  const ai=APPS.findIndex((a,i)=>slugOf(a)===slug||(typeof APP_SLUGS!=="undefined"&&APP_SLUGS[i]===slug)); if(ai>=0 && APPS[ai].url && !isSoon(APPS[ai])) item={type:"app",i:ai};
  const bi=SLUGS.indexOf(slug); if(!item && bi>=0) item={type:"book",i:bi};
  /* the free "Developing intuition" course together with the Intuition Trainer app */
  const ci=COURSES.findIndex(c=>c.free&&c.url&&c.app!==undefined);
  if(!item && (slug==="intuition-course"||slug==="course") && ci>=0) item={type:"course",i:ci};
  if(!item) return;
  const key="ns-promo-"+slug; try{ if(!q && sessionStorage.getItem(key)) return; }catch(e){}
  const gc=(path,title)=>{ try{ if(window.goatcounter&&window.goatcounter.count) window.goatcounter.count({path,title,event:true}); }catch(e){} };
  const d=document.createElement("dialog"); d.id="promo"; d.setAttribute("aria-labelledby","pm-h"); document.body.appendChild(d);
  const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3.5v17a1 1 0 0 0 1.5.86l14-8.5a1 1 0 0 0 0-1.72l-14-8.5A1 1 0 0 0 5 3.5z"/></svg>';
  const EX=PROMO_EXTRA[slug]||null;
  function heroOf(){ if(!EX) return ""; const L=EX.feats[lang]||EX.feats.en;
    return `<div class="pm-hero"><img loading="lazy" decoding="async" class="pm-ph" src="${EX.img}" alt=""><ul class="pm-fe">${EX.icons.map((ic,i)=>`<li><span class="ic" style="background:${ic[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic[1]}</svg></span><span>${esc(L[i]||"")}</span></li>`).join("")}</ul></div>`; }
  function langBtn(){ const L=LP_LANGS.find(x=>x[0]===lang); 
    return `<button class="pm-lang" type="button" id="pm-lang" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" fill="none" stroke="currentColor" stroke-width="2"/></svg><span>${esc(PT("lang"))}</span><svg class="cv" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`; }
  { const __rPromo=render; render=function(){ const r=__rPromo.apply(this,arguments); try{ if(d.open) paint(); }catch(e){} return r; }; }
  function paint(){
    let body="";
    if(item.type==="app"){ const a=APPS[item.i], x=(APP_TXT[lang]||APP_TXT.en)[item.i]||{}, sub=(a[lang]||a.en||[])[0]||"";
      body=`<div class="pm-ic">${appIcon(a)}</div><p class="pm-n">${esc(a.n)}${sub?" · "+esc(sub):""}</p>
        <h2 class="pm-h" id="pm-h">${esc(x.head||"")}</h2>${heroOf()}<p class="pm-d">${esc(x.desc||"")}</p>${isFree(a)?`<div class="pm-free"><span class="ray l" aria-hidden="true"><i></i><i></i><i></i></span><span class="pill"><small>${esc(PT("free1"))}</small><b>${esc(PT("free2"))}</b></span><span class="ray r" aria-hidden="true"><i></i><i></i><i></i></span></div>`:""}
        <a class="btn gold pm-go" id="pm-go" href="${a.url}" target="_blank" rel="noopener">${PLAY}<span>${esc(PT("dl"))}</span><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`;
    } else if(item.type==="course"){ const c=COURSES[item.i], L=c[lang]||c.en, a=APPS[c.app];
      body=`<div class="pm-ic">${appIcon(a)}</div><p class="pm-n">${esc(t("program"))} · ${esc(t("with_app"))} ${esc(a.n)}</p>
        <h2 class="pm-h" id="pm-h">${esc(L[0])}</h2><p class="pm-d">${esc(L[1])}</p>
        <p class="pm-flabel">✓ ${esc(COURSE_FREE_TXT[lang]||COURSE_FREE_TXT.en)}</p>
        <div id="pm-go" class="pm-two"><a class="btn gold pm-go" href="${a.url}" target="_blank" rel="noopener">${PLAY}<span>${esc(a.n)} — ${esc(PT("dl"))}</span><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <a class="pm-go2" href="${c.url}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.4 4.6 2.9 11.7c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.5-1.4zM9 14.3l9.1-5.7c.4-.3.8-.1.5.2l-7.8 7-.3 3.2L9 14.3z"/></svg><span>${esc(PM_COURSE_BTN[lang]||PM_COURSE_BTN.en)}</span></a></div>`;
    } else { const b=BOOKS[item.i], L=b[lang]||b.en, x=(BOOK_TXT[lang]||BOOK_TXT.en)[item.i]||{};
      body=`<img loading="lazy" decoding="async" class="pm-cv" src="${cov(b)}" alt=""><p class="pm-n">${esc(L.t||b.en.t)}</p>
        <h2 class="pm-h" id="pm-h">${esc(x.head||"")}</h2><p class="pm-d">${esc(x.desc||"")}</p>
        <div id="pm-go">${buyStack(b,"btn gold")}</div>`;
    }
    d.innerHTML=`<div class="pm${EX?" rich":""}" tabindex="-1"><button class="pm-x" type="button" id="pm-x" aria-label="${esc(t("close"))}">×</button>
      <div class="pm-tagw"><svg class="lau" viewBox="0 0 40 48" aria-hidden="true"><path d="M30 46C16 40 9 28 10 8" fill="none" stroke="#D99A1E" stroke-width="2.4" stroke-linecap="round"/><g fill="#E8B23A"><ellipse cx="8" cy="12" rx="3.2" ry="6" transform="rotate(-20 8 12)"/><ellipse cx="17" cy="15" rx="3" ry="6" transform="rotate(50 17 15)"/><ellipse cx="7" cy="22" rx="3.2" ry="6" transform="rotate(-35 7 22)"/><ellipse cx="17" cy="25" rx="3" ry="6" transform="rotate(60 17 25)"/><ellipse cx="10" cy="32" rx="3.2" ry="6" transform="rotate(-50 10 32)"/><ellipse cx="21" cy="35" rx="3" ry="6" transform="rotate(70 21 35)"/></g></svg><span class="pm-tag">${esc(PT("label"))}</span><svg class="lau r" viewBox="0 0 40 48" aria-hidden="true"><path d="M30 46C16 40 9 28 10 8" fill="none" stroke="#D99A1E" stroke-width="2.4" stroke-linecap="round"/><g fill="#E8B23A"><ellipse cx="8" cy="12" rx="3.2" ry="6" transform="rotate(-20 8 12)"/><ellipse cx="17" cy="15" rx="3" ry="6" transform="rotate(50 17 15)"/><ellipse cx="7" cy="22" rx="3.2" ry="6" transform="rotate(-35 7 22)"/><ellipse cx="17" cy="25" rx="3" ry="6" transform="rotate(60 17 25)"/><ellipse cx="10" cy="32" rx="3.2" ry="6" transform="rotate(-50 10 32)"/><ellipse cx="21" cy="35" rx="3" ry="6" transform="rotate(70 21 35)"/></g></svg></div>${body}
      <div class="pm-foot">${langBtn()}<button class="pm-later" type="button" id="pm-later">${esc(PT("later"))}</button></div></div>`;
    const close=()=>{ try{d.close()}catch(e){d.removeAttribute("open")} };
    d.querySelector("#pm-lang").onclick=()=>{ const b=document.getElementById("lang-open"); if(b) b.click(); };
    d.querySelector("#pm-x").onclick=close; d.querySelector("#pm-later").onclick=()=>{ gc("event/promo-later/"+slug,"Promo dismissed: "+slug); close(); };
    d.querySelector("#pm-go").addEventListener("click",e=>{ if(e.target.closest("a")) gc("event/promo-click/"+slug,"Promo click: "+slug); });
  }
  d.addEventListener("click",e=>{ if(e.target===d){ try{d.close()}catch(_){} } });
  setTimeout(()=>{
    if(document.querySelector("dialog[open]")) return;
    paint(); try{ d.showModal(); }catch(e){ d.setAttribute("open",""); } try{ d.querySelector(".pm").focus(); }catch(e){}
    try{ sessionStorage.setItem(key,"1"); }catch(e){}
    gc("event/promo-shown/"+slug,"Promo shown: "+slug);
  }, 1200);
})();

/* install as an app + new-article push notifications (card #app-promo, filled here) */
(function(){
  var PUSH_API="https://gxlsxsoclftzjpywuevl.supabase.co/functions/v1/site-push";
  var hasSW="serviceWorker" in navigator;
  if(hasSW){navigator.serviceWorker.register("/sw.js").catch(function(){});}
  var deferred=null;
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;render();});
  window.addEventListener("appinstalled",function(){deferred=null;render();});
  function standalone(){return (window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;}
  function ios(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);}
  function pushOk(){return hasSW&&"PushManager" in window&&"Notification" in window;}
  function keyBytes(s){s=s.replace(/-/g,"+").replace(/_/g,"/");s+="===".slice((s.length+3)%4);var r=atob(s),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a;}
  function b64(buf){var s="",a=new Uint8Array(buf);for(var i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
  var box,T,lang,state="?",showHint=false;
  function api(o){return fetch(PUSH_API,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(o)});}
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
  function render(){
    if(!box)return;
    var canInstall=!standalone()&&(!!deferred||ios());
    if(!canInstall&&(state==="unsupported"))return void(box.hidden=true);
    box.hidden=false;box.textContent="";
    var head=el("div","ap-head"),ic=el("img","ap-ic");ic.src="/img/app/icon-192.png";ic.alt="";ic.width=44;ic.height=44;
    var tx=el("div","ap-tx");tx.appendChild(el("b",null,T.title));tx.appendChild(el("span",null,T.text));
    head.appendChild(ic);head.appendChild(tx);box.appendChild(head);
    var row=el("div","ap-btns");
    if(canInstall){var bi=el("button","btn gold sm",T.install);bi.type="button";bi.onclick=install;row.appendChild(bi);}
    if(state==="off"||state==="busy"){var bp=el("button","btn sm",T.pushOn);bp.type="button";bp.disabled=state==="busy";bp.onclick=enable;row.appendChild(bp);}
    if(state==="on"){var on=el("span","ap-on","\u2713 "+T.pushEnabled+" \u00b7 ");var off=el("button","ap-link",T.pushOff);off.type="button";off.onclick=disable;on.appendChild(off);row.appendChild(on);}
    if(row.childNodes.length)box.appendChild(row);
    if(showHint&&canInstall)box.appendChild(el("p","ap-note",T.iosHint));
    var note=state==="denied"?T.pushDenied:state==="ios"?T.pushIosHint:state==="fail"?T.pushFailed:"";
    if(note)box.appendChild(el("p","ap-note",note));
  }
  function install(){
    if(deferred){var p=deferred;deferred=null;p.prompt();p.userChoice.finally(render);}
    else if(ios()){showHint=true;render();}
  }
  function enable(){
    state="busy";render();
    Notification.requestPermission().then(function(p){
      if(p!=="granted"){state=p==="denied"?"denied":"off";return render();}
      return navigator.serviceWorker.ready.then(function(reg){
        return fetch(PUSH_API).then(function(r){return r.json();}).then(function(k){
          return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:keyBytes(k.publicKey)});
        }).then(function(sub){
          return api({action:"subscribe",endpoint:sub.endpoint,keys:{p256dh:b64(sub.getKey("p256dh")),auth:b64(sub.getKey("auth"))},language:lang}).then(function(r){
            if(!r.ok)throw new Error("subscribe");
            state="on";render();
            reg.showNotification(T.welcomeTitle,{body:T.welcomeBody,icon:"/img/app/icon-192.png",badge:"/img/app/badge-96.png",tag:"ns-welcome"});
          });
        });
      });
    }).catch(function(){state="fail";render();});
  }
  function disable(){
    navigator.serviceWorker.getRegistration().then(function(reg){return reg&&reg.pushManager.getSubscription();}).then(function(sub){
      if(sub){api({action:"unsubscribe",endpoint:sub.endpoint}).catch(function(){});return sub.unsubscribe();}
    }).catch(function(){}).then(function(){state="off";render();});
  }
  function init(){
    box=document.getElementById("app-promo");if(!box)return;
    try{T=JSON.parse(box.getAttribute("data-t"));}catch(e){return;}
    lang=box.getAttribute("data-lang")||"en";
    if(!pushOk()){state=ios()&&!standalone()?"ios":"unsupported";return render();}
    if(Notification.permission==="denied"){state="denied";return render();}
    navigator.serviceWorker.getRegistration().then(function(reg){return reg&&reg.pushManager.getSubscription();}).then(function(sub){
      state=sub?"on":"off";render();
      if(sub){var k="ns-push-lang";try{if(localStorage.getItem(k)!==lang){api({action:"subscribe",endpoint:sub.endpoint,keys:{p256dh:b64(sub.getKey("p256dh")),auth:b64(sub.getKey("auth"))},language:lang}).then(function(){localStorage.setItem(k,lang);}).catch(function(){});}}catch(e){}}
    }).catch(function(){state="off";render();});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
