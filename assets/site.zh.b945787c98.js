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
BOOKS.push({"c": "#9A6A12", "img": "/img/cc51504deb.webp", "url": "https://www.litres.ru/74237733/", "store": "Литрес", "ru": {"t": "Откройся своим мечтам", "s": "Как интуиция помогает принимать правильные решения", "d": ["Книга, основанная на 20-летнем опыте: как прислушиваться к интуиции, доверять себе и делать выбор, который ведёт к вашим мечтам."]}, "en": {"t": "Open Yourself to Your Dreams", "s": "How intuition helps you make the right decisions", "d": ["Based on 20 years of experience: how to listen to your intuition, trust yourself and make choices that lead toward your dreams."]}}); BOOKS.push({"c": "#2E4A3A", "img": "/img/6ffa468f27.webp", "url": "https://www.litres.ru/75326309/", "store": "Литрес", "ru": {"t": "Анатомия прибыльного магазина", "s": "Как увеличить продажи, сократить потери и построить эффективную команду", "d": ["Практическая система управления магазином на основе опыта работы с 41 магазином."]}, "en": {"t": "Anatomy of a Profitable Store", "s": "How to increase sales, cut losses and build an effective team", "d": ["A practical store management system based on experience with 41 stores."]}});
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
const I18N={"zh": {"ui": {"brand_sub": "书籍 • 应用 • 课程", "nav_home": "首页", "nav_books": "书籍", "nav_apps": "应用", "nav_courses": "课程", "nav_me": "关于我", "h1a": "改变你的", "h1b": "人生", "h1c": "，始于", "h1d": "每一步", "hero_lead2": "书籍、应用和实用课程，帮助你认识自己、培养直觉、摆脱反复纠缠的念头、养成健康习惯，更加觉知地生活。", "hero_small": "每天的小行动，也能带来大的改变。", "cta_books": "浏览书籍", "cta_apps": "获取应用", "cta_courses": "查看课程", "nav_books_h": "我的书", "books_lead": "写给想要改变思维方式、学会信任自己，并过上更平静、更有觉知的生活的人。", "apps_h": "我的应用", "apps_lead": "每个应用只有一个目的：让有益的行动变得更简单、更容易上手。", "apps_hint": "点击图标，了解应用详情并在 Google Play 下载。", "courses_h": "实践课程", "courses_lead2": "循序渐进的课程，帮助你获得平静、觉知与直觉。", "courses_note": "每门课程准备就绪后，将公布课程状态和报名方式。", "about_eyebrow": "关于作者", "about_name": "尼古拉·谢尔巴科夫", "about_role": "作者，个人成长类移动应用开发者。", "about_p1": "我创作书籍、应用和实用工具，帮助人们更好地了解自己、培养觉知、养成健康习惯，找到属于自己的答案。", "about_p2": "我的理念很简单：改变不是从宏大的承诺开始，而是从每天重复的小行动开始。", "about_p3": "我希望把复杂的话题讲清楚，让有用的练习人人都能用上。", "free_eyebrow": "免费资料", "free_title": "Telegram 上的练习与动态", "free_lead": "获取实用的练习、简短的小练习，以及新书和新应用的消息。", "tg1": "Telegram 频道", "join": "加入 →", "tg2": "Telegram “思绪绕圈”", "contact_eyebrow": "联系", "contact_title": "联系我", "contact_lead": "有问题、合作意向或新项目的想法？欢迎通过联系表单找到我。", "f_name": "姓名", "f_msg": "留言", "f_send": "发送留言", "nav_about": "关于", "nav_contact": "联系", "privacy": "隐私政策", "terms": "使用条款", "copy": "© 2026 Nikolay Shcherbakov. 保留所有权利。", "disc": "本网站内容仅用于学习与自我成长，不能替代医疗或心理专业帮助。", "litres": "Litres", "buy": "购买于", "benefits": ["平静与清晰", "培养直觉", "跳出反复纠缠的念头", "健康习惯", "更多活力与觉知"], "en_version": "英文版", "more_book": "关于本书", "with_book": "配套书籍", "with_app": "配套应用", "days30": "30 天", "program": "课程", "status_open": "开放报名", "status_soon": "即将推出", "join_course": "在 Telegram 加入", "quotes": ["“不要提前活在糟糕的未来里。”", "“念头不必被打败，你只需不再继续它。”", "“别在今天去解决明天的事。”"], "free": ["直觉练习", "拉回注意力的练习", "养成习惯的建议", "呼吸练习", "新书与新课程"], "close": "关闭", "gp": "Google Play", "soon": "即将推出", "legal_body": "本文件的完整内容将在此发布。如有数据相关问题，请通过联系表单或 Telegram 联系我。", "f_err": "请填写姓名、有效的 Email 和留言内容。", "f_ok": "你的留言已准备好。复制后通过 Telegram 发给我——这是获得回复最快的方式。", "copy_btn": "复制文本", "open_tg": "打开 Telegram", "copied": "已复制"}, "books": [{"t": "Thoughts in Circles", "s": "如何不与自己争辩，就能走出反复纠缠的念头", "d": ["一本实用指南，写给厌倦了不停分析、怀疑和反复思虑的人。", "学会停止无休止地寻找答案，减少被焦虑思绪卷入，把注意力带回当下。", "书中包含实用练习和 30 天计划。"], "q": "“念头不必被打败，你只需不再继续它。”", "ben": "学会走出循环的念头，把注意力带回当下。"}, {"t": "What If Everything Turns Out Well?", "s": "用新的眼光看待未来", "d": ["我们常常想象最坏的情况，而它们也许永远不会发生。", "这本书帮助你改变对未来的看法，不再提前经历麻烦，开始看见美好的可能。"], "q": "“不要用今天，为一个尚不存在的未来买单。”", "ben": "不再预想最坏，开始看见美好的可能。"}, {"t": "Destiny by Design", "s": "改变了我人生的肯定语方法", "d": ["一本关于每日意图的力量、关注目标、有意识地塑造思维习惯的书。", "书中有讲解、亲身经历、实践任务，以及 30 天肯定语计划。"], "ben": "学会用肯定语改变思维，一步步走向目标。"}, {"t": "The Intuition Code", "s": "如何留意内在信号，分辨最初的感觉与随后的怀疑，建立对自己的信任。", "d": ["一本通过观察、练习和亲身体验，在实践中培养直觉的书。"], "ben": "学会倾听内在信号，更有信心地做决定。"}, {"t": "The Right Choice", "s": "当理性与感受给出不同答案时，该如何抉择。", "d": ["一种实用的方法：权衡选项，弄清自己真正想要什么，克服犹豫不决。"], "ben": "少一些怀疑，在人生的重要决定上多一份笃定。"}, {"t": "Minus 25 kg — and a Face Without Wrinkles!", "s": "15 年不吃常规饮食。我如何在 2 个月内减掉 25 公斤。", "d": ["一个坦诚的亲身故事，附带对错误的剖析：不喝咖啡、不吃糖、不吃面食、不吃肉、不吃鱼。"], "ben": "一个关于改变饮食、减轻体重和照顾容貌的亲身故事。"}, {"t": "Open Yourself to Your Dreams", "s": "直觉如何帮助你做出正确的决定", "d": ["基于 20 年的经验：如何倾听直觉、信任自己，做出通往梦想的选择。"], "ben": "学会信任直觉，向梦想迈出一步又一步。"}, {"t": "Anatomy of a Profitable Store", "s": "如何提升销售、减少损耗并打造高效团队", "d": ["基于管理41家门店经验的实用门店管理体系。"], "ben": "循序渐进的体系：销售、损耗、团队与门店管理。"}], "apps": [{"name": "Intuition Trainer: Psychic ESP", "sub": "直觉训练器", "desc": "通过简短的互动练习训练直觉感知。学会留意最初的信号、检验自己的感觉，并跟踪进步。"}, {"name": "Moment Now: Mindfulness Bell", "sub": "当下此刻", "desc": "把注意力带回当下的练习。帮助你停下来，跳出思绪之流，专注于此刻正在发生的事。"}, {"name": "Breathing Exercises – Prana", "sub": "呼吸练习", "desc": "多种呼吸技巧、自定义练习、语音引导和进度统计。Box 呼吸、4-7-8、等长呼吸、共振呼吸等，还可以创建你自己的练习。"}, {"name": "Decision Maker: Head & Heart", "sub": "决策助手", "desc": "当选择很难时，这个应用帮你从不同角度看待处境。回答几个问题，比较各方理由，找到你的下一步。"}, {"name": "Phone Detox: Block Apps, Focus", "sub": "数字平衡", "desc": "减少手机带来的分心，为重要的事留出时间，并记录你省下的时间。"}, {"name": "Habit Tracker: Quit Bad Habits", "sub": "习惯追踪", "desc": "养成健康习惯，记录每天的进展，看见自己的成就，坚持下去。"}, {"name": "Daily Affirmations: Positive", "sub": "每日肯定语", "desc": "积极的肯定语和主题练习，帮助你建立自信、保持动力，更有觉知地走向目标。"}, {"name": "Why? AI Contract Checker", "sub": "看懂化验单", "desc": "看不懂化验结果？借助 AI 获得清晰的解释，更好地了解自己的健康问题。"}, {"name": "FreeAgain: Quit Vape & Smoking", "sub": "重获自由", "desc": "一个帮助你养成更有觉知的习惯、重新掌控日常行为的应用。"}, {"name": "Vovremya: Daily Reminders App", "sub": "提醒", "desc": "总忘记吃维生素和药？及时收到提醒，好好照顾自己。"}, {"name": "Parent Lock: Parental Control", "sub": "家长控制", "desc": "帮助家长设定孩子使用手机的规则，选择允许的应用，并设置休息时间。"}, {"name": "FERMENT LAB: Sourdough Starter", "sub": "家庭发酵", "desc": "想在家做发酵食品？一步步做出酸种面包、泡菜、格瓦斯和酸奶。"}, {"name": "My Fridge: Leftover Recipes", "sub": "冰箱食谱", "desc": "不知道做什么？根据冰箱里现有的食材找到食谱。"}, {"name": "Life Compass: Personal Growth", "sub": "人生指南针", "desc": "每天在生活的重要领域迈出一小步，30天计划、生活平衡地图和晚间日记。"}, {"name": "Frame AI: Video Editor & Maker", "sub": "AI 视频编辑器", "desc": "照片变视频、自动剪辑、文字转语音和自动字幕，在手机上轻松制作短视频。"}, {"name": "Tarot & Astrology Horoscope", "sub": "占星与塔罗", "desc": "根据出生日期和时间的个人运势、星盘、每日提醒、塔罗、数字命理和 AI 占星师，支持 16 种语言。"}], "courses": [{"t": "摆脱纠缠的念头", "d": "学会留意反复出现的念头，减少陷入无尽的分析，回到日常的行动中。"}, {"t": "肯定语的力量", "d": "创作属于你的肯定语，每天练习，看见思维习惯的改变。"}, {"t": "培养直觉", "d": "实用练习，训练对最初信号的感知、注意力和有意识的选择。"}, {"t": "觉知呼吸", "d": "入门呼吸技巧，坚持简短的日常练习，找到自己的节奏。"}, {"t": "活在当下", "d": "注意力练习、觉知暂停，以及回到手头正在做的事。"}, {"t": "决策的艺术", "d": "写给想少些怀疑、理清优先顺序、做出更平衡决定的人。"}]}};
for (const lg in I18N){ const L=I18N[lg]; T[lg]=L.ui;
  L.books.forEach((x,i)=>{ if(BOOKS[i]) BOOKS[i][lg]=x; });
  L.apps.forEach((x,i)=>{ if(APPS[i]) APPS[i][lg]=[x.sub,x.desc]; });
  L.courses.forEach((x,i)=>{ if(COURSES[i]) COURSES[i][lg]=[x.t,x.d]; }); }
