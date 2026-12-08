import OdiljonResume from '../components/OdiljonResume'
import { odiljon } from '../data/odiljon'
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Send,
  Globe,
  MapPin,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  Target,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Server,
  Layout,
  Database,
  Wrench,
  Copy,
  Check,
  Calendar,
  Layers,
  HeartHandshake,
  Users,
  ShieldCheck,
  BookOpen,
  Lightbulb,
  Rocket
} from 'lucide-react'
import { Reveal } from '../components/UI'
import { useLanguage } from '../i18n/LanguageContext'
import AbdurahimResume from '../components/AbdurahimResume'
import { abdurahim } from '../data/abdurahim'

// Custom GitHub SVG icon
function GithubIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

const membersData = {
  [odiljon.id]: odiljon,
  [abdurahim.id]: abdurahim,
  begzod: {
    isDetailedResume: true,
    name: 'BEGZOD MAVLONOV',
    role: 'Middle Python Backend Developer | IT Tutor',
    avatar: '/portfolio_rasm.png',
    address: 'Toshkent, O‘zbekiston',
    email: 'begzodmavlonov250@gmail.com',
    github: 'https://github.com/BEgzod60',
    githubDisplay: 'github.com/BEgzod60',
    phone: '+998 93 384 9350',
    phoneRaw: '+998933849350',
    telegram: 'https://t.me/begzodmavlonov',
    telegramDisplay: '@begzodmavlonov',
    website: 'https://begzod-portfolio.vercel.app/#top',
    websiteDisplay: 'begzod-portfolio.vercel.app',
    
    about: {
      uz: "Axborot texnologiyalari sohasida rivojlanayotgan, Python Backend Development va zamonaviy web texnologiyalariga qiziquvchi yosh mutaxassisman. IT sohasida 1,5 yillik ta'lim va amaliy o‘rganish tajribasiga egaman. Hozirda Marss IT o‘quv markazida Tutor (yordamchi o‘qituvchi) sifatida faoliyat yuritaman. Ushbu faoliyat davomida o‘quvchilar bilan ishlash, ularga texnik bilimlarni tushuntirish va ta'lim jarayonini tashkil etishda ishtirok etaman. Amaliy loyihalar yaratish, yangi texnologiyalarni o‘rganish hamda professional dasturchi sifatida rivojlanishga intilaman.",
      ru: "Развивающийся специалист в сфере информационных технологий, увлеченный разработкой backend на Python и современными веб-технологиями. Имею 1,5 года образования и практического обучения в IT. В настоящее время работаю тьютором (ассистентом преподавателя) в учебном центре Marss IT. В рамках этой деятельности обучаю студентов, объясняю технические концепции и организую учебный процесс. Стремлюсь к созданию практических проектов, изучению новых технологий и профессиональному росту.",
      en: "An emerging IT professional passionate about Python Backend Development and modern web technologies. I possess 1.5 years of comprehensive training and hands-on learning experience in IT. Currently serving as a Tutor (Assistant Instructor) at Marss IT Academy, guiding students through technical concepts, practical tasks, and curriculum execution. Committed to building practical, scalable software solutions and continuously growing as a professional software engineer."
    },

    careerGoal: {
      uz: "IT sohasida professional tajribamni oshirish, zamonaviy texnologiyalar asosida sifatli dasturiy mahsulotlar yaratish, kuchli jamoada ishlash va Backend Development yo‘nalishida malakali mutaxassis bo‘lib yetishish.",
      ru: "Повышение профессионального опыта в сфере IT, создание качественных программных продуктов на базе современных технологий, работа в сильной команде и становление высококвалифицированным специалистом по Backend-разработке.",
      en: "To advance my professional expertise in the IT industry, engineer high-quality software products leveraging modern technology stacks, collaborate within a strong development team, and excel as an accomplished Backend Engineer."
    },

    experience: [
      {
        company: 'Marss IT o‘quv markazi',
        role: 'Tutor (Yordamchi o‘qituvchi)',
        period: '2026 — Hozirgi vaqtgacha (4 oy)',
        badge: 'Hozirda faol',
        duties: [
          'O‘quvchilarga IT va dasturlash bo‘yicha ta\'lim jarayonida yordam berish.',
          'Dars jarayonida o‘quvchilarning savollariga javob berish.',
          'Amaliy topshiriqlarni bajarishda ko‘maklashish.',
          'O‘quvchilarning bilimlarini mustahkamlashga yordam berish.',
          'Asosiy o‘qituvchi bilan hamkorlikda ta\'lim jarayonini tashkil etish.'
        ]
      }
    ],

    education: [
      {
        institution: 'Toshkent davlat agrar universiteti (TDAU)',
        field: 'Axborot tizimlari va texnologiyalari',
        status: '1-kurs — Hozirda tahsil olmoqda'
      },
      {
        institution: 'IT Professional ta\'lim kurslari',
        field: 'IT va dasturlash yo‘nalishida chuqur ta\'lim',
        status: '1,5 yil davomida amaliy va nazariy bilimlar'
      }
    ],

    skillCategories: [
      {
        title: 'Backend Development',
        icon: Server,
        color: 'text-blue-400',
        skills: [
          'Python',
          'Django',
          'Django REST Framework',
          'FastAPI',
          'REST API',
          'SimpleJWT',
          'Aiogram',
          'Docker',
          'AI Enginering',
          'Claude',
          'Antigravity',
          'Codex'
        ]
      },
      {
        title: 'Frontend Development',
        icon: Layout,
        color: 'text-sky-400',
        skills: [
          'HTML',
          'CSS',
          'JavaScript',
          'React',
          'Next.js',
          'Tailwind CSS',
          'UI/UX design'
        ]
      },
      {
        title: 'Database',
        icon: Database,
        color: 'text-emerald-400',
        skills: [
          'PostgreSQL',
          'Redis',
          'SQL'
        ]
      },
      {
        title: 'Tools & Technologies',
        icon: Wrench,
        color: 'text-amber-400',
        skills: [
          'Git va GitHub',
          'Docker',
          'Linux',
          'API Testing'
        ]
      }
    ],

    projects: [
      {
        name: 'UPscore — Online Education Platform',
        badge: 'FastAPI • Next.js • Telegram Bot',
        link: 'https://upscore.uz',
        desc: [
          'Online imtihon va test platformasini ishlab chiqish.',
          'CEFR va boshqa imtihonlarga tayyorlanish tizimi.',
          'O‘quv markazlari va administratorlar uchun boshqaruv tizimi.',
          'FastAPI, Next.js va Telegram Bot texnologiyalaridan foydalanish.'
        ]
      },
      {
        name: 'Iymon — Islamic Digital Platform',
        badge: 'Django • React • PWA',
        link: 'https://test.iymanim.uz',
        desc: [
          'Namoz vaqtlari va Qibla yo‘nalishini ko‘rsatish.',
          'Qur\'on, suralar va tasbeh bo‘limlarini ishlab chiqish.',
          'Foydalanuvchilar uchun qulay web/PWA platforma yaratish.',
          'Django va React texnologiyalaridan foydalanish.'
        ]
      },
      {
        name: 'Begzod Portfolio — Personal Web Portfolio',
        badge: 'React • Next.js • Tailwind CSS',
        link: 'https://begzod-portfolio.vercel.app/#top',
        desc: [
          'Shaxsiy rezyume va interaktiv portfolio veb-sayti.',
          'Loyihalar taqdimoti va texnologiyalar ko‘rgazmasi.',
          'Zamonaviy UI/UX dizayn va responsive mobil moslashuvchanlik.',
          'Vercel platformasida tezkor global deploy.'
        ]
      }
    ],

    softSkills: [
      {
        title: 'Jamoada ishlash qobiliyati',
        desc: 'Frontend, backend va dizaynerlar bilan o‘zaro samarali muloqot, Git jamoaviy arxitekturasi va umumiy g‘oyalar sari birgalikda intilish.',
        icon: Users,
        color: 'text-sky-400',
        bg: 'bg-sky-500/10',
        borderHover: 'hover:border-sky-500/40',
        badge: 'Jamoaviy hamkorlik'
      },
      {
        title: 'Mas\'uliyatlilik',
        desc: 'Topshiriqlarni o‘z vaqtida, sifatli va ishonchli bajarish. Kod xavfsizligi, ma\'lumotlar yaxlitligi va arxitektura barqarorligiga to‘liq javobgarlik.',
        icon: ShieldCheck,
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10',
        borderHover: 'hover:border-emerald-500/40',
        badge: 'Ishonchlilik'
      },
      {
        title: 'Mustaqil o‘rganish',
        desc: 'Yangi texnologiyalar, AI vositalari va rasmiy texnik hujjatlarni (documentation) chuqur mustaqil tahlil qilish va amaliyotga tez tatbiq etish.',
        icon: BookOpen,
        color: 'text-indigo-400',
        bg: 'bg-indigo-500/10',
        borderHover: 'hover:border-indigo-500/40',
        badge: 'Self-learning'
      },
      {
        title: 'Muammolarga yechim topish',
        desc: 'Texnik qiyinchiliklar, murakkab biznes mantiq va dasturdagi buglarni xotirjamlik hamda chuqur analitik yondashuv bilan samarali bartaraf etish.',
        icon: Lightbulb,
        color: 'text-amber-400',
        bg: 'bg-amber-500/10',
        borderHover: 'hover:border-amber-500/40',
        badge: 'Problem Solving'
      },
      {
        title: 'Bilimlarni boshqalarga tushuntirish',
        desc: 'Marss IT Tutor tajribasi asosida o‘quvchilar va shogirdlarga murakkab IT tushunchalarini sodda, qiziqarli va tushunarli tilda yetkaza olish.',
        icon: GraduationCap,
        color: 'text-purple-400',
        bg: 'bg-purple-500/10',
        borderHover: 'hover:border-purple-500/40',
        badge: 'Tutor & Mentor'
      },
      {
        title: 'Tez o‘zlashtirish va rivojlanish',
        desc: 'Tez o‘zgaruvchan texnologik muhitga moslashish, yangi vositalarni tezkorlik bilan o‘rganish va professional mutaxassis bo‘lib o‘sishga intilish.',
        icon: Rocket,
        color: 'text-rose-400',
        bg: 'bg-rose-500/10',
        borderHover: 'hover:border-rose-500/40',
        badge: 'Tezkor rivojlanish'
      }
    ]
  },

  sardor: {
    isDetailedResume: false,
    name: 'Sardor',
    role: 'Backend Developer',
    initials: 'S',
    bio: {
      uz: "Backend dasturchi va DevOps mutaxassisi. Server arxitekturasi, ma'lumotlar bazasi va API ishlab chiqishda kuchli tajribaga ega.",
      ru: "Backend-разработчик и DevOps-специалист. Большой опыт в серверной архитектуре, базах данных и разработке API.",
      en: "Backend developer and DevOps specialist. Strong expertise in server architecture, databases, and API development.",
    },
    skills: [
      { name: 'Python / FastAPI', level: 93 },
      { name: 'Node.js / Express', level: 85 },
      { name: 'PostgreSQL / MongoDB', level: 90 },
      { name: 'Docker / DevOps', level: 82 },
      { name: 'Telegram Bot API', level: 88 },
    ],
    techs: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'MongoDB', 'Docker', 'Redis', 'Aiogram'],
    role_desc: {
      uz: "Backend arxitektura, API ishlab chiqish, ma'lumotlar bazasi loyihalash va server infratuzilmasini boshqarish.",
      ru: "Backend-архитектура, разработка API, проектирование баз данных и управление серверной инфраструктурой.",
      en: "Backend architecture, API development, database design, and server infrastructure management.",
    },
    projects: ['EduBot', 'ShopAdmin', 'TechMart'],
    contacts: {
      telegram: 'https://t.me/sardor_dev',
      github: 'https://github.com/sardor',
      website: null,
    },
  },

  amir: {
    isDetailedResume: false,
    name: 'Amir',
    role: 'Frontend Developer',
    initials: 'A',
    bio: {
      uz: "Kreativ frontend dasturchi. Foydalanuvchi interfeyslarini chiroyli va qulay qilish bo'yicha ixtisoslashgan. Dizayn va kod o'rtasida ko'prik.",
      ru: "Креативный frontend-разработчик. Специализируется на создании красивых и удобных пользовательских интерфейсов. Мост между дизайном и кодом.",
      en: "Creative frontend developer. Specializes in building beautiful and intuitive user interfaces. Bridge between design and code.",
    },
    skills: [
      { name: 'React', level: 88 },
      { name: 'JavaScript', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Figma / Dizayn', level: 87 },
      { name: 'Telegram Mini Apps', level: 78 },
    ],
    techs: ['React', 'JavaScript', 'Tailwind CSS', 'DaisyUI', 'Figma', 'GSAP', 'Framer Motion'],
    role_desc: {
      uz: "UI komponentlar ishlab chiqish, animatsiyalar, responsive dizayn va Telegram Mini App frontend qismi.",
      ru: "Разработка UI-компонентов, анимаций, адаптивного дизайна и frontend для Telegram Mini Apps.",
      en: "UI component development, animations, responsive design, and Telegram Mini App frontend.",
    },
    projects: ['FoodExpress', 'MedClinic', 'TaskFlow'],
    contacts: {
      telegram: 'https://t.me/amir_dev',
      github: 'https://github.com/amir',
      website: null,
    },
  },
}

