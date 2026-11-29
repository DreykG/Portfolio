import { useState } from "react";
import "./vladislavportfolio.css";

type Language = "en" | "ru" | "kk";

const content = {
  en: {
    role: "Information Systems · KBTU",
    navigate: "On this page",
    name: "Vladislav Lizko",
    title: ["Curious about", "how things", "work."],
    intro:
      "I’m Vladislav, an Information Systems student at KBTU. I like taking technology out of theory and turning it into practical, small projects.",
    intro2: "A growing record of what I study, build, and want to explore next.",
    projectCta: "Selected projects",
    contactCta: "Say hello",
    index: "A student portfolio / 01",
    currently: "Right now",
    studying: "Information Systems at KBTU",
    score: "UNT score",
    courses: "In the mix",
    outside: "Off screen",
    interests: "Sport, guitar, and 3D modeling",
    projectTitle: "Made with a purpose",
    projectIntro: "Small, personal tools built around everyday ideas.",
    spyName: "SpyGame",
    spyText: "An online game for the group chat.",
    scheduleName: "Work-schedule tool",
    scheduleText: "A simple way to help my parents plan their shifts.",
    footer: "Vladislav Lizko · Personal portfolio",
    nav: ["Home", "About", "Education", "Courses", "Projects", "Interests", "Next", "Contact"],
    languages: ["EN", "RU", "ҚАЗ"],
  },
  ru: {
    role: "Информационные системы · КБТУ",
    navigate: "На этой странице",
    name: "Владислав Лизко",
    title: ["Интересно,", "как всё", "работает."],
    intro:
      "Я Владислав, студент направления «Информационные системы» в КБТУ. Мне нравится превращать интерес к технологиям из теории в небольшие практические проекты.",
    intro2: "Здесь — то, что я изучаю, создаю и хочу исследовать дальше.",
    projectCta: "Мои проекты",
    contactCta: "Написать мне",
    index: "Портфолио студента / 01",
    currently: "Сейчас",
    studying: "Информационные системы в КБТУ",
    score: "Балл ЕНТ",
    courses: "В программе",
    outside: "Вне экрана",
    interests: "Спорт, гитара и 3D-моделирование",
    projectTitle: "Сделано с идеей",
    projectIntro: "Небольшие личные инструменты для повседневных задач.",
    spyName: "SpyGame",
    spyText: "Онлайн-игра для компании друзей.",
    scheduleName: "Планировщик смен",
    scheduleText: "Простой способ помочь родителям планировать график.",
    footer: "Владислав Лизко · Личное портфолио",
    nav: ["Главная", "Обо мне", "Учёба", "Курсы", "Проекты", "Интересы", "Дальше", "Контакты"],
    languages: ["EN", "RU", "ҚАЗ"],
  },
  kk: {
    role: "Ақпараттық жүйелер · ҚБТУ",
    navigate: "Бетте",
    name: "Владислав Лизко",
    title: ["Заттардың", "қалай жұмыс", "істейтіні қызық."],
    intro:
      "Мен Владиславпын, ҚБТУ-дың Ақпараттық жүйелер мамандығының студентімін. Технологияға деген қызығушылықты шағын практикалық жобаларға айналдырғанды ұнатамын.",
    intro2: "Оқып жүргенім, жасағаным және зерттегім келетіні туралы жазбалар.",
    projectCta: "Жобаларым",
    contactCta: "Хабарласу",
    index: "Студент портфолиосы / 01",
    currently: "Қазір",
    studying: "ҚБТУ-да Ақпараттық жүйелерді оқимын",
    score: "ҰБТ ұпайы",
    courses: "Оқу пәндері",
    outside: "Оқудан тыс",
    interests: "Спорт, гитара және 3D модельдеу",
    projectTitle: "Идеямен жасалды",
    projectIntro: "Күнделікті ойлардан туған шағын жеке құралдар.",
    spyName: "SpyGame",
    spyText: "Достарға арналған онлайн ойын.",
    scheduleName: "Жұмыс кестесі құралы",
    scheduleText: "Ата-анама жұмыс ауысымдарын жоспарлауға көмектеседі.",
    footer: "Владислав Лизко · Жеке портфолио",
    nav: ["Басты бет", "Мен туралы", "Білім", "Пәндер", "Жобалар", "Қызығушылықтар", "Мақсат", "Байланыс"],
    languages: ["EN", "RU", "ҚАЗ"],
  },
} as const;

const courses = {
  en: ["DevOps", "Web development", "Databases", "3D modeling", "Networks", "OOP", "Algorithms"],
  ru: ["DevOps", "Веб-разработка", "Базы данных", "3D-моделирование", "Сети", "ООП", "Алгоритмы"],
  kk: ["DevOps", "Веб-әзірлеу", "Деректер қоры", "3D модельдеу", "Желілер", "ОББ", "Алгоритмдер"],
};