const APP_TXT={"en": [{"head": "Trust Your First Instinct", "desc": "Stop second-guessing yourself. Train your intuition through fun challenges, discover how accurate your instincts are, and build confidence in your first impressions."}, {"head": "Stop Overthinking. Start Living.", "desc": "Caught in worries about the past or future? Return to the present moment, calm your thoughts, and focus on what matters right now."}, {"head": "Breathe Away Stress. Find Your Calm.", "desc": "Feeling stressed or overwhelmed? Explore guided breathing techniques to relax, regain focus, and build a daily habit of calm."}, {"head": "Make Decisions With Confidence", "desc": "Torn between two choices? Understand what your mind and heart are telling you, uncover what holds you back, and find your next step."}, {"head": "Take Back Control of Your Time", "desc": "Tired of endless scrolling? Reduce phone distractions, break unhealthy screen habits, and reclaim time for real life."}, {"head": "Small Habits. Lasting Change.", "desc": "Struggling to stay consistent? Build positive routines, track your progress, and turn small daily actions into lasting habits."}, {"head": "Change Your Thoughts. Empower Your Life.", "desc": "Replace negative self-talk with encouraging affirmations. Strengthen your mindset, build confidence, and bring more positivity into your day."}, {"head": "Understand your test results", "desc": "Don't understand your lab results? Get clear explanations with AI and find your way in health questions with more confidence."}, {"head": "Break Free. Take Back Control.", "desc": "Feel trapped by unwanted habits? Build awareness, track your progress, and take meaningful steps toward greater personal freedom."}, {"head": "Never Miss an Important Reminder", "desc": "Forget to take vitamins and medicines? Get timely reminders and take care of yourself."}, {"head": "Protect Their Digital World", "desc": "Worried about your child's screen time? Set healthy boundaries, manage app access, and encourage safer digital habits."}, {"head": "Master the Art of Fermentation", "desc": "Struggling with homemade fermentation? Organize your recipes, follow the process, and confidently explore homemade bread, yogurt, kombucha, and more."}, {"head": "Turn What You Have Into Something Delicious", "desc": "Don't know what to cook? Discover meal ideas using ingredients already in your fridge, reduce food waste, and make everyday cooking easier."}, {"head": "Create the life you want", "desc": "One small step every day in an important area of life, 30-day programs, a life balance map and an evening journal."}, {"head": "Photo to video and AI editing", "desc": "Photo to video, auto-edit, text to speech and auto subtitles — short videos right on your phone."}, {"head": "Know yourself through the stars", "desc": "Personal horoscope from your birth date and time, natal chart, daily alerts, tarot, numerology and an AI astrologer — in 16 languages."}], "zh": [{"head": "相信你的第一直觉", "desc": "总是怀疑自己？通过有趣的挑战训练直觉，看看你的直觉有多准，对第一印象更有把握。"}, {"head": "别再想太多，好好生活", "desc": "总被过去或未来的烦恼困住？回到当下，让思绪平静下来，专注于此刻真正重要的事。"}, {"head": "呼走压力，找回平静", "desc": "压力大、喘不过气？跟随引导式呼吸练习放松身心、重拾专注，养成每天平静的好习惯。"}, {"head": "自信做出每个决定", "desc": "在两个选择间左右为难？听懂理智与内心的声音，找出阻碍你的原因，迈出下一步。"}, {"head": "把时间夺回来", "desc": "刷手机停不下来？减少手机干扰，戒掉不健康的屏幕习惯，把时间还给真实生活。"}, {"head": "小习惯，大改变", "desc": "总是难以坚持？建立积极的日常习惯，追踪进度，让每天的小行动变成长久的好习惯。"}, {"head": "改变想法，成就人生", "desc": "用积极的肯定语取代消极的自我对话。强化心态，建立自信，让每一天多一点正能量。"}, {"head": "看懂你的化验结果", "desc": "看不懂化验结果？借助 AI 获得清晰的解释，更好地了解自己的健康问题。"}, {"head": "挣脱束缚，重掌主动", "desc": "被不想要的习惯困住？提升觉察，追踪进度，一步步走向更自由的自己。"}, {"head": "重要提醒，绝不错过", "desc": "总忘记吃维生素和药？及时收到提醒，好好照顾自己。"}, {"head": "守护孩子的数字世界", "desc": "担心孩子看屏幕太久？设定健康的使用边界，管理应用权限，培养更安全的上网习惯。"}, {"head": "轻松玩转发酵", "desc": "自制发酵总是失败？整理你的配方，按步骤操作，自信尝试自制面包、酸奶、康普茶等更多美味。"}, {"head": "冰箱现有食材，变身美味佳肴", "desc": "不知道今天吃什么？用冰箱里现成的食材找到菜谱灵感，减少食物浪费，让下厨更轻松。"}, {"head": "创造你想要的生活", "desc": "每天在生活的重要领域迈出一小步，30天计划、生活平衡地图和晚间日记。"}, {"head": "照片变视频，AI 智能剪辑", "desc": "照片变视频、自动剪辑、文字转语音和自动字幕，在手机上轻松制作短视频。"}, {"head": "通过星星认识自己", "desc": "根据出生日期和时间的个人运势、星盘、每日提醒、塔罗、数字命理和 AI 占星师，支持 16 种语言。"}]};
const APP_HINT={"en": "Tap «Google Play» to open the app in the store, or «Learn more» to read about it.", "zh": "点击「Google Play」在商店中打开应用，或点击「了解更多」查看介绍。"};
for(const lg in APP_HINT){ if(T[lg]) T[lg].apps_hint=APP_HINT[lg]; }
const BOOK_TXT={"en": [{"head": "Can't Stop Overthinking?", "desc": "The same thoughts keep coming back, stealing your peace? Learn how to break the cycle of repetitive thinking without fighting your mind — and finally make room for the present."}, {"head": "Always Expecting the Worst?", "desc": "Tired of worrying about problems that haven't even happened? Stop living through tomorrow's fears today. Discover how to face uncertainty with more calm, hope, and confidence."}, {"head": "Feel Stuck in the Same Life Patterns?", "desc": "Do negative thoughts and limiting beliefs keep holding you back? Discover a practical affirmation method to reshape your thinking, strengthen self-belief, and move toward the life you want."}, {"head": "Do You Ignore Your Inner Voice?", "desc": "Ever had a gut feeling you ignored — only to regret it later? Learn to recognize your first intuitive signals, understand them better, and trust yourself without endless second-guessing."}, {"head": "Afraid of Making the Wrong Decision?", "desc": "Do you overthink every important choice and fear making a mistake? Learn to separate fear from intuition, find clarity, and make decisions with greater confidence."}, {"head": "Tired of Diets That Never Last?", "desc": "Struggling with weight, restrictive diets, or concerns about aging? Discover my personal journey of losing 25 kg, changing my eating habits, and rethinking how I care for my appearance."}, {"head": "Are Fear and Doubt Holding You Back?", "desc": "Have you put your dreams aside because you're afraid of failing or choosing the wrong path? Learn to listen to your intuition, overcome hesitation, and take your first steps toward what truly matters."}, {"head": "Your store is open, but where's the profit?", "desc": "Why does one store make a steady profit while another in the same neighbourhood runs at a loss for months? A practical system from an author who was responsible for 41 stores."}], "zh": [{"head": "总是想太多，停不下来？", "desc": "同样的念头一遍遍回来，偷走你的平静？不必与自己的大脑对抗，也能打破反复思虑的循环——终于为当下腾出空间。"}, {"head": "总是往最坏处想？", "desc": "还在为尚未发生的事忧心忡忡？别再让明天的恐惧占据今天。学会以更多的平静、希望与自信，面对生活的不确定。"}, {"head": "总在同样的人生模式里打转？", "desc": "消极的想法和自我设限的信念一直拖住你？一套实用的肯定语方法，帮你重塑思维、增强自信，一步步走向你想要的生活。"}, {"head": "你是否忽视了内心的声音？", "desc": "是否曾有过某种直觉却没在意，事后才追悔莫及？学会捕捉最初的直觉信号，更好地理解它们，不再反复怀疑，真正信任自己。"}, {"head": "害怕做出错误的决定？", "desc": "每逢重要选择就反复纠结，生怕出错？学会分辨恐惧与直觉，找到内心的清晰，更有底气地做出决定。"}, {"head": "节食总是坚持不下去？", "desc": "为体重、苛刻的节食或衰老的烦恼而苦恼？这是我的亲身经历：如何减掉25公斤，改变饮食习惯，并重新思考怎样照顾自己的容颜。"}, {"head": "恐惧与怀疑让你止步不前？", "desc": "是否因为害怕失败、怕选错路，把梦想搁在了一边？学会倾听直觉，放下犹豫，向真正重要的事迈出第一步。"}, {"head": "门店开着，利润在哪里？", "desc": "为什么一家门店稳定盈利，而同一街区的另一家却连续数月亏损？一位曾负责41家门店的作者给出的实用体系。"}]};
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