function BegzodResume({ data, lang, t }) {
  const [copied, setCopied] = useState(false)
  const aboutText = data.about[lang] || data.about.uz
  const goalText = data.careerGoal[lang] || data.careerGoal.uz

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(data.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-10">
      {/* Hero Header Section */}
      <Reveal className="profile-card-glow p-6 sm:p-8 md:p-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
          {/* Animated Avatar */}
          <div className="relative shrink-0 profile-avatar-container">
            <div className="profile-avatar-glow w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48">
              <img
                src={data.avatar}
                alt={data.name}
                className="profile-avatar-img"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = '/portfolio_rasm.jpg'
                }}
              />
            </div>
            {/* Status indicator badge */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <span className="pulse-badge shadow-lg">
                <span className="pulse-dot"></span>
                <span>Faoliyatga tayyor</span>
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 text-center lg:text-left space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-2">
                <Sparkles size={14} /> SoftCode Team • Rezyume
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-base-content">
                {data.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-primary mt-2 flex items-center justify-center lg:justify-start gap-2">
                <Server size={20} className="shrink-0" />
                <span>{data.role}</span>
              </p>
            </div>

            {/* Quick Contacts Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-base-content/80">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <MapPin size={16} className="text-primary shrink-0" />
                <span>{data.address}</span>
              </div>
              <a
                href={`tel:${data.phoneRaw}`}
                className="flex items-center justify-center lg:justify-start gap-2 hover:text-primary transition-colors"
              >
                <Phone size={16} className="text-primary shrink-0" />
                <span>{data.phone}</span>
              </a>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <Mail size={16} className="text-primary shrink-0" />
                <a href={`mailto:${data.email}`} className="hover:text-primary transition-colors truncate max-w-[220px]">
                  {data.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="btn btn-ghost btn-xs p-1 text-base-content/60 hover:text-primary"
                  title="Emailni nusxalash"
                >
                  {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                </button>
              </div>
              <a
                href={data.telegram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center lg:justify-start gap-2 hover:text-primary transition-colors"
              >
                <Send size={16} className="text-primary shrink-0" />
                <span>{data.telegramDisplay}</span>
              </a>
              <a
                href={data.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center lg:justify-start gap-2 hover:text-primary transition-colors"
              >
                <GithubIcon size={16} className="text-primary shrink-0" />
                <span>{data.githubDisplay}</span>
              </a>
              <a
                href={data.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center lg:justify-start gap-2 hover:text-primary transition-colors"
              >
                <Globe size={16} className="text-primary shrink-0" />
                <span>{data.websiteDisplay}</span>
              </a>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3">
              <a
                href={data.telegram}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary gap-2 shadow-lg shadow-primary/20"
              >
                <Send size={16} />
                <span>Telegram orqali bog‘lanish</span>
              </a>
              <a
                href={data.website}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-primary gap-2"
              >
                <Globe size={16} />
                <span>Portfolio Sayti</span>
                <ExternalLink size={14} />
              </a>
              <a
                href={`tel:${data.phoneRaw}`}
                className="btn btn-outline gap-2"
              >
                <Phone size={16} />
                <span>Qo‘ng‘iroq qilish</span>
              </a>
              <a
                href={data.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-outline gap-2"
              >
                <GithubIcon size={16} />
                <span>GitHub Profil</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Highlights Metrics */}
      <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="profile-card-glow p-4 text-center">
          <div className="text-2xl sm:text-3xl font-extrabold text-primary mb-1">1.5+</div>
          <div className="text-xs sm:text-sm text-base-content/70">Yillik Ta'lim & Tajriba</div>
        </div>
        <div className="profile-card-glow p-4 text-center">
          <div className="text-2xl sm:text-3xl font-extrabold text-sky-400 mb-1">Tutor</div>
          <div className="text-xs sm:text-sm text-base-content/70">Marss IT Markazi</div>
        </div>
        <div className="profile-card-glow p-4 text-center">
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mb-1">2+</div>
          <div className="text-xs sm:text-sm text-base-content/70">Yirik Web Platformalar</div>
        </div>
        <div className="profile-card-glow p-4 text-center">
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 mb-1">20+</div>
          <div className="text-xs sm:text-sm text-base-content/70">Asbob & Texnologiyalar</div>
        </div>
      </Reveal>

      {/* About Me & Career Goal Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Men haqimda */}
        <Reveal className="profile-card-glow p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Sparkles size={20} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-base-content">
                MEN HAQIMDA
              </h2>
            </div>
            <p className="text-base-content/85 leading-relaxed text-sm sm:text-base whitespace-pre-line">
              {aboutText}
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-base-content/10 flex items-center gap-2 text-xs text-primary font-medium">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Doimiy o‘rganish va amaliyotga yo‘naltirilgan yondashuv
          </div>
        </Reveal>

        {/* Kasbiy Maqsad */}
        <Reveal className="profile-card-glow p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                <Target size={20} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-base-content">
                KASBIY MAQSAD
              </h2>
            </div>
            <p className="text-base-content/85 leading-relaxed text-sm sm:text-base">
              {goalText}
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-base-content/10 flex items-center gap-2 text-xs text-amber-500 font-medium">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            Backend arxitekturasi va AI integratsiyalari bo‘yicha chuqurlashuv
          </div>
        </Reveal>
      </div>

      {/* Texnik Ko'nikmalar */}
      <Reveal className="profile-card-glow p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-500">
            <Layers size={20} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-base-content">
              TEXNIK KO‘NIKMALAR
            </h2>
            <p className="text-xs sm:text-sm text-base-content/60">
              Yo‘nalishlar bo‘yicha texnologiyalar va amaliy ko‘nikmalar to‘plami
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.skillCategories.map((cat, idx) => {
            const Icon = cat.icon
            return (
              <div
                key={idx}
                className="rounded-xl p-5 bg-base-200/50 border border-base-content/5 space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={18} className={cat.color} />
                  <h3 className="font-semibold text-base text-base-content">
                    {cat.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="tech-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Reveal>

      {/* Ish Tajribasi va Ta'lim */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ish Tajribasi */}
        <Reveal className="profile-card-glow p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Briefcase size={20} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-base-content">
                ISH TAJRIBASI
              </h2>
              <p className="text-xs sm:text-sm text-base-content/60">
                Pedagogik va amaliy IT faoliyati
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {data.experience.map((exp, idx) => (
              <div key={idx} className="relative pl-6 border-l-2 border-primary/40 space-y-3 timeline-dot">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-base-content">
                      {exp.company}
                    </h3>
                    <span className="badge badge-success badge-sm">
                      {exp.badge}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-primary mt-0.5">
                    {exp.role}
                  </p>
                  <p className="text-xs text-base-content/60 flex items-center gap-1.5 mt-1">
                    <Calendar size={13} />
                    <span>{exp.period}</span>
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <div className="text-xs font-semibold text-primary/80 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <CheckCircle2 size={14} /> Asosiy vazifalar va mas‘uliyatlar:
                  </div>
                  {exp.duties.map((duty, dIdx) => (
                    <div
                      key={dIdx}
                      className="group flex items-start gap-3 p-3 rounded-xl bg-base-200/40 border border-base-content/5 hover:border-primary/30 hover:bg-base-200/70 transition-all duration-200"
                    >
                      <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-primary/10 text-primary font-bold text-xs shrink-0 group-hover:bg-primary group-hover:text-primary-content transition-colors">
                        0{dIdx + 1}
                      </span>
                      <span className="text-sm text-base-content/85 leading-snug pt-0.5">
                        {duty}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Ta'lim */}
        <Reveal className="profile-card-glow p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <GraduationCap size={20} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-base-content">
                TA'LIM
              </h2>
              <p className="text-xs sm:text-sm text-base-content/60">
                Akademik va professional tayyorgarlik
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {data.education.map((edu, idx) => (
              <div key={idx} className="relative pl-6 border-l-2 border-emerald-500/40 space-y-2 timeline-dot">
                <h3 className="text-base sm:text-lg font-bold text-base-content">
                  {edu.institution}
                </h3>
                <p className="text-sm font-medium text-emerald-500">
                  {edu.field}
                </p>
                <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  {edu.status}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Loyihalar */}
      <Reveal className="profile-card-glow p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <Globe size={20} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-base-content">
              LOYIHALAR
            </h2>
            <p className="text-xs sm:text-sm text-base-content/60">
              Amaliyotda yaratilgan va faoliyat ko‘rsatayotgan tizimlar
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.projects.map((proj, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-6 bg-base-200/50 border border-base-content/10 flex flex-col justify-between hover:border-primary/40 transition-all duration-300"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-base-content">
                    {proj.name}
                  </h3>
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-circle btn-ghost btn-sm text-primary hover:bg-primary/10"
                    title="Loyihani ochish"
                  >
                    <ExternalLink size={17} />
                  </a>
                </div>

                <div className="inline-block px-3 py-1 rounded-lg text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                  {proj.badge}
                </div>

                <ul className="space-y-2 pt-2 text-sm text-base-content/80">
                  {proj.desc.map((item, iIdx) => (
                    <li key={iIdx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 mt-4 border-t border-base-content/5">
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm btn-outline w-full gap-2"
                >
                  <Globe size={15} />
                  <span>{proj.link.replace('https://', '')}</span>
                  <ExternalLink size={14} className="ml-auto" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Shaxsiy Fazilatlar */}
      <Reveal className="profile-card-glow p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
            <HeartHandshake size={20} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-base-content">
              SHAXSIY FAZILATLAR
            </h2>
            <p className="text-xs sm:text-sm text-base-content/60">
              Jamoaviy va shaxsiy samaradorlik omillari
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.softSkills.map((quality, idx) => {
            const Icon = quality.icon
            return (
              <div
                key={idx}
                className={`group relative rounded-2xl p-5 bg-base-200/50 border border-base-content/10 ${quality.borderHover} hover:bg-base-200/80 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className={`w-11 h-11 rounded-xl ${quality.bg} flex items-center justify-center ${quality.color} shadow-sm group-hover:scale-110 transition-transform duration-200`}>
                      <Icon size={22} />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-base-100/70 border border-base-content/10 text-base-content/70">
                      {quality.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-base-content group-hover:text-primary transition-colors mb-2">
                    {quality.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-base-content/75 leading-relaxed">
                    {quality.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-base-content/5 flex items-center justify-between text-xs text-base-content/50">
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className={`w-1.5 h-1.5 rounded-full ${quality.color.replace('text-', 'bg-')}`} />
                    Fazilat #{idx + 1}
                  </span>
                  <span className="text-[11px] opacity-0 group-hover:opacity-100 text-primary transition-opacity font-medium">
                    Faol
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </Reveal>

      {/* Bottom Contact Banner */}
      <Reveal className="profile-card-glow p-6 sm:p-8 text-center space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold text-base-content">
          Loyiha yoki hamkorlik bo‘yicha savolingiz bormi?
        </h3>
        <p className="text-sm sm:text-base text-base-content/70 max-w-xl mx-auto">
          Zamonaviy backend yechimlar, Telegram botlar yoki yangi loyihangizni birgalikda muvaffaqiyatli amalga oshirishga tayyorman.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={data.telegram}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary gap-2"
          >
            <Send size={16} />
            <span>Telegramda yozish</span>
          </a>
          <a
            href={data.website}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-primary gap-2"
          >
            <Globe size={16} />
            <span>Portfolio saytini ko‘rish</span>
          </a>
          <Link to="/aloqa" className="btn btn-outline gap-2">
            <span>SoftCode orqali bog‘lanish</span>
          </Link>
        </div>
      </Reveal>
    </div>
  )
}

function StandardProfile({ member, lang, t }) {
  const bio = member.bio[lang] || member.bio.uz
  const roleDesc = member.role_desc[lang] || member.role_desc.uz

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
        <div className="avatar-mark flex h-32 w-32 shrink-0 items-center justify-center rounded-full text-5xl font-bold">
          {member.initials}
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold">{member.name}</h1>
          <p className="text-primary text-xl font-medium mt-1">{member.role}</p>
        </div>
      </div>

      {/* Bio */}
      <Reveal className="card">
        <div className="card-body">
          <h2 className="card-title text-primary">{t('profile.bio')}</h2>
          <p className="text-base-content/80 leading-relaxed">{bio}</p>
        </div>
      </Reveal>

      {/* Skills */}
      <Reveal className="card">
        <div className="card-body">
          <h2 className="card-title text-primary mb-4">{t('profile.skills')}</h2>
          <div className="space-y-4">
            {member.skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">{skill.name}</span>
                  <span className="text-sm text-primary font-semibold">{skill.level}%</span>
                </div>
                <progress className="progress progress-primary w-full" value={skill.level} max="100" />
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Technologies */}
      <Reveal className="card">
        <div className="card-body">
          <h2 className="card-title text-primary mb-4">{t('profile.technologies')}</h2>
          <div className="flex flex-wrap gap-2">
            {member.techs.map((tech) => (
              <span key={tech} className="badge badge-primary badge-lg">{tech}</span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Role */}
      <Reveal className="card">
        <div className="card-body">
          <h2 className="card-title text-primary">{t('profile.teamRole')}</h2>
          <p className="text-base-content/80 leading-relaxed">{roleDesc}</p>
        </div>
      </Reveal>

      {/* Projects */}
      <Reveal className="card">
        <div className="card-body">
          <h2 className="card-title text-primary mb-4">{t('profile.projects')}</h2>
          <ul className="space-y-2">
            {member.projects.map((project, i) => (
              <li key={i} className="flex items-center gap-2 text-base-content/80">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span>{project}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Contact Links */}
      <Reveal className="card">
        <div className="card-body">
          <h2 className="card-title text-primary mb-4">{t('profile.contact')}</h2>
          <div className="flex flex-wrap gap-3">
            {member.contacts?.telegram && (
              <a href={member.contacts.telegram} target="_blank" rel="noreferrer" className="btn btn-outline btn-primary btn-sm">
                <Send size={16} /> Telegram
              </a>
            )}
            {member.contacts?.github && (
              <a href={member.contacts.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                <GithubIcon size={16} /> GitHub
              </a>
            )}
            {member.contacts?.website && (
              <a href={member.contacts.website} target="_blank" rel="noreferrer" className="btn btn-outline btn-primary btn-sm">
                <Globe size={16} /> {t('profile.website')}
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  )
}

function Profile() {
  const { id } = useParams()
  const { t, lang } = useLanguage()
  const memberKey = id ? id.toLowerCase() : ''
  const member = membersData[memberKey]

  if (!member) {
    return (
      <div className="page-shell site-container text-center py-20">
        <h1 className="text-3xl font-bold mb-4">{t('profile.notFound')}</h1>
        <Link to="/jamoa" className="btn btn-primary">
          <ArrowLeft size={18} /> {t('profile.backToTeam')}
        </Link>
      </div>
    )
  }

  return (
    <div className="page-shell profile-page">
      <div className="site-container max-w-5xl">
        {/* Back button */}
        <div className="mb-6">
          <Link to="/jamoa" className="btn btn-ghost btn-sm gap-2">
            <ArrowLeft size={18} /> {t('profile.backToTeam')}
          </Link>
        </div>

        {member === odiljon ? (
          <OdiljonResume />
        ) : member === abdurahim ? (
          <AbdurahimResume />
        ) : member.isDetailedResume ? (
          <BegzodResume data={member} lang={lang} t={t} />
        ) : (
          <StandardProfile member={member} lang={lang} t={t} />
        )}
      </div>
    </div>
  )
}

export default Profile
