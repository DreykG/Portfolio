import { content, courseImages, pages } from "./content.js";

const languageStorageKey = "vladislav-portfolio-language";
const validLanguages = ["en", "ru", "kk"];
const currentPage = document.body.dataset.page || "home";
let closeActiveMenu = () => {};

const portfolioShell = document.querySelector(".portfolio-shell");
if (portfolioShell && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let pointerFrame = 0;

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (pointerFrame) return;

    pointerFrame = window.requestAnimationFrame(() => {
      portfolioShell.style.setProperty("--pointer-x", `${pointerX}px`);
      portfolioShell.style.setProperty("--pointer-y", `${pointerY}px`);
      portfolioShell.classList.add("pointer-active");
      pointerFrame = 0;
    });
  }, { passive: true });

  document.addEventListener("pointerout", (event) => {
    if (event.relatedTarget === null) portfolioShell.classList.remove("pointer-active");
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeActiveMenu();
});

function readLanguage() {
  try {
    const saved = window.localStorage.getItem(languageStorageKey);
    return validLanguages.includes(saved) ? saved : "en";
  } catch {
    return "en";
  }
}

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderHeader(language, text) {
  const header = document.querySelector("#site-header");
  header.replaceChildren();
  header.className = "topbar";

  const brand = make("a", "monogram");
  brand.href = "/index.html";
  brand.setAttribute("aria-label", text.home);
  const mark = make("span", "monogram-mark", "VL");
  mark.setAttribute("aria-hidden", "true");
  brand.append(mark, make("span", "", text.brand));

  const role = make("div", "topbar-note", text.role);
  const label = make("label", "language-switch");
  const select = make("select");
  select.id = "language-select";
  select.setAttribute("aria-label", text.language);
  for (const [value, name] of [["en", "EN"], ["ru", "RU"], ["kk", "ҚАЗ"]]) {
    const option = make("option", "", name);
    option.value = value;
    option.selected = language === value;
    select.append(option);
  }
  const langLabel = make("span", "", text.langLabel);
  const selectWrap = make("span", "lang-wrap");
  selectWrap.append(select);
  label.append(langLabel, selectWrap);
  header.append(brand, role, label);

  select.addEventListener("change", () => setLanguage(select.value));
}

function renderNavigation(text) {
  const mount = document.querySelector("#navigation-mount");
  if (!mount) return;
  mount.replaceChildren();
  const wrap = make("div", "navigation-wrap");
  const toggle = make("button", "nav-toggle");
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "portfolio-navigation");
  toggle.setAttribute("aria-label", text.openMenu);
  const icon = make("span", "nav-icon", "☰");
  icon.setAttribute("aria-hidden", "true");
  const toggleText = make("span", "", text.menu);
  toggle.append(icon, toggleText);

  const nav = make("nav", "side-nav");
  nav.id = "portfolio-navigation";
  nav.setAttribute("aria-label", text.menu);
  nav.append(make("div", "nav-heading", text.menu));
  const list = make("ul", "nav-list");
  for (const item of pages) {
    const row = make("li");
    const link = make("a", "nav-item");
    link.href = `/${item.file}`;
    if (item.key === currentPage) link.setAttribute("aria-current", "page");
    const number = make("span", "nav-number", item.number);
    link.append(make("span", "", text[item.key]), number);
    row.append(link);
    list.append(row);
  }
  nav.append(list);
  wrap.append(toggle, nav);
  mount.append(wrap);

  const setOpen = (open) => {
    wrap.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? text.closeMenu : text.openMenu);
    toggleText.textContent = open ? text.closeMenu : text.menu;
    icon.textContent = open ? "×" : "☰";
  };
  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  closeActiveMenu = () => setOpen(false);
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
}

function renderCourses(text) {
  const list = document.querySelector("#course-list");
  if (!list) return;
  list.replaceChildren();
  text.courseList.forEach(([title, instructor, description], index) => {
    const row = make("article", "course-row");
    const node = make("span", "course-node");
    node.setAttribute("aria-hidden", "true");
    const card = make("div", "course-card");
    const image = make("img", "course-art");
    image.src = `/assets/${courseImages[index]}`;
    image.alt = "";
    image.loading = "lazy";
    const copy = make("div", "course-card-copy");
    copy.append(make("div", "course-number", String(index + 1).padStart(2, "0")));
    copy.append(make("h2", "", title));
    copy.append(make("p", "course-instructor", `${text.instructor}: ${instructor}`));
    copy.append(make("p", "course-description", description));
    card.append(image, copy);
    row.append(node, card);
    list.append(row);
  });
}