const FREE_TXT={"en": {"app_free": "The app is free", "free_banner": "Completely free: Moment Now and Breathing Exercises – Prana — download and use without paying anything."}, "zh": {"app_free": "应用免费", "free_banner": "完全免费：Moment Now 和 Breathing Exercises – Prana——下载使用，无需支付任何费用。"}};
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


const ALSO_TXT={"en": {"also_on": "Also on"}, "zh": {"also_on": "也可在"}};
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

const FEAT={"en": {"nav_start": "Start here", "start_cta": "Not sure where to start? Find your next step in 30 seconds", "q_eyebrow": "Start here", "q_title": "Find your next step in 30 seconds", "q_lead": "Answer three quick questions and get a personal recommendation: a book, an app and a practice.", "q_step": "Question {n} of 3", "q1": "What troubles you most right now?", "q2": "How do you prefer to make changes?", "q3": "How much time can you give it each day?", "t_overthink": "My thoughts keep going in circles", "t_worry": "I worry and expect the worst", "t_decide": "It's hard to make decisions", "t_intuition": "I don't trust my intuition", "t_habits": "Bad habits and too much phone time", "t_stress": "Stress and tension", "t_goals": "I feel stuck and lack self-belief", "t_weight": "Weight and healthy eating", "f_book": "Read a book", "f_app": "Practice with an app", "f_course": "Follow a guided program", "m_2": "2–5 minutes", "m_15": "10–15 minutes", "m_30": "30 minutes or more", "q_back": "Back", "q_restart": "Start over", "r_title": "Your next step", "r_best": "Best match for you", "r_tip_2": "Even 2–5 minutes a day works. Start with a short daily practice in the app.", "r_tip_15": "10–15 minutes a day is enough for real change: one chapter or one exercise at a time.", "r_tip_30": "With 30 minutes a day you can combine all three: read, practice and follow the program.", "r_try": "Try a free 2-minute practice now", "r_book": "Book", "r_app": "App", "r_course": "Program", "p_eyebrow": "Free practice", "p_title": "Try it free — 2 minutes, right here", "p_lead": "Three short exercises from my books and apps. No installation, no sign-up.", "p_tab_breath": "Calm breathing", "p_tab_signal": "First signal", "p_tab_thought": "Let the thought go", "b_box": "Box 4-4-4-4", "b_478": "4-7-8", "b_start": "Start", "b_stop": "Stop", "b_in": "Inhale", "b_hold": "Hold", "b_out": "Exhale", "b_ready": "Sit comfortably, relax your shoulders and press Start", "b_left": "Time left", "b_done": "Well done. Notice how your body feels now.", "b_more": "Guided sessions, voice prompts and progress stats are in Breathing Exercises – Prana.", "s_intro": "Four cards lie face down. One of them hides the sun. Don't think — tap the first card your hand reaches for.", "s_round": "Round {n} of 10", "s_hit": "Yes! You felt it.", "s_miss": "Not this time. Notice what you felt just before choosing.", "s_score": "Your result: {n} of 10. Random guessing averages 2–3.", "s_note": "This is a game, not a test. What matters is learning to notice your first impulse.", "s_again": "Play again", "s_more": "Train your first signal every day in Intuition Trainer.", "th_intro": "A 60-second exercise from the book “Thoughts in Circles”.", "th_1": "Name the thought that keeps coming back — in one or two words.", "th_ph": "for example: work, money, that conversation", "th_2": "Say to yourself: “This is just a thought. I don't have to continue it.”", "th_3": "Watch it float away. You don't push it away — you simply don't follow it.", "th_4": "Come back to now: name three things you can see around you.", "th_next": "Next", "th_begin": "Begin", "th_done": "A thought doesn't need to be defeated. You can simply not continue it.", "th_more": "The full method and a 30-day program are in the book.", "paths_eyebrow": "Ready-made paths", "paths_title": "Choose your path", "paths_lead": "A book to understand, an app to practice every day, a program to make the change last.", "path1": "From racing thoughts to calm", "path2": "From doubt to confident decisions", "path3": "From stress to inner balance", "path_start": "Start with the book", "step_book": "Understand", "step_app": "Practice", "step_course": "Make it a habit", "tg_follow": "Get new free practices on Telegram"}, "zh": {"nav_start": "从这里开始", "start_cta": "不知从何开始？30 秒找到你的下一步", "q_eyebrow": "从这里开始", "q_title": "30 秒找到你的下一步", "q_lead": "回答三个简单的问题，获得为你量身定制的推荐：一本书、一款应用和一个练习。", "q_step": "第 {n} 题，共 3 题", "q1": "此刻最困扰你的是什么？", "q2": "你更喜欢用什么方式做出改变？", "q3": "你每天能为此投入多少时间？", "t_overthink": "我的思绪总在原地打转", "t_worry": "我总是担心，总往最坏处想", "t_decide": "我很难做决定", "t_intuition": "我不相信自己的直觉", "t_habits": "坏习惯，刷手机太多", "t_stress": "压力与紧张", "t_goals": "我感觉停滞不前，缺乏自信", "t_weight": "体重与健康饮食", "f_book": "读一本书", "f_app": "用应用练习", "f_course": "跟随引导课程", "m_2": "2–5 分钟", "m_15": "10–15 分钟", "m_30": "30 分钟或更多", "q_back": "返回", "q_restart": "重新开始", "r_title": "你的下一步", "r_best": "最适合你", "r_tip_2": "每天哪怕只有 2–5 分钟也有效果。先从应用里简短的每日练习开始吧。", "r_tip_15": "每天 10–15 分钟就足以带来真正的改变：一次一章，或一次一个练习。", "r_tip_30": "每天有 30 分钟，你可以三者兼顾：阅读、练习，并跟随课程。", "r_try": "现在免费试一个 2 分钟练习", "r_book": "书籍", "r_app": "应用", "r_course": "课程", "p_eyebrow": "免费练习", "p_title": "免费体验——就在这里，只需 2 分钟", "p_lead": "三个来自我的书和应用的简短练习。无需安装，无需注册。", "p_tab_breath": "平静呼吸", "p_tab_signal": "第一信号", "p_tab_thought": "放下念头", "b_box": "箱式呼吸 4-4-4-4", "b_478": "4-7-8", "b_start": "开始", "b_stop": "停止", "b_in": "吸气", "b_hold": "屏息", "b_out": "呼气", "b_ready": "舒适地坐好，放松肩膀，然后点击“开始”", "b_left": "剩余时间", "b_done": "做得很好。感受一下此刻身体的感觉。", "b_more": "引导课程、语音提示和进度统计，尽在 Breathing Exercises – Prana。", "s_intro": "四张牌背面朝上，其中一张藏着太阳。别思考——点你的手最先伸向的那张牌。", "s_round": "第 {n} 轮，共 10 轮", "s_hit": "对了！你感觉到了。", "s_miss": "这次没猜中。留意一下你选择前那一刻的感觉。", "s_score": "你的成绩：{n} / 10。随机猜测平均是 2–3。", "s_note": "这是游戏，不是测试。重要的是学会觉察你的第一冲动。", "s_again": "再玩一次", "s_more": "在 Intuition Trainer 中每天训练你的第一信号。", "th_intro": "一个来自《思绪绕圈》一书的 60 秒练习。", "th_1": "用一两个词，说出那个反复出现的念头。", "th_ph": "例如：工作、钱、那次谈话", "th_2": "对自己说：“这只是一个念头。我不必继续想下去。”", "th_3": "看着它飘走。你不是把它推开——只是不再跟随它。", "th_4": "回到当下：说出你周围能看到的三样东西。", "th_next": "下一步", "th_begin": "开始", "th_done": "念头不需要被战胜。你只需不再继续它。", "th_more": "完整的方法和 30 天计划都在书中。", "paths_eyebrow": "现成路径", "paths_title": "选择你的路径", "paths_lead": "一本书帮你理解，一款应用陪你每天练习，一套课程让改变持久。", "path1": "从思绪纷乱到内心平静", "path2": "从犹豫不决到自信决策", "path3": "从压力到内在平衡", "path_start": "从书开始", "step_book": "理解", "step_app": "练习", "step_course": "养成习惯", "tg_follow": "在 Telegram 获取新的免费练习"}};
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
const STORY={"en": {"eyebrow": "My story", "title": "More than 20 years of personal experience, turned into books, practices and apps", "stats": [["20+", "years of personal practice"], ["15+", "years of changing how I eat"], ["7", "books"], ["13", "apps"], ["30", "days in hands-on programs"], ["20", "site languages"]], "blocks": [{"p": "My name is Nikolay Shcherbakov. I write books about thinking, intuition, mindfulness, habits and personal change, and I create practical mobile apps."}, {"p": "My journey didn't begin with a wish to write books. It began with a wish to understand myself better — my thoughts, and what a person is truly capable of."}, {"p": "For more than 20 years I have been studying and practicing meditation, breathwork, affirmations, attention techniques and self-observation."}, {"p": "I have always been drawn to questions like these:"}, {"ul": ["Why do some thoughts help us move forward, while others keep us trapped in endless doubt?", "Why do we so often worry about a future that hasn't even arrived yet?", "Can we learn to hear our intuition more clearly?", "How do small daily actions gradually change our lives?"]}, {"p": "I didn't want to stop at beautiful theories. It mattered to me to test ideas against my own experience, watch the results, notice my mistakes and find what truly works in everyday life."}, {"h": "Why I started writing books"}, {"p": "Over time I gathered observations, exercises and practical methods that I wanted to share."}, {"p": "That is how my books came about — on intuition, decision-making, affirmations, intrusive thoughts and fear of the future. Each book is devoted to one specific problem."}, {"books": [[3, "helps you learn to notice the first inner signal."], [4, "— about the moments when fear and doubt get in the way of making a decision."], [2, "shares my many years of experience working with affirmations."], [0, "helps you relate differently to recurring thoughts, without getting pulled into an endless argument with them."], [1, "— about anxiety over the future and the skill of bringing your attention back to the present."]]}, {"p": "My experience of changing how I eat holds a special place. For more than 15 years I have lived without many everyday foods. This path has given me a chance to observe how habits, well-being and my relationship with my own body change."}, {"p": "I don't write to promise instant transformation. I write to give people clear tools they can practice on their own."}, {"h": "Why I started creating apps"}, {"p": "At some point I realized that reading a book isn't enough. We can learn a useful technique or feel inspired by a new idea, and a few days later slip back into old habits."}, {"p": "That's where the idea came from: mobile apps that help carry knowledge into everyday life. You don't need to reread a whole chapter every time to remember your breathing, your attention or how to make a decision. You can open the app, do a short practice and get on with your day."}, {"apps": [[1, "— to bring your attention back to the present moment."], [2, "— to use breathing practices to relax and restore a sense of calm."], [0, "— to train your attention to the first intuitive answer."], [3, "— to make decisions more consciously."], [4, "— to reduce the distracting pull of your phone and take your time back."]]}, {"p": "Gradually, other projects followed, focused on habits, everyday tasks and personal growth."}, {"h": "My core principle"}, {"p": "I'm convinced that change doesn't always require complex systems or hours of practice. Sometimes it's enough to notice a thought, take a few mindful breaths, pause before a habitual reaction or take one small action."}, {"p": "That's why my books and apps are built around simple, practical steps. My goal is to help people get lost in their thoughts less, understand themselves better and find more calm and clarity in everyday life."}, {"p": "I keep learning, experimenting, writing and creating new tools. Because working on yourself isn't a destination — it's a path that continues every single day."}, {"final": ["Don't pay with today for a future that doesn't exist yet.", "Life is happening now.", "And right now is when you can take the next step."]}]}, "zh": {"eyebrow": "我的故事", "title": "二十多年的亲身经验，化为书籍、练习与应用", "stats": [["20+", "年个人修习"], ["15+", "年饮食改变经验"], ["7", "本书"], ["13", "款应用"], ["30", "天实践计划"], ["20", "种网站语言"]], "blocks": [{"p": "我是尼古拉·谢尔巴科夫（Nikolay Shcherbakov）。我写关于思维、直觉、觉察、习惯与个人改变的书，也开发实用的手机应用。"}, {"p": "我的路并不是从想写书开始的，而是从想更了解自己、了解自己的想法，以及人的潜能开始的。"}, {"p": "二十多年来，我一直在学习和实践冥想、呼吸练习、肯定语，以及专注与自我观察的技巧。"}, {"p": "我始终对这些问题充满好奇："}, {"ul": ["为什么有些想法推动我们前进，而另一些却让我们无休止地怀疑？", "为什么我们常常为尚未到来的未来而忧虑？", "我们能否学会更清楚地听见自己的直觉？", "每天微小的行动，是如何一点点改变我们的人生的？"]}, {"p": "我不想停留在漂亮的理论上。对我来说，重要的是用自己的经历去检验每个想法：观察结果，发现错误，找到真正能用在日常生活中的东西。"}, {"h": "我为什么开始写书"}, {"p": "随着时间推移，我积累了许多观察、练习和实用方法，很想把它们分享出来。"}, {"p": "于是，就有了关于直觉、做决定、肯定语、强迫性思维和对未来的恐惧的书。每一本书都聚焦于一个具体的问题。"}, {"books": [[3, "：帮助你学会留意内心最初的信号。"], [4, "：写给那些被恐惧和怀疑阻碍、难以做出决定的时刻。"], [2, "：讲述我多年来使用肯定语的经验。"], [0, "：帮助你换一种方式对待反复出现的念头，而不必与它们无休止地争辩。"], [1, "：关于对未来的焦虑，以及如何把注意力带回当下。"]]}, {"p": "我在饮食改变上的经历占有特别的位置。十五年多来，我的生活中已经没有了许多常见的食物。这段旅程让我得以观察习惯、身体感受以及我与自己身体的关系是如何变化的。"}, {"p": "我写作不是为了承诺立竿见影的改变，而是为了给读者提供清晰易懂、可以自己练习的工具。"}, {"h": "我为什么开始开发应用"}, {"p": "某一刻我意识到：仅仅读完一本书是不够的。我们可能学到一个有用的方法，被一个新想法激励，可几天后又回到了老习惯。"}, {"p": "于是我萌生了开发手机应用的想法，帮助人们把知识带进日常生活。你不必每次都重读整整一章，才想起呼吸、专注或做决定。只要打开应用，做一个简短的练习，然后继续你的一天。"}, {"apps": [[1, "：帮助你把注意力带回当下这一刻。"], [2, "：借助呼吸练习放松身心、恢复平静。"], [0, "：训练你留意最初的直觉回答。"], [3, "：帮助你更有觉察地做决定。"], [4, "：减少手机带来的干扰，把时间还给自己。"]]}, {"p": "渐渐地，又有了其他项目，关注习惯、日常事务和自我成长。"}, {"h": "我的核心原则"}, {"p": "我相信，改变并不总是需要复杂的体系或长达数小时的练习。有时，只需察觉一个念头，做几次有意识的呼吸，在惯性反应前停一停，或者完成一个小小的行动。"}, {"p": "正因如此，我的书和应用都围绕简单、实用的步骤展开。我的目标是帮助人们少一些在思绪中迷失，多一些对自己的理解，在日常生活中找到更多的平静与清晰。"}, {"p": "我仍在不断学习、尝试、写作，创造新的工具。因为自我成长不是终点，而是一条每天都在延续的路。"}, {"final": ["别用今天，去为尚未到来的未来买单。", "生活就发生在此刻。", "而此刻，你就可以迈出下一步。"]}]}};
BOOKS[0].imgRu="/img/b7c4e3b871.webp";
const EXTRA={"en": {"ed_en": "English edition", "ed_ru": "Russian edition", "read_free": "Read a free excerpt", "android": "Android", "ios_note": "Not on iPhone yet — get the news on Telegram", "back_books": "All books", "pairs": "Goes well with", "copy_link": "Copy link", "link_copied": "Link copied"}, "zh": {"ed_en": "英文版", "ed_ru": "俄文版", "read_free": "免费试读", "android": "Android", "ios_note": "暂无 iPhone 版本 — 在 Telegram 获取最新消息", "back_books": "全部书籍", "pairs": "搭配推荐", "copy_link": "复制链接", "link_copied": "链接已复制"}};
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
const ML_TXT={"en": {"ml_title": "Free practices by email", "ml_lead": "Short exercises, new books and apps — about twice a month.", "ml_ph": "Your email", "ml_btn": "Subscribe", "ml_ok": "Almost done! Check your inbox and confirm your subscription.", "ml_note": "No spam. Unsubscribe anytime.", "ml_bad": "Enter a valid email address.", "ml_err": "Couldn't subscribe right now. Please try again later or join on Telegram."}, "zh": {"ml_title": "免费练习发送到邮箱", "ml_lead": "简短练习、新书与新应用——大约每月两次。", "ml_ph": "你的邮箱", "ml_btn": "订阅", "ml_ok": "快完成了！请查收邮件并确认订阅。", "ml_note": "不发垃圾邮件，可随时退订。", "ml_bad": "请输入有效的邮箱地址。", "ml_err": "暂时无法订阅。请稍后再试，或加入 Telegram。"}};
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