const navIds = ["home", "about", "education", "courses", "projects", "interests", "future", "contact"];

export default function VladislavPortfolio() {
  const [language, setLanguage] = useState<Language>("en");
  const [activeNav, setActiveNav] = useState("home");
  const text = content[language];

  return (
    <div className="sunroom">
      <div className="sunroom-grain" aria-hidden="true" />
      <div className="sunroom-frame">
        <header className="sunroom-topbar">
          <a className="sunroom-brand" href="#home" onClick={() => setActiveNav("home")}>
            <span className="sunroom-mark">VL</span>
            <span>VL / PORTFOLIO</span>
          </a>
          <div className="sunroom-role"><span className="role-dot" />{text.role}</div>
          <label className="sunroom-language">
            <span className="language-caption">LANG</span>
            <select
              aria-label="Language / Язык / Тіл"
              value={language}
              onChange={(event) => setLanguage(event.target.value as Language)}
            >
              {(["en", "ru", "kk"] as const).map((code, index) => (
                <option key={code} value={code}>{text.languages[index]}</option>
              ))}
            </select>
          </label>
        </header>

        <main>
          <div className="sunroom-hero" id="home">
            <section className="sunroom-intro">
              <div className="sunroom-eyebrow"><span>{text.role}</span><span className="eyebrow-star">✳</span></div>
              <p className="sunroom-kicker">ALMATY, KAZAKHSTAN <span>—</span> 2025</p>
              <h1>
                {text.title[0]}<br />{text.title[1]}<br />
                <em>{text.title[2]}</em>
              </h1>
              <p className="sunroom-lede"><strong>{text.intro}</strong> {text.intro2}</p>
              <div className="sunroom-actions">
                <a href="#projects" className="sunroom-button" onClick={() => setActiveNav("projects")}>
                  {text.projectCta}<span aria-hidden="true">↘</span>
                </a>
                <a href="mailto:vladlzk26@gmail.com" className="sunroom-text-link">
                  {text.contactCta}<span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="sunroom-index"><span className="index-line" />{text.index}</div>
              <div className="sunroom-orbit" aria-hidden="true">
                <span className="orbit-label">ALWAYS<br />IN PROGRESS</span>
                <span className="orbit-center">✳</span>
              </div>
            </section>

            <nav className="sunroom-nav" aria-label={text.navigate}>
              <div className="sunroom-nav-head"><span>{text.navigate}</span><span>01—08</span></div>
              <ol>
                {text.nav.map((label, index) => (
                  <li key={navIds[index]}>
                    <a
                      href={`#${navIds[index] === "home" ? "home" : navIds[index] === "projects" ? "projects" : "portfolio-details"}`}
                      className={activeNav === navIds[index] ? "is-active" : ""}
                      onClick={() => setActiveNav(navIds[index])}
                      aria-current={activeNav === navIds[index] ? "page" : undefined}
                    >
                      <span>{label}</span><small>{String(index + 1).padStart(2, "0")}</small>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="nav-note"><span>✳</span> A little curiosity goes a long way.</div>
            </nav>
          </div>

          <section className="sunroom-details" id="portfolio-details" aria-label="A few details">
            <article className="sunroom-detail" id="about">
              <p className="detail-label"><span>01</span>{text.currently}</p>
              <p className="detail-main">{text.studying}</p>
              <p className="detail-foot">{text.score} <b>117</b></p>
            </article>
            <article className="sunroom-detail" id="courses">
              <p className="detail-label"><span>02</span>{text.courses}</p>
              <div className="sunroom-tags">
                {courses[language].map((course) => <span key={course}>{course}</span>)}
              </div>
            </article>
            <article className="sunroom-detail" id="interests">
              <p className="detail-label"><span>03</span>{text.outside}</p>
              <p className="detail-main">{text.interests}</p>
            </article>
          </section>

          <section className="sunroom-projects" id="projects" aria-label={text.projectTitle}>
            <article className="sunroom-detail project-intro">
              <p className="detail-label"><span>04</span>{text.projectTitle}</p>
              <p className="detail-main">{text.projectIntro}</p>
            </article>
            <article className="sunroom-detail project-card">
              <p className="detail-label"><span className="project-stamp">↗</span>{text.spyName}</p>
              <p className="detail-main">{text.spyText}</p>
            </article>
            <article className="sunroom-detail project-card">
              <p className="detail-label"><span className="project-stamp">↗</span>{text.scheduleName}</p>
              <p className="detail-main">{text.scheduleText}</p>
            </article>
          </section>
        </main>

        <footer className="sunroom-footer">
          <span>{text.footer}</span>
          <a href="mailto:vladlzk26@gmail.com">VLADLZK26@GMAIL.COM <span aria-hidden="true">↗</span></a>
        </footer>
      </div>
    </div>
  );
}
