import type { ReactNode } from 'react';
import guitarImage from './assets/guitar.jpg';
import sportImage from './assets/sport.jpg';
import drawingImage from './assets/drawing.jpg';
import { interestContent, type InterestLanguage } from './content';
import './interests.css';

const interestImages = {
  guitar: guitarImage,
  sport: sportImage,
  drawing: drawingImage,
};

export default function InterestsPage({
  language,
  role,
  sidebar,
}: {
  language: InterestLanguage;
  role: string;
  sidebar: ReactNode;
}) {
  const content = interestContent[language];

  return (
    <main className="page-layout interests-layout">
      <section className="interests-page" aria-labelledby="interests-heading" data-testid="page-interests">
        <div className="eyebrow">{role}</div>
        <h1 className="interests-page__heading" id="interests-heading" data-testid="heading-interests">
          {content.heading}
        </h1>
        <p className="interests-page__intro" data-testid="text-interests-description">
          {content.introduction}
        </p>
        <ul className="interests-page__list" aria-label={content.heading} data-testid="list-interests">
          {content.items.map((interest) => (
            <li className="interests-page__item" key={interest.id} data-testid={`interest-${interest.id}`}>
              <div className="interests-page__photo-ring">
                <img
                  className="interests-page__photo"
                  src={interestImages[interest.id]}
                  alt={interest.alt}
                  data-testid={`img-interest-${interest.id}`}
                />
              </div>
              <h2 className="interests-page__label">{interest.label}</h2>
              <p className="interests-page__description" data-testid={`text-interest-description-${interest.id}`}>
                {content.cardDescription}
              </p>
            </li>
          ))}
        </ul>
      </section>
      {sidebar}
    </main>
  );
}
