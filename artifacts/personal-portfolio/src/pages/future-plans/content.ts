import type { PortfolioLanguage } from "@/lib/portfolio-language";

export const futureContent: Record<PortfolioLanguage, { title: string; goals: string[] }> = {
  ru: {
    title: "Планы на будущее",
    goals: ["Закончить университет.", "Поступить в магистратуру.", "Получить оффер на первую работу.", "Начать зарабатывать много денег."],
  },
  en: {
    title: "Future plans",
    goals: ["Finish university.", "Get into a master's program.", "Receive an offer for my first job.", "Start earning a lot of money."],
  },
  kk: {
    title: "Болашақ жоспарлар",
    goals: ["Университетті аяқтау.", "Магистратураға түсу.", "Алғашқы жұмысқа ұсыныс алу.", "Көп ақша таба бастау."],
  },
};
