import { useEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import avatarPlaceholder from "@/assets/avatar-placeholder.svg";
import { ErrorBoundary } from "@/components/error-boundary";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import InterestsPage from "@/pages/interests/InterestsPage";
import CoursesPage from "@/pages/courses/CoursesPage";
import ProjectsPage from "@/pages/projects/ProjectsPage";
import FuturePlansPage from "@/pages/future-plans/FuturePlansPage";
import ContactPage from "@/pages/contact/ContactPage";
import { Link, Route, Switch, useLocation, Router as WouterRouter } from "wouter";

type Language = "en" | "ru" | "kk";
const copy = {
  en: {
    role: "Information Systems · KBTU", menu: "Navigate", openMenu: "Open navigation", closeMenu: "Close navigation",
    home: "Home", name: "Vladislav Lizko", intro: "I’m Vladislav, an Information Systems student at KBTU. I like taking technology interests out of theory and turning them into practical, small projects.",
    intro2: "This is a growing collection of what I study, build, and hope to explore next.", projectsCta: "See selected projects", contactCta: "Get in touch",
    avatarAlt: "Avatar placeholder — replace with your portrait", about: "About", education: "Education", courses: "Courses", projects: "Projects", interests: "Interests", future: "Future plans", contact: "Contact",
    aboutText: "A little more about the person behind these projects.", educationText: "I study Information Systems at KBTU. My coursework includes databases, web development, DevOps, IT infrastructure and networks, 3D modeling, OOP, and algorithms and data structures.",
    scoreLabel: "UNT score", placeholder: "This page is a starting point. More detail will be added as this portfolio grows.",
  },
  ru: {
    role: "Информационные системы · КБТУ", menu: "Навигация", openMenu: "Открыть навигацию", closeMenu: "Закрыть навигацию",
    home: "Главная", name: "Владислав Лизко", intro: "Я Владислав, студент направления «Информационные системы» в КБТУ. Мне нравится превращать интерес к технологиям из теории в небольшие практические проекты.",
    intro2: "Здесь собраны мои занятия, проекты и планы на будущее.", projectsCta: "Мои проекты", contactCta: "Связаться",
    avatarAlt: "Временная заглушка — замените своим фото", about: "Обо мне", education: "Образование", courses: "Курсы", projects: "Проекты", interests: "Интересы", future: "Планы", contact: "Контакты",
    aboutText: "Немного о человеке, который стоит за этими проектами.", educationText: "Я изучаю информационные системы в КБТУ. В программу входят базы данных, веб-разработка, DevOps, ИТ-инфраструктура и компьютерные сети, 3D-моделирование, ООП, алгоритмы и структуры данных.",
    scoreLabel: "Балл ЕНТ", placeholder: "Эта страница — начало. По мере развития портфолио здесь появится больше информации.",
  },
  kk: {
    role: "Ақпараттық жүйелер · ҚБТУ", menu: "Навигация", openMenu: "Навигацияны ашу", closeMenu: "Навигацияны жабу",
    home: "Басты бет", name: "Владислав Лизко", intro: "Мен Владиславпын, ҚБТУ-дың Ақпараттық жүйелер мамандығының студентімін. Технологияға деген қызығушылықты теориядан шағын практикалық жобаларға айналдырғанды ұнатамын.",
    intro2: "Бұл — оқып жүргенім, жасағаным және алдағы зерттегім келетін дүниелер туралы портфолио.", projectsCta: "Жобаларымды көру", contactCta: "Хабарласу",
    avatarAlt: "Уақытша аватар суреті — өз фотосуретіңізбен алмастырыңыз", about: "Мен туралы", education: "Білім", courses: "Пәндер", projects: "Жобалар", interests: "Қызығушылықтар", future: "Жоспарлар", contact: "Байланыс",
    aboutText: "Осы жобалардың авторы туралы қысқаша.", educationText: "ҚБТУ-да Ақпараттық жүйелерді оқимын. Оқу пәндеріне деректер қоры, веб-әзірлеу, DevOps, IT инфрақұрылымы мен компьютерлік желілер, 3D модельдеу, ОББ, алгоритмдер және деректер құрылымы кіреді.",
    scoreLabel: "ҰБТ ұпайы", placeholder: "Бұл бет — бастамасы. Портфолио дамыған сайын мұнда толығырақ ақпарат қосылады.",
  },
} as const;
type Copy = (typeof copy)[Language];

const navItems = [
  { path: "/", key: "home", id: "01" }, { path: "/about", key: "about", id: "02" },
  { path: "/education", key: "education", id: "03" }, { path: "/courses", key: "courses", id: "04" },
  { path: "/projects", key: "projects", id: "05" }, { path: "/interests", key: "interests", id: "06" },
  { path: "/future-plans", key: "future", id: "07" }, { path: "/contact", key: "contact", id: "08" },
] as const;

const queryClient = new QueryClient();

function Navigation({ text }: { text: Copy }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return <div className={`navigation-wrap${open ? " is-open" : ""}`}>
    <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="portfolio-navigation"
      aria-label={open ? text.closeMenu : text.openMenu} data-testid="button-toggle-navigation" onClick={() => setOpen((value) => !value)}>
      {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}<span>{open ? text.closeMenu : text.menu}</span>
    </button>
    <nav id="portfolio-navigation" className="side-nav" aria-label={text.menu}>
      <div className="nav-heading">{text.menu}</div>
      <ul className="nav-list">{navItems.map((item) => <li key={item.path}>
        <Link href={item.path} className="nav-item" aria-current={location === item.path ? "page" : undefined}
          data-testid={`link-nav-${item.path === "/" ? "home" : item.path.slice(1)}`} onClick={() => setOpen(false)}>
          <span>{text[item.key]}</span><span className="nav-number">{item.id}</span>
        </Link>
      </li>)}</ul>
    </nav>
  </div>;
}

function Topbar({ language, setLanguage, text }: { language: Language; setLanguage: (value: Language) => void; text: Copy }) {
  return <header className="topbar">
    <Link href="/" className="monogram" aria-label={text.home} data-testid="link-home-logo">
      <span className="monogram-mark" aria-hidden="true">VL</span><span>VL / PORTFOLIO</span>
    </Link>
    <div className="topbar-note">{text.role}</div>
    <label className="language-switch"><span className="sr-only">Language</span><span aria-hidden="true">LANG</span>
      <span className="lang-wrap"><select value={language} onChange={(event) => setLanguage(event.target.value as Language)}
        aria-label="Language / Язык / Тіл" data-testid="select-language">
        <option value="en">EN</option><option value="ru">RU</option><option value="kk">ҚАЗ</option>
      </select></span>
    </label>
  </header>;
}

function Home({ text }: { text: Copy }) {
  return <main><div className="home-layout">
    <section className="intro-copy home-intro" aria-label={text.name}>
      <h1 className="sr-only">{text.name}</h1>
      <img className="avatar-placeholder" src={avatarPlaceholder} alt={text.avatarAlt} data-testid="img-avatar-placeholder" />
      <p className="hero-lead"><strong>{text.intro}</strong> {text.intro2}</p>
      <div className="hero-actions">
        <Link href="/projects" className="action-link action-primary" data-testid="link-home-projects">{text.projectsCta}<ArrowDownRight size={16} aria-hidden="true" /></Link>
        <a href="mailto:vladlzk25@gmail.com" className="action-link action-secondary" data-testid="link-home-contact">{text.contactCta}<ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
    <Navigation text={text} />
  </div></main>;
}

function PlaceholderPage({ page, text }: { page: "about" | "education"; text: Copy }) {
  const title = text[page];
  const body = page === "about" ? text.aboutText : text.educationText;
  return <main className="page-layout">
    <section className="placeholder-page" aria-labelledby="page-title" data-testid={`page-${page}`}>
      <h1 className="placeholder-title" id="page-title" data-testid={`heading-${page}`}>{title}</h1>
      <p className="placeholder-copy">{body}</p>
      {page === "education" && <p className="placeholder-copy" style={{ marginTop: 18 }}>{text.scoreLabel}: 117</p>}
      <p className="placeholder-copy" style={{ fontSize: 13, marginTop: 28 }}>{text.placeholder}</p>
    </section>
    <Navigation text={text} />
  </main>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function Router({ language, setLanguage }: { language: Language; setLanguage: (value: Language) => void }) {
  const text = copy[language];
  const sidebar = <Navigation text={text} />;
  return <div className="portfolio-shell"><div className="site-frame">
    <Topbar language={language} setLanguage={setLanguage} text={text} />
    <RoutedErrorBoundary><Switch>
      <Route path="/" component={() => <Home text={text} />} />
      <Route path="/about" component={() => <PlaceholderPage page="about" text={text} />} />
      <Route path="/education" component={() => <PlaceholderPage page="education" text={text} />} />
      <Route path="/courses" component={() => <CoursesPage language={language} sidebar={sidebar} />} />
      <Route path="/projects" component={() => <ProjectsPage language={language} sidebar={sidebar} />} />
      <Route path="/interests" component={() => <InterestsPage language={language} sidebar={sidebar} />} />
      <Route path="/future-plans" component={() => <FuturePlansPage language={language} sidebar={sidebar} />} />
      <Route path="/contact" component={() => <ContactPage language={language} sidebar={sidebar} />} />
      <Route component={NotFound} />
    </Switch></RoutedErrorBoundary>
  </div></div>;
}

function App() {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem("vladislav-portfolio-language");
      return saved === "en" || saved === "ru" || saved === "kk" ? saved : "en";
    } catch { return "en"; }
  });
  const setLanguage = (value: Language) => {
    setLanguageState(value);
    try { window.localStorage.setItem("vladislav-portfolio-language", value); } catch { /* storage is optional */ }
  };
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter>
    <Router language={language} setLanguage={setLanguage} /><Toaster />
  </WouterRouter></TooltipProvider></QueryClientProvider>;
}

export default App;
