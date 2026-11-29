import { useEffect, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ArrowDownRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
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
    footer: 'Vladislav Lizko · Personal portfolio',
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
    footer: 'Владислав Лизко · Личное портфолио',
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
    footer: 'Владислав Лизко · Жеке портфолио',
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

function Footer({ text }: { text: Copy }) {
  return (
    <footer className="site-footer">
      <span>{text.footer}</span>
      <span>{text.role}</span>
    </footer>
  );
}

function Home({ text }: { text: Copy }) {
  return (
    <main>
      <div className="home-layout">
        <section className="intro-copy" aria-labelledby="home-title">
          <div className="eyebrow">{text.role}</div>
          <h1 className="hero-title" id="home-title">
            {text.titleA}<br />{text.titleB}<br /><span>{text.titleC}</span>
          </h1>
          <p className="hero-lead"><strong>{text.intro}</strong> {text.intro2}</p>
          <div className="hero-actions">
            <Link href="/projects" className="action-link action-primary" data-testid="link-home-projects">
              {text.projectsCta}<ArrowDownRight size={16} aria-hidden="true" />
            </Link>
            <a href="mailto:vladlzk26@gmail.com" className="action-link action-secondary" data-testid="link-home-contact">
              {text.contactCta}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-index">{text.index}</div>
        </section>
        <Navigation text={text} />
      </div>

      <section className="home-details" aria-label={text.currently}>
        <div className="detail-block">
          <div className="detail-label">{text.currently}</div>
          <div className="detail-value">{text.studying}<br />{text.scoreLabel}: 117</div>
        </div>
        <div className="detail-block">
          <div className="detail-label">{text.learning}</div>
          <div className="tag-list">
            {text.courses.map((course) => <span className="tag" key={course}>{course}</span>)}
          </div>
        </div>
        <div className="detail-block">
          <div className="detail-label">{text.outside}</div>
          <div className="detail-value">{text.interests}</div>
        </div>
      </section>

      <section className="home-details" aria-labelledby="featured-projects" style={{ paddingTop: 0 }}>
        <div className="detail-block">
          <div className="detail-label" id="featured-projects">{text.projectTitle}</div>
          <div className="detail-value">{text.projectIntro}</div>
        </div>
        <div className="detail-block">
          <div className="detail-label">{text.spyName}</div>
          <div className="detail-value">{text.spyText}</div>
        </div>
        <div className="detail-block">
          <div className="detail-label">{text.scheduleName}</div>
          <div className="detail-value">{text.scheduleText}</div>
        </div>
      </section>
    </main>
  );
}

type LocalPage = 'about' | 'education' | 'courses' | 'projects' | 'interests' | 'future' | 'contact';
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
            <Route path="/courses" component={() => <PlaceholderPage page="courses" text={text} />} />
            <Route path="/projects" component={() => <PlaceholderPage page="projects" text={text} />} />
            <Route path="/interests" component={() => <PlaceholderPage page="interests" text={text} />} />
            <Route path="/future-plans" component={() => <PlaceholderPage page="future" text={text} />} />
            <Route path="/contact" component={() => <PlaceholderPage page="contact" text={text} />} />
            <Route component={NotFound} />
          </Switch>
        </RoutedErrorBoundary>
        <Footer text={text} />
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
