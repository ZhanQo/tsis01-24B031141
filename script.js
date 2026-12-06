/* ============================================================
   Portfolio interactions
   - Language switching (kk / ru / en) with localStorage
   - Mobile menu toggle
   - Reveal-on-scroll animations
   ============================================================ */

/**
 * Translations. Every visible string on the page is defined here and
 * applied to elements carrying the matching data-i18n attribute.
 */
const translations = {
  kk: {
    "meta.title": "Студент портфолиосы — ҚБТУ",
    skip: "Мазмұнға өту",
    brand: "Студент портфолиосы",
    "menu.open": "Мәзірді ашу",
    "nav.home": "Басты бет",
    "nav.education": "Білім",
    "nav.subjects": "Пәндер",
    "nav.activities": "Әрекеттер",
    "nav.projects": "Жобалар",
    "nav.plans": "Жоспарлар",
    "nav.contact": "Байланыс",
    "hero.badge": "ҚБТУ 3-курс студенты",
    "hero.title": "Болашақ бағдарлама әзірлеуші",
    "hero.lead":
      "Мен ҚБТУ-да ВТиПО мамандығы бойынша 3-курс студентімін. Бағдарламалау мен технологиялар қызықтырады, болашақта бағдарлама әзірлеуші болып жұмыс істеуді мақсат етіп отырмын.",
    "hero.projectsBtn": "Жобаларды көру",
    "hero.contactBtn": "Байланысқа шығу",
    "profile.role": "Қазақ-Британ техникалық университеті",
    "profile.majorLabel": "Мамандық",
    "profile.yearLabel": "Курс",
    "profile.year": "3-курс студенті",
    "chip.programming": "Бағдарламалау",
    "chip.technology": "Технологиялар",
    "education.title": "Білім",
    "education.sub": "Оқу бағытым",
    "education.uniLabel": "Университет",
    "education.uniName": "ҚБТУ — Қазақ-Британ техникалық университеті",
    "education.majorLabel": "Мамандық",
    "education.major": "ВТиПО (Есептеу техникасы және бағдарламалық қамтамасыз ету)",
    "education.yearLabel": "Курс",
    "education.year": "3-курс студенті",
    "education.schoolLabel": "Мектеп",
    "education.schoolName": "Мұхтар Арынов атындағы № 24 лицей",
    "education.gradYearLabel": "Бітіру жылы",
    "education.honorLabel": "Жетістігі",
    "education.honor": "Қызыл аттестатпен бітірген",
    "subjects.title": "Таңдамалы пәндер",
    "subjects.sub": "ҚБТУ оқу жоспарынан таңдалған пәндер",
    "subjects.note": "Оқу жоспарыма кіретін таңдамалы пәндер.",
    "subjects.catProg": "Бағдарламалау және әзірлеу",
    "subjects.prog1": "Бағдарламалау принциптері I және II",
    "subjects.prog2": "Алгоритмдер және деректер құрылымдары",
    "subjects.prog3": "Объектіге бағдарланған бағдарламалау және жобалау",
    "subjects.prog4": "Веб-әзірлеу",
    "subjects.catCs": "Компьютерлік ғылымдар",
    "subjects.cs1": "Деректер қоры",
    "subjects.cs2": "Операциялық жүйелер және жүйелік бағдарламалау",
    "subjects.cs3": "Компьютерлік жүйелер архитектурасы",
    "subjects.catMath": "Математика",
    "subjects.math1": "Математикалық анализ",
    "subjects.math2": "Инженерлер үшін сызықтық алгебра",
    "subjects.math3": "Дифференциалдық теңдеулер",
    "subjects.catEng": "Инженерия",
    "subjects.eng1": "Электротехниканың теориялық негіздері 1",
    "activities.title": "Әрекеттер мен қызығушылықтар",
    "activities.sub": "Уақытым қалай өтетіні",
    "activities.programmingTitle": "Бағдарламалау",
    "activities.programmingText": "Код жазуды үйрену және бағдарламалардың жұмыс істеуін зерттеу.",
    "activities.technologyTitle": "Технологиялар",
    "activities.technologyText": "Технология әлеміндегі жаңа құралдар мен трендтерді қадағалау.",
    "activities.sportsTitle": "Спорт",
    "activities.sportsText": "Спортпен айналысуды және белсенді өмір салтын ұстануды ұнатамын.",
    "activities.dombraTitle": "Домбыра тарту",
    "activities.dombraText": "Қазақтың дәстүрлі музыкалық аспабы — домбырада тартуды ұнатамын.",
    "activities.walkingTitle": "Серып серу",
    "activities.walkingText": "Серып шығуды және ашық ауада уақыт өткізуді ұнатамын.",
    "projects.title": "Жобалар",
    "projects.sub": "Немен айналысып жүрмін",
    "projects.badge": "Жеке жоба",
    "projects.desc":
      "OpenAir KZ — ауа сапасы туралы деректерді, соның ішінде PM2.5 және PM10 өлшемдерін жинауға, сақтауға және жариялауға арналған ашық басты платформа. Алғашқы сынақ аймағы — Қазақстанның Алматы қаласы.",
    "projects.techLabel": "Технологиялар стекі",
    "projects.tech.fastapi": "FastAPI — серверлік API",
    "projects.tech.postgres": "PostgreSQL — деректер қоры",
    "projects.tech.frontend": "Frontend — пайдаланушыға арналған веб-сайт",
    "projects.tech.docker": "Docker Compose — қосымша компоненттерін басқару және іске қосу",
    "projects.tech.pm": "PM2.5 және PM10 — ауа сапасының өлшемдері",
    "projects.githubBtn": "GitHub-те көру",
    "projects.purposeLabel": "Мақсаты",
    "projects.purposeValue": "Ауа сапасы туралы деректерді жинау, сақтау және жариялау",
    "projects.screenshotAlt": "OpenAir KZ — жоба",
    "plans.title": "Болашақ жоспарлар",
    "plans.sub": "Мен қарай бағытталғанмын",
    "plans.goal": "Мансаттық мақсат: бағдарлама әзірлеуші",
    "plans.learnTitle": "Үйрену",
    "plans.learnText":
      "ҚБТУ-да оқу кезінде бағдарламалау және информатика негіздерін берік меңгеру.",
    "plans.skillsTitle": "Дағдыларды дамыту",
    "plans.skillsText":
      "Кәсіби әзірлеушілер қолданатын құралдар, тілдер мен фреймворктермен тәжірибе жасау.",
    "plans.buildTitle": "Жобалар жасау",
    "plans.buildText":
      "OpenAir KZ сияқты жеке жобалар жасау арқылы білімімді тәжірибеде қолдану.",
    "contact.title": "Байланыс",
    "contact.sub": "Хабарласу",
    "contact.intro":
      "Бірге оқитын студенттермен және әзірлеушілермен байланысқа ашқым келеді.",
    "contact.emailLabel": "Электрондық пошта",
    "contact.githubLabel": "GitHub",
    "contact.note": "Телефон нөмірім мен басқа жеке байланыс деректерін осы жерде жарияламаймын.",
    "privacy.title": "Құпиялық",
    "privacy.sub": "Деректер туралы",
    "privacy.text":
      "Бұл жеке портфолио сайты. Құпия жеке ақпарат — үй мекенжайы, телефон нөмірі, студенттік билет және жеке құжаттар — мұнда жарияланбайды. Байланыс деректері тек менің келісімімбен, әдейі қосылған жағдайда ғана көрсетіледі.",
    "footer.text": "Студент портфолиосы — HTML, CSS және JavaScript көмегімен жасалған.",
  },
  ru: {
    "meta.title": "Портфолио студента — КБТУ",
    skip: "Перейти к содержимому",
    brand: "Портфолио студента",
    "menu.open": "Открыть меню",
    "nav.home": "Главная",
    "nav.education": "Образование",
    "nav.subjects": "Предметы",
    "nav.activities": "Занятия",
    "nav.projects": "Проекты",
    "nav.plans": "Планы",
    "nav.contact": "Контакты",
    "hero.badge": "Студент 3 курса КБТУ",
    "hero.title": "Будущий разработчик ПО",
    "hero.lead":
      "Я студент 3 курса КБТУ по специальности ВТиПО. Интересуюсь программированием и технологиями и стремлюсь к карьере разработчика программного обеспечения.",
    "hero.projectsBtn": "Мои проекты",
    "hero.contactBtn": "Связаться со мной",
    "profile.role": "Казахстанско-Британский технический университет",
    "profile.majorLabel": "Специальность",
    "profile.yearLabel": "Курс",
    "profile.year": "Студент 3 курса",
    "chip.programming": "Программирование",
    "chip.technology": "Технологии",
    "education.title": "Образование",
    "education.sub": "Мой учебный путь",
    "education.uniLabel": "Университет",
    "education.uniName": "КБТУ — Казахстанско-Британский технический университет",
    "education.majorLabel": "Специальность",
    "education.major": "ВТиПО (Вычислительная техника и программное обеспечение)",
    "education.yearLabel": "Курс",
    "education.year": "Студент 3 курса",
    "education.schoolLabel": "Школа",
    "education.schoolName": "Лицей № 24 имени Мухтара Арынова",
    "education.gradYearLabel": "Год окончания",
    "education.honorLabel": "Достижение",
    "education.honor": "Окончание с красным аттестатом (с отличием)",
    "subjects.title": "Избранные дисциплины",
    "subjects.sub": "Предметы из учебной программы КБТУ",
    "subjects.note": "Выбранные предметы из моей учебной программы.",
    "subjects.catProg": "Программирование и разработка",
    "subjects.prog1": "Основы программирования I и II",
    "subjects.prog2": "Алгоритмы и структуры данных",
    "subjects.prog3": "Объектно-ориентированное программирование и проектирование",
    "subjects.prog4": "Веб-разработка",
    "subjects.catCs": "Компьютерные науки",
    "subjects.cs1": "Базы данных",
    "subjects.cs2": "Операционные системы и системное программирование",
    "subjects.cs3": "Архитектура компьютерных систем",
    "subjects.catMath": "Математика",
    "subjects.math1": "Математический анализ",
    "subjects.math2": "Линейная алгебра для инженеров",
    "subjects.math3": "Дифференциальные уравнения",
    "subjects.catEng": "Инженерия",
    "subjects.eng1": "Теоретические основы электротехники 1",
    "activities.title": "Занятия и интересы",
    "activities.sub": "На что я трачу время",
    "activities.programmingTitle": "Программирование",
    "activities.programmingText": "Учу программирование и разбираюсь, как работает софт.",
    "activities.technologyTitle": "Технологии",
    "activities.technologyText": "Слежу за новыми инструментами и трендами в мире технологий.",
    "activities.sportsTitle": "Спорт",
    "activities.sportsText": "Люблю заниматься спортом и вести активный образ жизни.",
    "activities.dombraTitle": "Игра на домбре",
    "activities.dombraText": "Люблю играть на домбре — традиционном казахском музыкальном инструменте.",
    "activities.walkingTitle": "Прогулки",
    "activities.walkingText": "Люблю гулять и проводить время на свежем воздухе.",
    "projects.title": "Проекты",
    "projects.sub": "Над чем я работаю",
    "projects.badge": "Личный проект",
    "projects.desc":
      "OpenAir KZ — открытая платформа для сбора, хранения и публикации данных о качестве воздуха, включая измерения PM2.5 и PM10. Первая пилотная зона — город Алматы, Казахстан.",
    "projects.techLabel": "Технологический стек",
    "projects.tech.fastapi": "FastAPI — серверный API",
    "projects.tech.postgres": "PostgreSQL — база данных",
    "projects.tech.frontend": "Frontend — сайт для пользователей",
    "projects.tech.docker": "Docker Compose — управление и запуск компонентов приложения",
    "projects.tech.pm": "PM2.5 и PM10 — измерения качества воздуха",
    "projects.githubBtn": "Открыть на GitHub",
    "projects.purposeLabel": "Назначение",
    "projects.purposeValue": "Сбор, хранение и публикация данных о качестве воздуха",
    "projects.screenshotAlt": "Проект OpenAir KZ",
    "plans.title": "Планы на будущее",
    "plans.sub": "К чему я стремлюсь",
    "plans.goal": "Цель карьеры: разработчик ПО",
    "plans.learnTitle": "Учиться",
    "plans.learnText":
      "Получить прочную базу в программировании и информатике во время учёбы в КБТУ.",
    "plans.skillsTitle": "Развивать навыки",
    "plans.skillsText":
      "Практиковаться с инструментами, языками и фреймворками, которые используют профессиональные разработчики.",
    "plans.buildTitle": "Создавать проекты",
    "plans.buildText":
      "Создавать личные проекты, такие как OpenAir KZ, чтобы применять знания на практике.",
    "contact.title": "Контакты",
    "contact.sub": "Как связаться",
    "contact.intro": "Открыт к общению с однокурсниками и разработчиками.",
    "contact.emailLabel": "Электронная почта",
    "contact.githubLabel": "GitHub",
    "contact.note": "Номер телефона и другие личные контакты я здесь не публикую.",
    "privacy.title": "Конфиденциальность",
    "privacy.sub": "О данных",
    "privacy.text":
      "Это сайт личного портфолио. Личные данные — домашний адрес, номер телефона, студенческий билет и личные документы — здесь не публикуются. Контактные данные размещаются только с моего согласия и добавляются намеренно.",
    "footer.text": "Портфолио студента — создано на HTML, CSS и JavaScript.",
  },
  en: {
    "meta.title": "Student Portfolio — KBTU",
    skip: "Skip to content",
    brand: "Student Portfolio",
    "menu.open": "Open menu",
    "nav.home": "Home",
    "nav.education": "Education",
    "nav.subjects": "Coursework",
    "nav.activities": "Activities",
    "nav.projects": "Projects",
    "nav.plans": "Plans",
    "nav.contact": "Contact",
    "hero.badge": "Third-year student at KBTU",
    "hero.title": "Aspiring Software Developer",
    "hero.lead":
      "I am a third-year student at KBTU majoring in ВТиПО. I am interested in programming and technology, and I am working toward a career as a software developer.",
    "hero.projectsBtn": "View Projects",
    "hero.contactBtn": "Contact Me",
    "profile.role": "Kazakh-British Technical University",
    "profile.majorLabel": "Major",
    "profile.yearLabel": "Year",
    "profile.year": "Third-year student",
    "chip.programming": "Programming",
    "chip.technology": "Technology",
    "education.title": "Education",
    "education.sub": "My academic background",
    "education.uniLabel": "University",
    "education.uniName": "KBTU — Kazakh-British Technical University",
    "education.majorLabel": "Major",
    "education.major": "ВТиПО (Computer Engineering and Software)",
    "education.yearLabel": "Year",
    "education.year": "Third-year student",
    "education.schoolLabel": "High school",
    "education.schoolName": "Lyceum No. 24 named after Mukhtar Arynov",
    "education.gradYearLabel": "Graduation year",
    "education.honorLabel": "Achievement",
    "education.honor": "Graduated with a red honors certificate",
    "subjects.title": "Selected Coursework",
    "subjects.sub": "Selected subjects from my KBTU curriculum",
    "subjects.note": "Selected subjects from my academic curriculum.",
    "subjects.catProg": "Programming & Development",
    "subjects.prog1": "Principles of Programming I & II",
    "subjects.prog2": "Algorithms and Data Structures",
    "subjects.prog3": "Object-Oriented Programming and Design",
    "subjects.prog4": "Web Development",
    "subjects.catCs": "Computer Science",
    "subjects.cs1": "Databases",
    "subjects.cs2": "Operating Systems and System Programming",
    "subjects.cs3": "Computer Systems Architecture",
    "subjects.catMath": "Mathematics",
    "subjects.math1": "Calculus",
    "subjects.math2": "Linear Algebra for Engineers",
    "subjects.math3": "Differential Equations",
    "subjects.catEng": "Engineering",
    "subjects.eng1": "Theoretical Foundations of Electrical Engineering 1",
    "activities.title": "Activities & Interests",
    "activities.sub": "What I spend my time on",
    "activities.programmingTitle": "Programming",
    "activities.programmingText": "Learning to code and exploring how software works.",
    "activities.technologyTitle": "Technology",
    "activities.technologyText": "Following new tools and trends in the tech world.",
    "activities.sportsTitle": "Sports",
    "activities.sportsText": "I enjoy doing sports and staying physically active.",
    "activities.dombraTitle": "Playing the Dombra",
    "activities.dombraText": "I enjoy playing the dombra, the traditional Kazakh musical instrument.",
    "activities.walkingTitle": "Walking",
    "activities.walkingText": "I like going for walks and spending time outdoors.",
    "projects.title": "Projects",
    "projects.sub": "What I am working on",
    "projects.badge": "Personal project",
    "projects.desc":
      "OpenAir KZ is an open-source platform for collecting, storing and sharing air-quality data, including PM2.5 and PM10 measurements. Its initial pilot area is Almaty, Kazakhstan.",
    "projects.techLabel": "Technology stack",
    "projects.tech.fastapi": "FastAPI — backend API",
    "projects.tech.postgres": "PostgreSQL — database",
    "projects.tech.frontend": "Frontend — user-facing website",
    "projects.tech.docker": "Docker Compose — managing and running application components",
    "projects.tech.pm": "PM2.5 and PM10 — air-quality measurements",
    "projects.githubBtn": "View on GitHub",
    "projects.purposeLabel": "Purpose",
    "projects.purposeValue": "Collecting, storing and sharing air-quality data",
    "projects.screenshotAlt": "OpenAir KZ project",
    "plans.title": "Future Plans",
    "plans.sub": "Where I am heading",
    "plans.goal": "Career goal: Software Developer",
    "plans.learnTitle": "Learn",
    "plans.learnText":
      "Build a strong foundation in programming and computer science during my studies at KBTU.",
    "plans.skillsTitle": "Develop skills",
    "plans.skillsText":
      "Practice with the tools, languages and frameworks used by professional developers.",
    "plans.buildTitle": "Build projects",
    "plans.buildText":
      "Create personal projects like OpenAir KZ to apply what I learn in practice.",
    "contact.title": "Contact",
    "contact.sub": "Get in touch",
    "contact.intro": "I am open to connecting with fellow students and developers.",
    "contact.emailLabel": "Email",
    "contact.githubLabel": "GitHub",
    "contact.note": "I do not publish my phone number or other personal contact details here.",
    "privacy.title": "Privacy",
    "privacy.sub": "About your data",
    "privacy.text":
      "This is a personal portfolio website. Sensitive personal information — such as my home address, phone number, student ID and private documents — is not published here. Contact details appear only with my consent and are added intentionally.",
    "footer.text": "Student portfolio — built with HTML, CSS and JavaScript.",
  },
};

