import { Layout, Layers, Rocket, ShieldCheck, Users, Wrench } from 'lucide-react'

export const abdumalik = {
  id: 'abdumalik',
  name: 'Abdumalik Mahmudbekov',
  role: 'Frontend Developer',
  avatar: '/abdumalik.jpg',
  initials: 'AM',
  techs: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Ant Design', 'Git'],
  email: 'abdumalikmahmudbekov25@gmail.com',
  telegram: 'https://t.me/MrNolan_7',
  telegramDisplay: '@MrNolan_7',
  github: null,
  githubDisplay: null,
  phone: null,
  phoneRaw: null,

  skillCategories: [
    {
      title: 'Frontend',
      icon: Layout,
      color: 'text-primary',
      skills: ['React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Web Design'],
    },
    {
      title: 'UI & Styling',
      icon: Layers,
      color: 'text-sky-500',
      skills: ['Tailwind CSS', 'Ant Design', 'Component-based UI', 'Responsive Design'],
    },
    {
      title: 'Tools & Workflow',
      icon: Wrench,
      color: 'text-amber-500',
      skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'npm', 'REST API'],
    },
  ],

  experience: [
    {
      company: 'Mars IT',
      role: {
        uz: 'Frontend Developer',
        ru: 'Frontend-разработчик',
        en: 'Frontend Developer',
      },
      period: {
        uz: '2024 — hozirgacha',
        ru: '2024 — настоящее время',
        en: '2024 — Present',
      },
      badge: {
        uz: 'Hozirda faol',
        ru: 'Сейчас работаю',
        en: 'Currently working',
      },
      duties: {
        uz: [
          'Mars IT o‘quv markazi uchun frontend yo‘nalishidagi web sahifa va ilovalarni ishlab chiqish.',
          'React va TypeScript asosida qayta ishlatiladigan, toza komponentlar yaratish.',
          'Responsive va foydalanuvchiga qulay interfeyslarni yig‘ish.',
          'Jamoa bilan hamkorlikda yangi funksiyalarni rejalashtirish va joriy etish.',
        ],
        ru: [
          'Разработка веб-страниц и приложений для учебного центра Mars IT.',
          'Создание переиспользуемых и чистых компонентов на React и TypeScript.',
          'Вёрстка адаптивных и удобных для пользователя интерфейсов.',
          'Планирование и внедрение новых функций совместно с командой.',
        ],
        en: [
          'Developing web pages and applications for the Mars IT education centre.',
          'Building reusable, clean components with React and TypeScript.',
          'Implementing responsive and user-friendly interfaces.',
          'Planning and shipping new features together with the team.',
        ],
      },
    },
  ],

  education: [
    {
      institution: 'Mars IT',
      field: {
        uz: 'Frontend dasturlash',
        ru: 'Frontend-разработка',
        en: 'Frontend Development',
      },
      period: '2023 — 2024',
    },
    {
      institution: 'Tashkent Pedagogical College',
      field: {
        uz: 'Kompyuter tarmoqlari va IT-servis',
        ru: 'Компьютерные сети и IT-сервис',
        en: 'Computer networks and IT-service',
      },
      period: {
        uz: '2025 — 2026 (hozirgacha)',
        ru: '2025 — 2026 (по настоящее время)',
        en: '2025 — 2026 (Present)',
      },
    },
  ],

  projects: [
    {
      name: 'Hodiy Avto',
      link: 'https://my-avto.vercel.app/',
      badge: 'React • React Router • i18n • PWA',
      desc: {
        uz: [
          'Toshkentdagi avtomobil sotuv markazi uchun zamonaviy veb-sayt.',
          'Avtomobillar katalogi, batafsil ko‘rish va tanlanganlar bo‘limi.',
          'Ko‘p tillilik (uz/ru), moslashuvchan dizayn va PWA qo‘llab-quvvatlashi.',
        ],
        ru: [
          'Современный сайт для автосалона в Ташкенте.',
          'Каталог автомобилей, подробный просмотр и раздел избранного.',
          'Мультиязычность (uz/ru), адаптивный дизайн и поддержка PWA.',
        ],
        en: [
          'A modern website for a car dealership in Tashkent.',
          'Car catalog, detailed view and favourites section.',
          'Multilingual UI (uz/ru), responsive design and PWA support.',
        ],
      },
    },
    {
      name: 'Developgram',
      link: 'https://developgram-otcx.vercel.app/',
      badge: 'React • React Router • REST API',
      desc: {
        uz: [
          'Dasturchilar uchun ijtimoiy makon: profil, kontaktlar va suhbatlar.',
          'Hikoyalar (stories), chat va fayl almashish funksiyalari.',
          'Autentifikatsiya, foydalanuvchi qidiruvi va sozlamalar.',
        ],
        ru: [
          'Социальное пространство для разработчиков: профиль, контакты и чаты.',
          'Функции историй (stories), чата и обмена файлами.',
          'Авторизация, поиск пользователей и настройки.',
        ],
        en: [
          'A social space for developers: profile, contacts and conversations.',
          'Stories, chat and file-sharing features.',
          'Authentication, user search and settings.',
        ],
      },
    },
  ],

  softSkills: [
    {
      title: {
        uz: 'Jamoada ishlash',
        ru: 'Работа в команде',
        en: 'Teamwork',
      },
      desc: {
        uz: 'Frontend va backend dasturchilar bilan hamkorlikda ishlash, fikrlarni aniq yetkazish va umumiy maqsad sari harakat qilish.',
        ru: 'Работа в связке с frontend- и backend-разработчиками, умение ясно доносить мысли и двигаться к общей цели.',
        en: 'Working side by side with frontend and backend developers, communicating clearly and moving toward a shared goal.',
      },
      icon: Users,
      color: 'text-sky-400',
      bg: 'bg-sky-500/10',
      borderHover: 'hover:border-sky-500/40',
    },
    {
      title: {
        uz: 'Mas’uliyatlilik',
        ru: 'Ответственность',
        en: 'Responsibility',
      },
      desc: {
        uz: 'Topshiriqlarni o‘z vaqtida va sifatli bajarish, kod sifati hamda foydalanuvchi tajribasiga e’tibor qaratish.',
        ru: 'Качественное и своевременное выполнение задач, внимание к качеству кода и пользовательскому опыту.',
        en: 'Delivering tasks on time and with quality, with attention to code quality and user experience.',
      },
      icon: ShieldCheck,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      borderHover: 'hover:border-emerald-500/40',
    },
    {
      title: {
        uz: 'Tez o‘rganish',
        ru: 'Быстрое обучение',
        en: 'Fast learning',
      },
      desc: {
        uz: 'Yangi texnologiya va vositalarni tez o‘zlashtirib, amaliyotda qo‘llash. Hozirda full-stack yo‘nalishida rivojlanmoqda.',
        ru: 'Быстро осваиваю новые технологии и инструменты и применяю их на практике. Сейчас развиваюсь в full-stack направлении.',
        en: 'Quickly picking up new technologies and tools and applying them in practice. Currently growing into full-stack development.',
      },
      icon: Rocket,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      borderHover: 'hover:border-amber-500/40',
    },
  ],

  copy: {
    uz: {
      badge: 'SoftCode Team • Rezyume',
      status: 'Ishga tayyor',
      aboutTitle: 'Men haqimda',
      about:
        '1+ yillik tajribaga ega Frontend dasturchiman. Asosiy stekim — React, TypeScript, JavaScript va Tailwind CSS. Hozirda full-stack yo‘nalishida bilimlarimni kengaytirib, mahsulotni g‘oyadan tayyor yechimgacha olib borish ustida ishlayapman.',
      goalTitle: 'Kasbiy maqsad',
      goal:
        'Zamonaviy, tez va foydalanuvchiga qulay web ilovalar yaratish; full-stack yo‘nalishida chuqurlashib, mahsulotni g‘oyadan deploygacha mustaqil olib boradigan mutaxassis bo‘lish.',
      skillsTitle: 'Texnik ko‘nikmalar',
      skillsSubtitle: 'Yo‘nalishlar bo‘yicha texnologiyalar to‘plami',
      experienceTitle: 'Ish tajribasi',
      experienceSubtitle: 'Amaliy faoliyat va mas’uliyatlar',
      dutiesLabel: 'Asosiy vazifalar',
      educationTitle: 'Ta’lim',
      educationSubtitle: 'Professional tayyorgarlik',
      projectsTitle: 'Loyihalar',
      projectsSubtitle: 'Amaliyotda yaratilgan va jonli ishlayotgan web ilovalar',
      softTitle: 'Shaxsiy fazilatlar',
      softSubtitle: 'Jamoada samarali ishlashga yordam beradigan ko‘nikmalar',
      contactTitle: 'Loyiha ustida ishlaymizmi?',
      contactIntro: 'Yangi loyiha, hamkorlik yoki ish taklifi bo‘yicha bog‘lanish uchun qulay kanalni tanlang.',
      telegramBtn: 'Telegramda yozish',
      emailBtn: 'Email yozish',
      copyEmail: 'Emailni nusxalash',
      copied: 'Nusxalandi',
      openProject: 'Loyihani ochish',
      softcodeBtn: 'SoftCode orqali bog‘lanish',
      stats: [
        { value: '1+', label: 'Yillik tajriba' },
        { value: '2', label: 'Jonli loyiha' },
        { value: '6+', label: 'Texnologiya' },
        { value: 'Mars IT', label: 'Ish joyi' },
      ],
    },
    ru: {
      badge: 'SoftCode Team • Резюме',
      status: 'Открыт к работе',
      aboutTitle: 'Обо мне',
      about:
        'Frontend-разработчик с опытом 1+ года. Мой основной стек — React, TypeScript, JavaScript и Tailwind CSS. Сейчас расширяю знания в full-stack разработке и стремлюсь доводить продукт от идеи до готового решения.',
      goalTitle: 'Профессиональная цель',
      goal:
        'Создавать современные, быстрые и удобные веб-приложения; углубиться в full-stack разработку и стать специалистом, который ведёт продукт от идеи до деплоя.',
      skillsTitle: 'Технические навыки',
      skillsSubtitle: 'Технологии по направлениям',
      experienceTitle: 'Опыт работы',
      experienceSubtitle: 'Практическая деятельность и обязанности',
      dutiesLabel: 'Основные задачи',
      educationTitle: 'Образование',
      educationSubtitle: 'Профессиональная подготовка',
      projectsTitle: 'Проекты',
      projectsSubtitle: 'Реализованные и работающие веб-приложения',
      softTitle: 'Личные качества',
      softSubtitle: 'Навыки для эффективной работы в команде',
      contactTitle: 'Обсудим проект?',
      contactIntro: 'Выберите удобный канал, чтобы обсудить новый проект, сотрудничество или предложение о работе.',
      telegramBtn: 'Написать в Telegram',
      emailBtn: 'Написать на email',
      copyEmail: 'Скопировать email',
      copied: 'Скопировано',
      openProject: 'Открыть проект',
      softcodeBtn: 'Связаться через SoftCode',
      stats: [
        { value: '1+', label: 'Года опыта' },
        { value: '2', label: 'Живых проекта' },
        { value: '6+', label: 'Технологий' },
        { value: 'Mars IT', label: 'Место работы' },
      ],
    },
    en: {
      badge: 'SoftCode Team • Resume',
      status: 'Open to work',
      aboutTitle: 'About me',
      about:
        'I’m a Frontend Developer with 1+ years of experience. My core stack is React, TypeScript, JavaScript and Tailwind CSS. I’m currently expanding into full-stack development and working toward delivering products end to end.',
      goalTitle: 'Career goal',
      goal:
        'Build modern, fast and user-friendly web applications; go deeper into full-stack development and become a developer who can take a product from idea to deployment.',
      skillsTitle: 'Technical skills',
      skillsSubtitle: 'Technologies grouped by direction',
      experienceTitle: 'Experience',
      experienceSubtitle: 'Practical work and responsibilities',
      dutiesLabel: 'Key responsibilities',
      educationTitle: 'Education',
      educationSubtitle: 'Professional training',
      projectsTitle: 'Projects',
      projectsSubtitle: 'Web applications built and running in production',
      softTitle: 'Personal qualities',
      softSubtitle: 'Skills that help me work effectively in a team',
      contactTitle: 'Shall we build something together?',
      contactIntro: 'Pick the channel that works best for you to discuss a new project, collaboration or a job offer.',
      telegramBtn: 'Message on Telegram',
      emailBtn: 'Send an email',
      copyEmail: 'Copy email',
      copied: 'Copied',
      openProject: 'Open project',
      softcodeBtn: 'Contact via SoftCode',
      stats: [
        { value: '1+', label: 'Year of experience' },
        { value: '2', label: 'Live projects' },
        { value: '6+', label: 'Technologies' },
        { value: 'Mars IT', label: 'Workplace' },
      ],
    },
  },
}
