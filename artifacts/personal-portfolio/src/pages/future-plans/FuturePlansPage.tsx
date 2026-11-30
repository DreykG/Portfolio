import type { ReactNode } from "react";
import type { PortfolioLanguage } from "@/lib/portfolio-language";
import { futureContent } from "./content";
import "./future-plans.css";

export default function FuturePlansPage({ language, sidebar }: { language: PortfolioLanguage; sidebar: ReactNode }) {
  const content = futureContent[language];
  return <main className="page-layout future-layout">
    <section className="future-page" aria-labelledby="future-title" data-testid="page-future-plans">
      <h1 className="placeholder-title" id="future-title" data-testid="heading-future-plans">{content.title}</h1>
      <div className="future-timeline" aria-label={content.title}>
        {content.goals.map((goal, index) => <article className="future-milestone" key={goal} data-testid={`milestone-future-${index + 1}`}>
          <div className="future-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
          <p>{goal}</p>
        </article>)}
      </div>
    </section>
    {sidebar}
  </main>;
}
