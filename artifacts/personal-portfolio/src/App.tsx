import { useEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import avatarPlaceholder from "@/assets/avatar.jpg";
import { ErrorBoundary } from "@/components/error-boundary";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import InterestsPage from "@/pages/interests/InterestsPage";
import CoursesPage from "@/pages/courses/CoursesPage";
import ProjectsPage from "@/pages/projects/ProjectsPage";
import FuturePlansPage from "@/pages/future-plans/FuturePlansPage";
import ContactPage from "@/pages/contact/ContactPage";
import {
  Link,
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from "wouter";

type Language = "en" | "ru" | "kk";
const copy = {
  en: {
    langLabel: "LANG",
    brand: "VLADISLAV / PORTFOLIO",
    languageAria: "Language",
    role: "Information Systems · KBTU",
    menu: "Navigate",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    home: "Home",
    name: "Vladislav Lizko",
    intro:
      "My name is Vladislav. I am a 3rd year student at KBTU in the field of Information Systems.  I am inspired by information technologies and systems, so I strive to understand and harness this vast field of knowledge.",
    intro2:
      "This is a growing collection of what I study, build, and hope to explore next.",
    projectsCta: "See selected projects",
    contactCta: "Get in touch",
    avatarAlt: "Avatar placeholder — replace with your portrait",
    about: "About",
    education: "Education",
    courses: "Courses",
    projects: "Projects",
    interests: "Interests",
    future: "Future plans",
    contact: "Contact",
    aboutText:
      "I became interested in information technology at the age of 13, when I first decided to try my hand at programming and started taking specialized courses. Since then, IT has become one of the main areas of my development and continuous learning. I am a purposeful, inquisitive and open to new knowledge person. I like not only to study technology, but also to create something with my own hands, experiment and bring my own ideas to life. In addition to IT, I am interested in creativity: I like to draw, do 3D modeling and try myself in various creative directions. My hobbies also include playing the guitar and other activities that allow me to develop my imagination and find inspiration. I consider myself a kind, helpful and sociable person. I easily find a common language with others, appreciate mutual help and teamwork. I try to approach my tasks responsibly, I am not afraid of difficulties, and I always strive to finish what I started.",
    educationText:
      "I study information systems at KBTU. The program includes databases, web development, DevOps, IT infrastructure and computer networks, 3D modeling, OOP, algorithms and data structures. I did a lot of work to get here: I studied a lot and prepared for the UNT day and night.",
    scoreLabel: "UNT score",
    placeholder:
      "This page is a starting point. More detail will be added as this portfolio grows.",
  },
  ru: {
    langLabel: "ЯЗЫК",
    brand: "ВЛАДИСЛАВ / ПОРТФОЛИО",
    languageAria: "Язык",
    role: "Информационные системы · КБТУ",
    menu: "Навигация",
    openMenu: "Открыть навигацию",
    closeMenu: "Закрыть навигацию",
    home: "Главная",
    name: "Владислав Лизко",
    intro:
      "Меня зовут Владислав. Я учусь в КБТУ на 3-ем курсе по направлению Информационные системы. Я воодушевлен информационными технологиями и системами, поэтому стремлюсь понять и обуздать эту огромную сферу знаний.",
    intro2: "Здесь собраны мои занятия, проекты и планы на будущее.",
    projectsCta: "Мои проекты",
    contactCta: "Связаться",
    avatarAlt: "Временная заглушка — замените своим фото",
    about: "Обо мне",
    education: "Образование",
    courses: "Курсы",
    projects: "Проекты",
    interests: "Интересы",
    future: "Планы",
    contact: "Контакты",
    aboutText:
      "Я начал интересоваться информационными технологиями ещё в 13 лет, когда впервые решил попробовать себя в программировании и начал посещать специализированные курсы. С тех пор IT стало одним из главных направлений моего развития и постоянного обучения. Я целеустремлённый, любознательный и открытый к новым знаниям человек. Мне нравится не только изучать технологии, но и создавать что-то своими руками, экспериментировать и воплощать собственные идеи в жизнь. Помимо IT, я увлекаюсь творчеством: люблю рисовать, заниматься 3D-моделированием и пробовать себя в различных творческих направлениях. Среди моих хобби также игра на гитаре и другие занятия, которые позволяют развивать воображение и находить вдохновение. Считаю себя добрым, отзывчивым и коммуникабельным человеком. Легко нахожу общий язык с окружающими, ценю взаимопомощь и командную работу. Стараюсь ответственно подходить к поставленным задачам, не боюсь трудностей и всегда стремлюсь доводить начатое до конца.",

    educationText:
      "Я изучаю информационные системы в КБТУ. В программу входят базы данных, веб-разработка, DevOps, ИТ-инфраструктура и компьютерные сети, 3D-моделирование, ООП, алгоритмы и структуры данных. Я проделал большую работу, чтобы поступить сюда: много учился и готовился к ЕНТ днями и ночами.",
    scoreLabel: "Балл на ЕНТ",
  },
  kk: {
    langLabel: "ТІЛ",
    brand: "ВЛАДИСЛАВ / ПОРТФОЛИО",
    languageAria: "Тіл",
    role: "Ақпараттық жүйелер · ҚБТУ",
    menu: "Навигация",
    openMenu: "Навигацияны ашу",
    closeMenu: "Навигацияны жабу",
    home: "Басты бет",
    name: "Владислав Лизко",
    intro:
      "Менің атым Владислав. Мен ҚБТУ-да Ақпараттық жүйелер бағыты бойынша 3-ші курста оқимын.  Мені Ақпараттық технологиялар мен жүйелер жігерлендіреді, сондықтан мен осы үлкен білім саласын түсінуге және тежеуге тырысамын.",
    intro2:
      "Бұл — оқып жүргенім, жасағаным және алдағы зерттегім келетін дүниелер туралы портфолио.",
    projectsCta: "Жобаларымды көру",
    contactCta: "Хабарласу",
    avatarAlt: "Уақытша аватар суреті — өз фотосуретіңізбен алмастырыңыз",
    about: "Мен туралы",
    education: "Білім",
    courses: "Пәндер",
    projects: "Жобалар",
    interests: "Қызығушылықтар",
    future: "Жоспарлар",
    contact: "Байланыс",
    aboutText:
      "Мен ақпараттық технологияға қызығушылық таныта бастадым, 13 жасымда, бағдарламалауда алғаш рет өзімді сынап көруді шешіп, мамандандырылған курстарға қатыса бастадым. Содан бері IT менің дамуымның және тұрақты оқуымның басты бағыттарының біріне айналды. Мен мақсатты, ізденімпаз және жаңа білімге ашық адаммын. Мен технологияны үйреніп қана қоймай, өз қолыммен бірдеңе жасап, тәжірибе жасап, өз идеяларымды жүзеге асырғанды ұнатамын. IT-ден Басқа, мен шығармашылықпен айналысамын: сурет салуды, 3D модельдеуді және әртүрлі шығармашылық бағыттарда өзімді сынап көруді ұнатамын. Менің хоббиімнің арасында гитарада ойнау және қиялды дамытуға және шабыт табуға мүмкіндік беретін басқа да іс-шаралар бар. Мен өзімді мейірімді, жанашыр және коммуникативті адам деп санаймын. Мен басқалармен оңай тіл табамын, өзара көмек пен топтық жұмысты бағалаймын. Мен алға қойылған міндеттерге жауапкершілікпен қарауға тырысамын, қиындықтардан қорықпаймын және әрқашан бастағанымды соңына дейін жеткізуге тырысамын.",
    educationText:
      "Мен ҚБТУ-да Ақпараттық жүйелерді зерттеймін. Бағдарламаға мәліметтер базасы, веб-әзірлеу, DevOps, АТ инфрақұрылымы және компьютерлік желілер, 3D модельдеу, ОP, Алгоритмдер және Мәліметтер құрылымы кіреді. Мен мұнда келу үшін көп жұмыс жасадым: көп оқыдым және күндіз-түні тамақ ішуге дайындалдым.",
    scoreLabel: "ҰБТ ұпайы",
    placeholder:
      "Бұл бет — бастамасы. Портфолио дамыған сайын мұнда толығырақ ақпарат қосылады.",
  },
} as const;
type Copy = (typeof copy)[Language];

const navItems = [
  { path: "/", key: "home", id: "01" },
  { path: "/about", key: "about", id: "02" },
  { path: "/education", key: "education", id: "03" },
  { path: "/courses", key: "courses", id: "04" },
  { path: "/projects", key: "projects", id: "05" },
  { path: "/interests", key: "interests", id: "06" },
  { path: "/future-plans", key: "future", id: "07" },
  { path: "/contact", key: "contact", id: "08" },
] as const;

const queryClient = new QueryClient();

function Navigation({ text }: { text: Copy }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return (
    <div className={`navigation-wrap${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="portfolio-navigation"
        aria-label={open ? text.closeMenu : text.openMenu}
        data-testid="button-toggle-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <X size={19} aria-hidden="true" />
        ) : (
          <Menu size={19} aria-hidden="true" />
        )}
        <span>{open ? text.closeMenu : text.menu}</span>
      </button>
      <nav
        id="portfolio-navigation"
        className="side-nav"
        aria-label={text.menu}
      >
        <div className="nav-heading">{text.menu}</div>
        <ul className="nav-list">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className="nav-item"
                aria-current={location === item.path ? "page" : undefined}
                data-testid={`link-nav-${item.path === "/" ? "home" : item.path.slice(1)}`}
                onClick={() => setOpen(false)}
              >
                <span>{text[item.key]}</span>
                <span className="nav-number">{item.id}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function Topbar({
  language,
  setLanguage,
  text,
}: {
  language: Language;
  setLanguage: (value: Language) => void;
  text: Copy;
}) {
  return (
    <header className="topbar">
      <Link
        href="/"
        className="monogram"
        aria-label={text.home}
        data-testid="link-home-logo"
      >
        <span className="monogram-mark" aria-hidden="true">
          VL
        </span>
        <span>{text.brand}</span>
      </Link>
      <div className="topbar-note">{text.role}</div>
      <label className="language-switch">
        <span className="sr-only">{text.languageAria}</span>
        <span aria-hidden="true">{text.langLabel}</span>
        <span className="lang-wrap">
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value as Language)}
            aria-label={`${text.languageAria} / Language / Язык / Тіл`}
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
          <img
            className="avatar-placeholder"
            src={avatarPlaceholder}
            alt={text.avatarAlt}
            data-testid="img-avatar-placeholder"
          />
          <p className="hero-lead">
            <strong>{text.intro}</strong> {text.intro2}
          </p>
          <div className="hero-actions">
            <Link
              href="/projects"
              className="action-link action-primary"
              data-testid="link-home-projects"
            >
              {text.projectsCta}
              <ArrowDownRight size={16} aria-hidden="true" />
            </Link>
            <a
              href="mailto:vladlzk25@gmail.com"
              className="action-link action-secondary"
              data-testid="link-home-contact"
            >
              {text.contactCta}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>
        <Navigation text={text} />
      </div>
    </main>
  );
}

function PlaceholderPage({
  page,
  text,
}: {
  page: "about" | "education";
  text: Copy;
}) {
  const title = text[page];
  const body = page === "about" ? text.aboutText : text.educationText;
  return (
    <main className="page-layout">
      <section
        className="placeholder-page"
        aria-labelledby="page-title"
        data-testid={`page-${page}`}
      >
        <h1
          className="placeholder-title"
          id="page-title"
          data-testid={`heading-${page}`}
        >
          {title}
        </h1>
        <p className="placeholder-copy">{body}</p>
        {page === "education" && (
          <p className="placeholder-copy" style={{ marginTop: 18 }}>
            {text.scoreLabel}: 117
          </p>
        )}
        <p
          className="placeholder-copy"
          style={{ fontSize: 13, marginTop: 28 }}
        ></p>
      </section>
      <Navigation text={text} />
    </main>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function Router({
  language,
  setLanguage,
}: {
  language: Language;
  setLanguage: (value: Language) => void;
}) {
  const text = copy[language];
  const sidebar = <Navigation text={text} />;
  return (
    <div className="portfolio-shell">
      <div className="site-frame">
        <Topbar language={language} setLanguage={setLanguage} text={text} />
        <RoutedErrorBoundary>
          <Switch>
            <Route path="/" component={() => <Home text={text} />} />
            <Route
              path="/about"
              component={() => <PlaceholderPage page="about" text={text} />}
            />
            <Route
              path="/education"
              component={() => <PlaceholderPage page="education" text={text} />}
            />
            <Route
              path="/courses"
              component={() => (
                <CoursesPage language={language} sidebar={sidebar} />
              )}
            />
            <Route
              path="/projects"
              component={() => (
                <ProjectsPage language={language} sidebar={sidebar} />
              )}
            />
            <Route
              path="/interests"
              component={() => (
                <InterestsPage language={language} sidebar={sidebar} />
              )}
            />
            <Route
              path="/future-plans"
              component={() => (
                <FuturePlansPage language={language} sidebar={sidebar} />
              )}
            />
            <Route
              path="/contact"
              component={() => (
                <ContactPage language={language} sidebar={sidebar} />
              )}
            />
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
      const saved = window.localStorage.getItem("vladislav-portfolio-language");
      return saved === "en" || saved === "ru" || saved === "kk" ? saved : "en";
    } catch {
      return "en";
    }
  });
  const setLanguage = (value: Language) => {
    setLanguageState(value);
    try {
      window.localStorage.setItem("vladislav-portfolio-language", value);
    } catch {
      /* storage is optional */
    }
  };
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter>
          <Router language={language} setLanguage={setLanguage} />
          <Toaster />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
