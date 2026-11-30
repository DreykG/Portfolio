import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import type { PortfolioLanguage } from "@/lib/portfolio-language";
import spyImage from "./assets/spy.png";
import dropImage from "./assets/kbtu-drop.png";
import { projectContent, projectLabels } from "./content";
import "./projects.css";

const images = { spy: spyImage, drop: dropImage };

export default function ProjectsPage({
  language,
  sidebar,
}: {
  language: PortfolioLanguage;
  sidebar: ReactNode;
}) {
  const projects = projectContent[language];
  const labels = projectLabels[language];
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const selected = projects.find((project) => project.id === selectedId);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      requestAnimationFrame(() => returnFocusRef.current?.focus());
    };
  }, [selected]);

  const openProject = (id: string, target: HTMLElement) => {
    returnFocusRef.current = target;
    setSelectedId(id);
  };

  return (
    <main
      className={`page-layout projects-layout${selected ? " has-project-modal" : ""}`}
    >
      <section
        className="projects-page"
        aria-labelledby="projects-title"
        data-testid="page-projects"
      >
        <h1
          className="placeholder-title"
          id="projects-title"
          data-testid="heading-projects"
        >
          {language === "ru"
            ? "Проекты"
            : language === "kk"
              ? "Жобалар"
              : "Projects"}
        </h1>
        <p className="placeholder-copy">{labels.intro}</p>
        <div className="project-grid">
          {projects.map((project) => (
            <button
              type="button"
              className="project-card"
              key={project.id}
              onClick={(event) => openProject(project.id, event.currentTarget)}
              aria-label={`${project.title} — ${labels.dialog}`}
              data-testid={`button-project-${project.id}`}
            >
              <span className="project-cover">
                <img src={images[project.id]} alt={project.imageAlt} />
                <span className="project-index">
                  {project.id === "spy" ? "01" : "02"}
                </span>
              </span>
              <span className="project-card-title">{project.title}</span>
            </button>
          ))}
        </div>
      </section>
      {sidebar}
      {selected && (
        <div
          className="project-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedId(null);
          }}
          data-testid="overlay-project-details"
        >
          <section
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            aria-describedby="project-dialog-description"
            aria-label={labels.dialog}
            onMouseDown={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key !== "Tab") return;
              const focusable =
                event.currentTarget.querySelectorAll<HTMLElement>(
                  "button, a[href]",
                );
              const first = focusable[0];
              const last = focusable[focusable.length - 1];
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
              }
            }}
            data-testid="dialog-project-details"
          >
            <div className="project-dialog-image">
              <img src={images[selected.id]} alt={selected.imageAlt} />
            </div>
            <div className="project-dialog-copy">
              <button
                type="button"
                className="project-close"
                ref={closeRef}
                onClick={() => setSelectedId(null)}
                aria-label={labels.close}
                data-testid="button-close-project"
              >
                <X size={20} aria-hidden="true" />
              </button>
              <h2 id="project-dialog-title">{selected.title}</h2>
              <div className="project-divider" />
              <p id="project-dialog-description">{selected.description}</p>
              <div className="project-dialog-action">
                {selected.externalUrl ? (
                  <a
                    href={selected.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-link action-primary"
                    data-testid="link-project-external"
                  >
                    {selected.action}
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span
                    className="project-local-status"
                    role="status"
                    data-testid="status-project-local"
                  >
                    {selected.action}
                  </span>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
