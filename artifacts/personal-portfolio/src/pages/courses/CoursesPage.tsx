import type { ReactNode } from "react";
import type { PortfolioLanguage } from "@/lib/portfolio-language";
import {
  courseContent,
  courseInstructorLabel,
  coursePageIntro,
  coursePageTitle,
} from "./content";
import "./courses.css";

const artColors = [
  ["#40d2e5", "#6476bd"],
  ["#60d3cd", "#5968a6"],
  ["#73c9df", "#786ac0"],
  ["#75d4dc", "#8674be"],
  ["#4fc6d4", "#5969a2"],
  ["#7ccfbd", "#6472bd"],
  ["#48c7da", "#9375b9"],
];

function CourseArt({ index }: { index: number }) {
  const [first, second] = artColors[index % artColors.length];
  return (
    <svg
      className="course-art"
      viewBox="0 0 120 170"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`course-grad-${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={first} stopOpacity=".76" />
          <stop offset="1" stopColor={second} stopOpacity=".34" />
        </linearGradient>
        <pattern
          id={`course-grid-${index}`}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M14 0H0v14"
            fill="none"
            stroke="#d9f8fb"
            strokeOpacity=".14"
            strokeWidth=".7"
          />
        </pattern>
      </defs>
      <rect width="120" height="170" fill="#151a30" />
      <rect width="120" height="170" fill={`url(#course-grad-${index})`} />
      <rect width="120" height="170" fill={`url(#course-grid-${index})`} />
      {index % 4 === 0 ? (
        <g fill="none" stroke="#dcfbff" strokeOpacity=".82" strokeWidth="2">
          <path d="M23 44h30v24H23zM67 44h30v24H67zM45 102h30V78H45zM38 68l16 10m13 0L83 68M60 102v19" />
          <circle cx="60" cy="131" r="5" fill="#dcfbff" />
        </g>
      ) : index % 4 === 1 ? (
        <g fill="none" stroke="#e0fbff" strokeOpacity=".82" strokeWidth="2">
          <path d="M24 45h72v14H24zM24 77h72v14H24zM24 109h72v14H24z" />
          <circle cx="35" cy="52" r="2" fill="#e0fbff" />
          <circle cx="35" cy="84" r="2" fill="#e0fbff" />
          <circle cx="35" cy="116" r="2" fill="#e0fbff" />
          <path d="M50 52h34M50 84h26M50 116h37" />
        </g>
      ) : index % 4 === 2 ? (
        <g fill="none" stroke="#e0fbff" strokeOpacity=".86" strokeWidth="2">
          <path d="M30 39h60v92H30zM39 51h42M39 63h42M39 75h24M39 102h42M39 114h30" />
          <path d="M76 76h9v14h-9z" fill="#e0fbff" fillOpacity=".26" />
        </g>
      ) : (
        <g fill="none" stroke="#e0fbff" strokeOpacity=".85" strokeWidth="2">
          <path d="M60 39 91 57v36l-31 18-31-18V57zM60 39v36m31-18L60 75 29 57m31 18v36m0-36 31 18" />
          <circle cx="60" cy="75" r="5" fill="#e0fbff" />
        </g>
      )}
      <circle cx="99" cy="25" r="3" fill="#fff" fillOpacity=".7" />
    </svg>
  );
}

export default function CoursesPage({
  language,
  sidebar,
}: {
  language: PortfolioLanguage;
  sidebar: ReactNode;
}) {
  const courses = courseContent[language];
  return (
    <main className="page-layout courses-layout">
      <section
        className="courses-page"
        aria-labelledby="courses-title"
        data-testid="page-courses"
      >
        <h1
          className="placeholder-title"
          id="courses-title"
          data-testid="heading-courses"
        >
          {coursePageTitle[language]}
        </h1>
        <p className="placeholder-copy">{coursePageIntro[language]}</p>
        <div className="course-timeline" aria-label={coursePageTitle[language]}>
          {courses.map((course, index) => (
            <article
              className="course-row"
              key={`${course.title}-${index}`}
              data-testid={`card-course-${index + 1}`}
            >
              <span className="course-node" aria-hidden="true" />
              <div className="course-card">
                {course.image ? (
                  <img
                    className="course-art"
                    src={course.image}
                    alt=""
                    loading="lazy"
                  />
                ) : (
                  <CourseArt index={index} />
                )}
                <div className="course-card-copy">
                  <div className="course-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h2>{course.title}</h2>
                  <p className="course-instructor">
                    {courseInstructorLabel[language]}: {course.instructor}
                  </p>
                  <p className="course-description">{course.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      {sidebar}
    </main>
  );
}
