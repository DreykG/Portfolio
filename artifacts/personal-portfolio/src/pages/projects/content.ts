import type { PortfolioLanguage } from "@/lib/portfolio-language";

export type Project = { id: "spy" | "drop"; title: string; description: string; action: string; externalUrl?: string; imageAlt: string };

const content: Record<PortfolioLanguage, Project[]> = {
  ru: [
    {
      id: "spy",
      title: "SpyGame",
      description: "Веселая и интересная игра для компании друзей. Каждый из участников может быть гражданским, а может быть шпионом. Цель гражданина - описать загаданное слово такими словами, чтобы шпион не догадался о чем идет речь, а другие граждане, поняли, что вам можно доверять. Цель шпиона - угадать секретное слово по словам других и не выдать себя.",
      action: "Открыть проект",
      externalUrl: "https://dreykg.github.io/spy-game/",
      imageAlt: "Карты и игроки за столом во время настольной игры",
    },
    {
      id: "drop",
      title: "KBTU-DROP",
      description: "Любишь рисковать, выбивать дорогие скины и делать додеп в случае проигрыша? Тогда тебе на этот сайт. Проект представляет из себя торговую площадку для покупки и продажы скинов из игры CS:GO 2, а также возможности октрывать кейсы и обмениваться скинами с другими людьми. Был бы спонсор, можно было бы запустить проект в интернете.",
      action: "Работает только локально",
      imageAlt: "Неоновый игровой кейс и коллекция предметов",
    },
  ],
  en: [
    {
      id: "spy",
      title: "SpyGame",
      description: "A fun and engaging game for a group of friends. Each player can be a civilian or a spy. A civilian's goal is to describe the secret word in a way that keeps the spy from guessing it while helping the other civilians know they can trust you. The spy's goal is to work out the secret word from everyone else's clues without giving themselves away.",
      action: "Open project",
      externalUrl: "https://dreykg.github.io/spy-game/",
      imageAlt: "Cards and players gathered around a table for a party game",
    },
    {
      id: "drop",
      title: "KBTU-DROP",
      description: "Like taking risks, winning valuable skins, and doubling down after a loss? This site was made for that. The project is a marketplace for buying and selling CS:GO 2 skins, with options to open cases and trade skins with other people. With a sponsor, it could have been launched online.",
      action: "Runs locally only",
      imageAlt: "A neon-lit game case surrounded by collectible items",
    },
  ],
  kk: [
    {
      id: "spy",
      title: "SpyGame",
      description: "Достар ортасында ойнауға арналған көңілді әрі қызықты ойын. Әр ойыншы бейбіт тұрғын немесе тыңшы бола алады. Бейбіт тұрғынның мақсаты — жасырын сөзді тыңшы таппайтындай сипаттап, басқа тұрғындарға сенуге болатынын білдіру. Тыңшының мақсаты — өзгелердің сөздерінен құпия сөзді тауып, өзін білдірмеу.",
      action: "Жобаны ашу",
      externalUrl: "https://dreykg.github.io/spy-game/",
      imageAlt: "Үстел ойынын ойнап отырған адамдар мен карталар",
    },
    {
      id: "drop",
      title: "KBTU-DROP",
      description: "Тәуекелге барып, қымбат скиндерді ұтып алып, жеңілгенде додеп жасағанды ұнатасың ба? Онда бұл сайт саған арналған. Жоба CS:GO 2 ойынының скиндерін сатып алуға және сатуға, кейстер ашуға әрі басқа адамдармен скин алмасуға арналған сауда алаңы. Демеуші болса, жобаны интернетте іске қосуға болар еді.",
      action: "Тек жергілікті түрде жұмыс істейді",
      imageAlt: "Жарық шашқан ойын кейсі мен цифрлық заттар топтамасы",
    },
  ],
};

export const projectContent = content;
export const projectLabels: Record<PortfolioLanguage, { intro: string; close: string; dialog: string }> = {
  en: { intro: "Two ideas I brought to life.", close: "Close project details", dialog: "Project details" },
  ru: { intro: "Две идеи, которые я воплотил в жизнь.", close: "Закрыть описание проекта", dialog: "Описание проекта" },
  kk: { intro: "Жүзеге асырған екі идеям.", close: "Жоба сипаттамасын жабу", dialog: "Жоба сипаттамасы" },
};
