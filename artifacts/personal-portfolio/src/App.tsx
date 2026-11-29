import { useEffect, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ArrowDownRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import avatarPlaceholder from '@/assets/avatar-placeholder.svg';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  Link,
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

type Language = 'en' | 'ru' | 'kk';

const copy = {
  en: {
    role: 'Information Systems · KBTU',
    menu: 'Navigate',
    name: 'Vladislav Lizko',
    titleA: 'Curious about',
    titleB: 'how things',
    titleC: 'work.',
    intro: 'I’m Vladislav, an Information Systems student at KBTU. I like taking technology interests out of theory and turning them into practical, small projects.',
    intro2: 'This is a growing collection of what I study, build, and hope to explore next.',
    projectsCta: 'See selected projects',
    contactCta: 'Get in touch',
    avatarAlt: 'Avatar placeholder — replace with your portrait',
    index: 'A student portfolio / 01',
    currently: 'Currently',
    studying: 'Studying Information Systems at KBTU',
    learning: 'In my coursework',
    courses: ['DevOps', 'Web Development', 'Databases', '3D Modeling', 'IT Infrastructure & Networks', 'OOP', 'Algorithms & Data Structures'],
    outside: 'Outside the screen',
    interests: 'Sports, guitar, and 3D modeling',
    projectTitle: 'A couple of things I’ve made',
    projectIntro: 'Small, personal projects built around practical ideas.',
    spyName: 'SpyGame',
    spyText: 'An online game made for friends.',
    scheduleName: 'Work-schedule tool',
    scheduleText: 'A tool to help my parents organize their work schedule.',
    educationTitle: 'Learning in progress',
    educationText: 'I study Information Systems at KBTU. My coursework includes databases, web development, DevOps, IT infrastructure and networks, 3D modeling, OOP, and algorithms and data structures.',
    scoreLabel: 'UNT score',
    interestsTitle: 'Interests, beyond coursework',
    interestsText: 'Sports, playing guitar, and exploring 3D modeling are part of what I enjoy outside my studies.',
    plansTitle: 'What comes next',
    plansText: 'Finish university, complete an internship, and find a good job. One step at a time.',
    contactTitle: 'Open to a conversation',
    contactText: 'For a thoughtful conversation or a project inquiry, reach me by email.',
    email: 'Email Vladislav',
    placeholder: 'This page is a starting point. More detail will be added as this portfolio grows.',
    home: 'Back to home',
    homeNav: 'Home', about: 'About', education: 'Education', coursesNav: 'Courses', projects: 'Projects', interestsNav: 'Interests', future: 'Future plans', contact: 'Contact',
    pageNames: {
      about: 'About', education: 'Education', courses: 'Courses', projects: 'Projects', interests: 'Interests', future: 'Future plans', contact: 'Contact',
    },
    pageDescriptions: {
      about: 'A little more about the person behind these projects.',
      education: 'My studies and learning at KBTU.',
      courses: 'The subjects I’m studying in Information Systems.',
      projects: 'Small, practical ideas I’ve put into practice.',
      interests: 'The things I enjoy beyond my coursework.',
      future: 'The direction I’m working toward.',
      contact: 'A simple way to get in touch.',
    },
  },
  ru: {
    role: 'Информационные системы · КБТУ',
    menu: 'Навигация',
    name: 'Владислав Лизко',
    titleA: 'Интересно,',
    titleB: 'как всё',
    titleC: 'работает.',
    intro: 'Я Владислав, студент направления «Информационные системы» в КБТУ. Мне нравится превращать интерес к технологиям из теории в небольшие практические проекты.',
    intro2: 'Здесь собраны мои занятия, проекты и планы на будущее.',
    projectsCta: 'Мои проекты',
    contactCta: 'Связаться',
    avatarAlt: 'Временная заглушка — замените своим фото',
    index: 'Портфолио студента / 01',
    currently: 'Сейчас',
    studying: 'Изучаю информационные системы в КБТУ',
    learning: 'В учебной программе',
    courses: ['DevOps', 'Веб-разработка', 'Базы данных', '3D-моделирование', 'ИТ-инфраструктура и сети', 'ООП', 'Алгоритмы и структуры данных'],
    outside: 'За пределами учёбы',
    interests: 'Спорт, гитара и 3D-моделирование',
    projectTitle: 'Несколько моих проектов',
    projectIntro: 'Небольшие личные проекты с практической идеей.',
    spyName: 'SpyGame',
    spyText: 'Онлайн-игра для друзей.',
    scheduleName: 'Инструмент для расписания',
    scheduleText: 'Инструмент, который помогает родителям планировать рабочий график.',
    educationTitle: 'Учёба продолжается',
    educationText: 'Я изучаю информационные системы в КБТУ. В программу входят базы данных, веб-разработка, DevOps, ИТ-инфраструктура и компьютерные сети, 3D-моделирование, ООП, алгоритмы и структуры данных.',
    scoreLabel: 'Балл ЕНТ',
    interestsTitle: 'Интересы вне учёбы',
    interestsText: 'В свободное время мне нравятся спорт, игра на гитаре и изучение 3D-моделирования.',
    plansTitle: 'Что дальше',
    plansText: 'Закончить университет, пройти стажировку и найти хорошую работу. Шаг за шагом.',
    contactTitle: 'Буду рад пообщаться',
    contactText: 'Напишите мне, если хотите обсудить интересную идею или проект.',
    email: 'Написать Владиславу',
    placeholder: 'Эта страница — начало. По мере развития портфолио здесь появится больше информации.',
    home: 'На главную',
    homeNav: 'Главная', about: 'Обо мне', education: 'Образование', coursesNav: 'Курсы', projects: 'Проекты', interestsNav: 'Интересы', future: 'Планы', contact: 'Контакты',
    pageNames: {
      about: 'Обо мне', education: 'Образование', courses: 'Курсы', projects: 'Проекты', interests: 'Интересы', future: 'Планы', contact: 'Контакты',
    },
    pageDescriptions: {
      about: 'Немного о человеке, который стоит за этими проектами.',
      education: 'Моя учёба и обучение в КБТУ.',
      courses: 'Предметы, которые я изучаю на направлении информационных систем.',
      projects: 'Небольшие практические идеи, которые я воплотил.',
      interests: 'То, чем мне нравится заниматься помимо учёбы.',
      future: 'Направление, к которому я стремлюсь.',
      contact: 'Простой способ связаться со мной.',
    },
  },
  kk: {
    role: 'Ақпараттық жүйелер · ҚБТУ',
    menu: 'Навигация',
    name: 'Владислав Лизко',
    titleA: 'Заттардың',
    titleB: 'қалай жұмыс',
    titleC: 'істейтіні қызық.',
    intro: 'Мен Владиславпын, ҚБТУ-дың Ақпараттық жүйелер мамандығының студентімін. Технологияға деген қызығушылықты теориядан шағын практикалық жобаларға айналдырғанды ұнатамын.',
    intro2: 'Бұл — оқып жүргенім, жасағаным және алдағы зерттегім келетін дүниелер туралы портфолио.',
    projectsCta: 'Жобаларымды көру',
    contactCta: 'Хабарласу',
    avatarAlt: 'Уақытша аватар суреті — өз фотосуретіңізбен алмастырыңыз',
    index: 'Студент портфолиосы / 01',
    currently: 'Қазір',
    studying: 'ҚБТУ-да Ақпараттық жүйелерді оқимын',
    learning: 'Оқу пәндері',
    courses: ['DevOps', 'Веб-әзірлеу', 'Деректер қоры', '3D модельдеу', 'IT инфрақұрылымы және желілер', 'ОББ', 'Алгоритмдер және деректер құрылымы'],
    outside: 'Оқудан тыс',
    interests: 'Спорт, гитара және 3D модельдеу',
    projectTitle: 'Жасаған бірнеше жұмысым',
    projectIntro: 'Практикалық идеяларға негізделген шағын жеке жобалар.',
    spyName: 'SpyGame',
    spyText: 'Достарға арналған онлайн ойын.',
    scheduleName: 'Жұмыс кестесі құралы',
    scheduleText: 'Ата-анама жұмыс кестесін ұйымдастыруға көмектесетін құрал.',
    educationTitle: 'Оқу жалғасуда',
    educationText: 'ҚБТУ-да Ақпараттық жүйелерді оқимын. Оқу пәндеріне деректер қоры, веб-әзірлеу, DevOps, IT инфрақұрылымы мен компьютерлік желілер, 3D модельдеу, ОББ, алгоритмдер және деректер құрылымы кіреді.',
    scoreLabel: 'ҰБТ ұпайы',
    interestsTitle: 'Оқудан тыс қызығушылықтар',
    interestsText: 'Бос уақытымда спортпен айналысқанды, гитара ойнағанды және 3D модельдеуді ұнатамын.',
    plansTitle: 'Алдағы мақсаттар',
    plansText: 'Университетті аяқтау, тағылымдамадан өту және жақсы жұмыс табу. Біртіндеп.',
    contactTitle: 'Сөйлесуге ашықпын',
    contactText: 'Қызықты идея немесе жоба туралы сөйлесу үшін маған электрондық пошта арқылы жазыңыз.',
    email: 'Владиславқа хат жазу',
    placeholder: 'Бұл бет — бастамасы. Портфолио дамыған сайын мұнда толығырақ ақпарат қосылады.',
    home: 'Басты бетке',
    homeNav: 'Басты бет', about: 'Мен туралы', education: 'Білім', coursesNav: 'Пәндер', projects: 'Жобалар', interestsNav: 'Қызығушылықтар', future: 'Жоспарлар', contact: 'Байланыс',
    pageNames: {
      about: 'Мен туралы', education: 'Білім', courses: 'Пәндер', projects: 'Жобалар', interests: 'Қызығушылықтар', future: 'Жоспарлар', contact: 'Байланыс',
    },
    pageDescriptions: {
      about: 'Осы жобалардың авторы туралы қысқаша.',
      education: 'ҚБТУ-дағы оқуым мен білім алуым.',
      courses: 'Ақпараттық жүйелер мамандығында оқитын пәндерім.',
      projects: 'Іске асырған шағын практикалық идеяларым.',
      interests: 'Оқудан тыс айналысқанды ұнататын істерім.',
      future: 'Алға қойған мақсаттарым.',
      contact: 'Менімен байланысудың қарапайым жолы.',
    },
  },
} as const;

const navItems = [
  { path: '/', key: 'homeNav', id: '01' },
  { path: '/about', key: 'about', id: '02' },
  { path: '/education', key: 'education', id: '03' },
  { path: '/courses', key: 'coursesNav', id: '04' },
  { path: '/projects', key: 'projects', id: '05' },
  { path: '/interests', key: 'interestsNav', id: '06' },
  { path: '/future-plans', key: 'future', id: '07' },
  { path: '/contact', key: 'contact', id: '08' },
] as const;

type Copy = (typeof copy)[Language];
const queryClient = new QueryClient();

function Navigation({ text }: { text: Copy }) {
  const [location] = useLocation();
  return (
    <nav className="side-nav" aria-label={text.menu}>
      <div className="nav-heading">{text.menu}</div>
      <ul className="nav-list">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              href={item.path}
              className="nav-item"
              aria-current={location === item.path ? 'page' : undefined}
              data-testid={`link-nav-${item.path === '/' ? 'home' : item.path.slice(1)}`}
            >
              <span>{text[item.key]}</span><span className="nav-number">{item.id}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Topbar({ language, setLanguage, text }: { language: Language; setLanguage: (value: Language) => void; text: Copy }) {
  return (
    <header className="topbar">
      <Link href="/" className="monogram" aria-label={text.home} data-testid="link-home-logo">
        <span className="monogram-mark" aria-hidden="true">VL</span>
        <span>VL / PORTFOLIO</span>
      </Link>
      <div className="topbar-note">{text.role}</div>
      <label className="language-switch">
        <span className="sr-only">Language</span>
        <span aria-hidden="true">LANG</span>
        <span className="lang-wrap">
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value as Language)}
            aria-label="Language / Язык / Тіл"
            data-testid="select-language"
          >
            <option value="en">EN</option>
            <option value="ru">RU</option>
            <option value="kk">ҚАЗ</option>
          </select>
        </span>
      </label>
    </header>
  );
}

function Home({ text }: { text: Copy }) {
  return (
    <main>
      <div className="home-layout">
        <section className="intro-copy home-intro" aria-label={text.name}>
          <h1 className="sr-only">{text.name}</h1>
          <div className="eyebrow">{text.role}</div>
          <img className="avatar-placeholder" src={avatarPlaceholder} alt={text.avatarAlt} data-testid="img-avatar-placeholder" />
          <p className="hero-lead"><strong>{text.intro}</strong> {text.intro2}</p>
          <div className="hero-actions">
            <Link href="/projects" className="action-link action-primary" data-testid="link-home-projects">
              {text.projectsCta}<ArrowDownRight size={16} aria-hidden="true" />
            </Link>
            <a href="mailto:vladlzk26@gmail.com" className="action-link action-secondary" data-testid="link-home-contact">
              {text.contactCta}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>
        <Navigation text={text} />
      </div>
    </main>
  );
}

type LocalPage = 'about' | 'education' | 'courses' | 'projects' | 'interests' | 'future' | 'contact';
type CourseEntry = { title: string; description: string };
type CourseCopy = { instructor: string; courses: CourseEntry[] };
const courseCopy: Record<Language, CourseCopy> = {
  en: {
    instructor: 'Instructor: Oleg Olegovich',
    courses: [
      { title: 'DevOps', description: 'Practices that connect software development with IT operations.' },
      { title: 'Web Development', description: 'Designing and building applications that run on the web.' },
      { title: 'Databases', description: 'Organizing, querying, and maintaining structured information.' },
      { title: '3D Modeling', description: 'Creating digital objects with volume, form, and detail.' },
      { title: 'IT Infrastructure and Computer Networks', description: 'The systems and connections that let computers and services communicate.' },
      { title: 'OOP', description: 'A programming approach built around objects, classes, and reusable behavior.' },
      { title: 'Algorithms and Data Structures', description: 'Ways to solve problems and organize data for efficient use.' },
    ],
  },
  ru: {
    instructor: 'Преподаватель: Олег Олегович',
    courses: [
      { title: 'DevOps', description: 'Практики, объединяющие разработку программного обеспечения и его эксплуатацию.' },
      { title: 'Веб-разработка', description: 'Проектирование и создание приложений для работы в интернете.' },
      { title: 'Базы данных', description: 'Организация, обработка запросов и сопровождение структурированных данных.' },
      { title: '3D-моделирование', description: 'Создание цифровых объектов с объёмом, формой и деталями.' },
      { title: 'ИТ-инфраструктура и компьютерные сети', description: 'Системы и соединения, которые позволяют компьютерам и сервисам обмениваться данными.' },
      { title: 'ООП', description: 'Подход к программированию на основе объектов, классов и повторно используемого поведения.' },
      { title: 'Алгоритмы и структуры данных', description: 'Способы решать задачи и организовывать данные для эффективной работы.' },
    ],
  },
  kk: {
    instructor: 'Оқытушы: Олег Олегович',
    courses: [
      { title: 'DevOps', description: 'Бағдарламалық жасақтаманы әзірлеу мен пайдалануды байланыстыратын тәжірибелер.' },
      { title: 'Веб-әзірлеу', description: 'Интернетте жұмыс істейтін қолданбаларды жобалау және жасау.' },
      { title: 'Деректер қоры', description: 'Құрылымдалған ақпаратты ұйымдастыру, сұрау және басқару.' },
      { title: '3D модельдеу', description: 'Көлемі, пішіні және бөлшектері бар цифрлық нысандарды жасау.' },
      { title: 'IT инфрақұрылымы және компьютерлік желілер', description: 'Компьютерлер мен сервистердің байланысуына мүмкіндік беретін жүйелер мен желілер.' },
      { title: 'ОББ', description: 'Нысандарға, кластарға және қайта пайдаланылатын әрекеттерге негізделген бағдарламалау тәсілі.' },
      { title: 'Алгоритмдер және деректер құрылымы', description: 'Мәселелерді шешу және деректерді тиімді ұйымдастыру тәсілдері.' },
    ],
  },
};

const courseArtColors = [
  ['#40d2e5', '#6476bd'], ['#60d3cd', '#5968a6'], ['#73c9df', '#786ac0'],
  ['#75d4dc', '#8674be'], ['#4fc6d4', '#5969a2'], ['#7ccfbd', '#6472bd'], ['#48c7da', '#9375b9'],
];

function CourseArt({ index }: { index: number }) {
  const [first, second] = courseArtColors[index];
  return (
    <svg className="course-art" viewBox="0 0 120 170" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`course-grad-${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={first} stopOpacity=".76" /><stop offset="1" stopColor={second} stopOpacity=".34" />
        </linearGradient>
        <pattern id={`course-grid-${index}`} width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0H0v14" fill="none" stroke="#d9f8fb" strokeOpacity=".14" strokeWidth=".7" />
        </pattern>
      </defs>
      <rect width="120" height="170" fill="#151a30" />
      <rect width="120" height="170" fill={`url(#course-grad-${index})`} />
      <rect width="120" height="170" fill={`url(#course-grid-${index})`} />
      {index % 4 === 0 ? <g fill="none" stroke="#dcfbff" strokeOpacity=".82" strokeWidth="2">
        <path d="M23 44h30v24H23zM67 44h30v24H67zM45 102h30V78H45zM38 68l16 10m13 0L83 68M60 102v19" />
        <circle cx="60" cy="131" r="5" fill="#dcfbff" />
      </g> : index % 4 === 1 ? <g fill="none" stroke="#e0fbff" strokeOpacity=".82" strokeWidth="2">
        <path d="M24 45h72v14H24zM24 77h72v14H24zM24 109h72v14H24z" />
        <circle cx="35" cy="52" r="2" fill="#e0fbff"/><circle cx="35" cy="84" r="2" fill="#e0fbff"/><circle cx="35" cy="116" r="2" fill="#e0fbff"/>
        <path d="M50 52h34M50 84h26M50 116h37" />
      </g> : index % 4 === 2 ? <g fill="none" stroke="#e0fbff" strokeOpacity=".86" strokeWidth="2">
        <path d="M30 39h60v92H30zM39 51h42M39 63h42M39 75h24M39 102h42M39 114h30" />
        <path d="M76 76h9v14h-9z" fill="#e0fbff" fillOpacity=".26" />
      </g> : <g fill="none" stroke="#e0fbff" strokeOpacity=".85" strokeWidth="2">
        <path d="M60 39 91 57v36l-31 18-31-18V57zM60 39v36m31-18L60 75 29 57m31 18v36m0-36 31 18" />
        <circle cx="60" cy="75" r="5" fill="#e0fbff"/>
      </g>}
      <circle cx="99" cy="25" r="3" fill="#fff" fillOpacity=".7" />
    </svg>
  );
}

function CoursesPage({ text, language }: { text: Copy; language: Language }) {
  const localized = courseCopy[language];
  return (
    <main className="page-layout">
      <section className="courses-page" aria-labelledby="page-title">
        <div className="eyebrow">{text.role}</div>
        <h1 className="placeholder-title" id="page-title">{text.pageNames.courses}</h1>
        <p className="placeholder-copy">{text.pageDescriptions.courses}</p>
        <div className="course-timeline" aria-label={text.pageNames.courses}>
          {localized.courses.map((course, index) => (
            <article className="course-row" key={course.title}>
              <span className="course-node" aria-hidden="true" />
              <div className="course-card" data-testid={`card-course-${index + 1}`}>
                <CourseArt index={index} />
                <div className="course-card-copy">
                  <div className="course-number">{String(index + 1).padStart(2, '0')}</div>
                  <h2>{course.title}</h2>
                  <p className="course-instructor">{localized.instructor}</p>
                  <p className="course-description">{course.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <Link href="/" className="back-home course-back" data-testid="link-back-home">
          <ArrowLeft size={15} aria-hidden="true" />{text.home}
        </Link>
      </section>
      <Navigation text={text} />
    </main>
  );
}

function PlaceholderPage({ page, text }: { page: LocalPage; text: Copy }) {
  const pageKey = page === 'future' ? 'future' : page;
  let body: string = text.pageDescriptions[pageKey];
  if (page === 'about') body = text.intro;
  if (page === 'education') body = text.educationText;
  if (page === 'courses') body = text.courses.join(' · ');
  if (page === 'projects') body = `${text.spyName} — ${text.spyText} ${text.scheduleName} — ${text.scheduleText}`;
  if (page === 'interests') body = text.interestsText;
  if (page === 'future') body = text.plansText;
  if (page === 'contact') body = `${text.contactText} vladlzk26@gmail.com`;
  return (
    <main className="page-layout">
      <section className="placeholder-page" aria-labelledby="page-title">
        <div className="eyebrow">{text.role}</div>
        <h1 className="placeholder-title" id="page-title">{text.pageNames[pageKey]}</h1>
        <p className="placeholder-copy">{body}</p>
        {page === 'education' && (
          <p className="placeholder-copy" style={{ marginTop: 18 }}>{text.scoreLabel}: 117</p>
        )}
        {page === 'contact' && (
          <p style={{ marginTop: 24 }}>
            <a className="action-link action-primary" href="mailto:vladlzk26@gmail.com" data-testid="link-contact-email">
              {text.email}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </p>
        )}
        <p className="placeholder-copy" style={{ fontSize: 13, marginTop: 28 }}>{text.placeholder}</p>
        <Link href="/" className="back-home" data-testid="link-back-home">
          <ArrowLeft size={15} aria-hidden="true" />{text.home}
        </Link>
      </section>
      <Navigation text={text} />
    </main>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function Router({ language, setLanguage }: { language: Language; setLanguage: (value: Language) => void }) {
  const text = copy[language];
  return (
    <div className="portfolio-shell">
      <div className="site-frame">
        <Topbar language={language} setLanguage={setLanguage} text={text} />
        <RoutedErrorBoundary>
          <Switch>
            <Route path="/" component={() => <Home text={text} />} />
            <Route path="/about" component={() => <PlaceholderPage page="about" text={text} />} />
            <Route path="/education" component={() => <PlaceholderPage page="education" text={text} />} />
            <Route path="/courses" component={() => <CoursesPage text={text} language={language} />} />
            <Route path="/projects" component={() => <PlaceholderPage page="projects" text={text} />} />
            <Route path="/interests" component={() => <PlaceholderPage page="interests" text={text} />} />
            <Route path="/future-plans" component={() => <PlaceholderPage page="future" text={text} />} />
            <Route path="/contact" component={() => <PlaceholderPage page="contact" text={text} />} />
            <Route component={NotFound} />
          </Switch>
        </RoutedErrorBoundary>
      </div>
    </div>
  );
}

function App() {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('vladislav-portfolio-language');
      return saved === 'en' || saved === 'ru' || saved === 'kk' ? saved : 'en';
    } catch {
      return 'en';
    }
  });
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const setLanguage = (value: Language) => {
    setLanguageState(value);
    try {
      window.localStorage.setItem('vladislav-portfolio-language', value);
    } catch {
      // The current selection remains active for this session if storage is unavailable.
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router language={language} setLanguage={setLanguage} />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
