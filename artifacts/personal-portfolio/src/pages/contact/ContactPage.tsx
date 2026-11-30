import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import type { PortfolioLanguage } from "@/lib/portfolio-language";
import "./contact.css";

const labels: Record<
  PortfolioLanguage,
  {
    title: string;
    phone: string;
    email: string;
    telegram: string;
    linkedin: string;
    whatsappAction: string;
    telegramAction: string;
  }
> = {
  en: {
    title: "Contact",
    phone: "My phone number",
    email: "My email",
    telegram: "My Telegram",
    linkedin: "My LinkedIn",
    whatsappAction: "Message on WhatsApp",
    telegramAction: "Message on Telegram",
  },
  ru: {
    title: "Контакты",
    phone: "Мой номер телефона",
    email: "Моя почта",
    telegram: "Мой Telegram",
    linkedin: "Мой LinkedIn",
    whatsappAction: "Написать в WhatsApp",
    telegramAction: "Написать в Telegram",
  },
  kk: {
    title: "Байланыс",
    phone: "Телефон нөмірім",
    email: "Электрондық поштам",
    telegram: "Telegram-ым",
    linkedin: "LinkedIn-профилім",
    whatsappAction: "WhatsApp арқылы жазу",
    telegramAction: "Telegram арқылы жазу",
  },
};

export default function ContactPage({
  language,
  sidebar,
}: {
  language: PortfolioLanguage;
  sidebar: ReactNode;
}) {
  const text = labels[language];
  return (
    <main className="page-layout contact-layout">
      <section
        className="contact-page"
        aria-labelledby="contact-title"
        data-testid="page-contact"
      >
        <h1
          className="placeholder-title"
          id="contact-title"
          data-testid="heading-contact"
        >
          {text.title}
        </h1>
        <div className="contact-panel">
          <dl className="contact-list">
            <div className="contact-row">
              <dt>{text.phone}</dt>
              <dd>
                <a href="tel:+77762172905" data-testid="link-contact-phone">
                  8 776 217 2905
                </a>
              </dd>
            </div>
            <div className="contact-row">
              <dt>{text.email}</dt>
              <dd>
                <a
                  href="mailto:vladlzk25@gmail.com"
                  data-testid="link-contact-email"
                >
                  vladlzk26@gmail.com
                </a>
              </dd>
            </div>
            <div className="contact-row">
              <dt>{text.telegram}</dt>
              <dd>
                <a
                  href="https://t.me/Dreyk_gg"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-contact-telegram"
                >
                  @Dreyk_gg
                </a>
              </dd>
            </div>
            <div className="contact-row">
              <dt>{text.linkedin}</dt>
              <dd>
                <a
                  href="https://www.linkedin.com/in/vlad-lzk"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-contact-linkedin"
                >
                  https://www.linkedin.com/in/vlad-lzk
                </a>
              </dd>
            </div>
          </dl>
          <div className="contact-actions">
            <a
              href="https://wa.me/77762172905"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social contact-whatsapp"
              data-testid="link-contact-whatsapp"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {text.whatsappAction}
            </a>
            <a
              href="https://t.me/Dreyk_gg"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social contact-telegram"
              data-testid="link-contact-telegram-button"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {text.telegramAction}
            </a>
          </div>
        </div>
      </section>
      {sidebar}
    </main>
  );
}