const CT_TXT={"en": {"ct_note": "Write to me — I read every message.", "ct_mail": "Email me", "ct_copy": "Copy address", "ct_copied": "Address copied", "ct_tg": "Or follow the Telegram channel"}, "zh": {"ct_note": "欢迎来信——每条消息我都会读。", "ct_mail": "发送邮件", "ct_copy": "复制地址", "ct_copied": "地址已复制", "ct_tg": "或关注 Telegram 频道"}};
for(const lg in CT_TXT){ if(T[lg]) Object.assign(T[lg],CT_TXT[lg]); }
document.getElementById("ct-copy")?.addEventListener("click", async e=>{
  const b=e.currentTarget, a="hello@nikolayshcherbakov.com";
  try{ await navigator.clipboard.writeText(a); b.textContent="✓ "+t("ct_copied"); setTimeout(()=>{ b.textContent=t("ct_copy"); },2500); }
  catch(err){ const r=document.createRange(); r.selectNodeContents(document.getElementById("ct-addr")); const s=getSelection(); s.removeAllRanges(); s.addRange(r); }
});

const CF_TXT={"en": {"cf_sending": "Sending…", "cf_ok": "Thank you! Your message has been sent. I'll reply to your email.", "cf_fail": "Couldn't send the message. Please try again later or write to me on Telegram.", "cf_tg": "Or write on Telegram"}, "zh": {"cf_sending": "正在发送…", "cf_ok": "谢谢！消息已发送，我会通过邮件回复你。", "cf_fail": "消息发送失败。请稍后再试，或在 Telegram 上联系我。", "cf_tg": "或在 Telegram 上联系我"}};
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