const STORAGE_KEY = "portfolio-lang";
const SUPPORTED_LANGS = ["kk", "ru", "en"];

const langButtons = document.querySelectorAll(".lang-btn");
const menuButton = document.querySelector(".menu-btn");
const siteNav = document.getElementById("site-nav");

/* ---------- Language switching ---------- */

function setLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) lang = "kk";

  const dict = translations[lang];

  // Text content for elements marked with data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = dict[key];
    if (value !== undefined) el.textContent = value;
  });

  // aria-label values for elements marked with data-i18n-aria
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const value = dict[el.getAttribute("data-i18n-aria")];
    if (value !== undefined) el.setAttribute("aria-label", value);
  });

  document.documentElement.lang = lang;
  document.title = dict["meta.title"];
  localStorage.setItem(STORAGE_KEY, lang);

  // Reflect the active language on the toggle buttons
  langButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

// Restore the visitor's last chosen language
setLanguage(localStorage.getItem(STORAGE_KEY) || "kk");

/* ---------- Mobile menu ---------- */

function closeMenu() {
  siteNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("data-i18n-aria", "menu.open");
  menuButton.setAttribute("aria-label", translations[document.documentElement.lang]["menu.open"]);
}

menuButton.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("data-i18n-aria", isOpen ? "menu.close" : "menu.open");
  menuButton.setAttribute(
    "aria-label",
    translations[document.documentElement.lang][isOpen ? "menu.close" : "menu.open"]
  );
});

// Close the menu after choosing a section, and on Escape
siteNav.addEventListener("click", (e) => {
  if (e.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && siteNav.classList.contains("open")) closeMenu();
});

// Extra aria-label text used only for the open state
translations.kk["menu.close"] = "Мәзірді жабу";
translations.ru["menu.close"] = "Закрыть меню";
translations.en["menu.close"] = "Close menu";

/* ---------- Reveal-on-scroll animation ---------- */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- Footer year ---------- */

document.getElementById("year").textContent = String(new Date().getFullYear());