function renderProjects(text) {
  const list = document.querySelector("#project-list");
  const dialog = document.querySelector("#project-dialog");
  const dialogContent = document.querySelector("#project-dialog-content");
  if (!list || !dialog || !dialogContent) return;
  list.replaceChildren();

  for (const project of text.projectsList) {
    const button = make("button", "project-card");
    button.type = "button";
    button.setAttribute("aria-label", `${project.title} — ${text.projectDialog}`);
    const cover = make("span", "project-cover");
    const image = make("img");
    image.src = `/assets/${project.image}`;
    image.alt = project.alt;
    image.loading = "lazy";
    cover.append(image, make("span", "project-index", project.id === "spy" ? "01" : "02"));
    button.append(cover, make("span", "project-card-title", project.title));
    button.addEventListener("click", () => {
      renderProjectDialog(dialogContent, project, text);
      dialog.showModal();
      dialog.querySelector(".project-close").focus();
    });
    list.append(button);
  }
  dialog.onclick = (event) => {
    if (event.target === dialog) dialog.close();
  };
}

function renderProjectDialog(root, project, text) {
  root.replaceChildren();
  const image = make("img");
  image.src = `/assets/${project.image}`;
  image.alt = project.alt;
  const media = make("div", "project-dialog-image");
  media.append(image);

  const copy = make("div", "project-dialog-copy");
  const close = make("button", "project-close", "×");
  close.type = "button";
  close.setAttribute("aria-label", text.closeProject);
  close.addEventListener("click", () => document.querySelector("#project-dialog").close());
  const heading = make("h2", "", project.title);
  heading.id = "dialog-title";
  copy.append(close, heading, make("div", "project-divider"), make("p", "", project.description));
  const actionWrap = make("div", "project-dialog-action");
  if (project.url) {
    const action = make("a", "action-link action-primary");
    action.href = project.url;
    action.target = "_blank";
    action.rel = "noopener noreferrer";
    action.append(make("span", "", project.action), make("span", "", "↗"));
    actionWrap.append(action);
  } else {
    actionWrap.append(make("span", "project-local-status", project.action));
  }
  copy.append(actionWrap);
  root.append(media, copy);
}

function renderInterests(text) {
  const list = document.querySelector("#interests-list");
  if (!list) return;
  list.replaceChildren();
  text.interestsList.forEach(([id, label, alt, description]) => {
    const item = make("li", "interest-card");
    const ring = make("div", "interest-photo-ring");
    const image = make("img", "interest-photo");
    image.src = `/assets/${id}.jpg`;
    image.alt = alt;
    image.loading = "lazy";
    ring.append(image);
    item.append(ring, make("h2", "interest-label", label), make("p", "interest-description", description));
    list.append(item);
  });
}

function renderFuturePlans(text) {
  const list = document.querySelector("#future-list");
  if (!list) return;
  list.replaceChildren();
  text.futureGoals.forEach((goal, index) => {
    const item = make("article", "future-milestone");
    const marker = make("div", "future-marker");
    marker.append(make("span", "", String(index + 1).padStart(2, "0")));
    item.append(marker, make("p", "", goal));
    list.append(item);
  });
}

function updateLanguage(language) {
  const text = content[language] || content.en;
  document.documentElement.lang = language;
  document.title = currentPage === "home"
    ? `${text.name} — Portfolio`
    : `${text[currentPage]} — ${text.name}`;
  const description = document.querySelector('meta[name="description"]');
  const pageDescription = text.pageDescriptions[currentPage];
  if (description) description.content = pageDescription;
  const socialTitle = document.querySelector('meta[property="og:title"]');
  const socialDescription = document.querySelector('meta[property="og:description"]');
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (socialTitle) socialTitle.content = document.title;
  if (socialDescription) socialDescription.content = pageDescription;
  if (twitterTitle) twitterTitle.content = document.title;
  if (twitterDescription) twitterDescription.content = pageDescription;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = text[element.dataset.i18n];
    if (typeof value === "string") element.textContent = value;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = text[element.dataset.i18nAlt];
  });
  renderHeader(language, text);
  renderNavigation(text);
  renderCourses(text);
  renderProjects(text);
  renderInterests(text);
  renderFuturePlans(text);
}

function setLanguage(language) {
  if (!validLanguages.includes(language)) return;
  try {
    window.localStorage.setItem(languageStorageKey, language);
  } catch {
    // The page still works when browser storage is unavailable.
  }
  updateLanguage(language);
}

updateLanguage(readLanguage());
