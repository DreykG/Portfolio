import type { PortfolioLanguage } from "@/lib/portfolio-language";

export type { PortfolioLanguage } from "@/lib/portfolio-language";

export type Course = {
  title: string;
  instructor: string;
  description: string;
  image?: string;
};

const imageFiles = import.meta.glob("./images/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const courseImageNames = [
  "devops.png",
  "webdev.png",
  "3d.png",
  "networks.png",
  "bd.png",
  "soft.png",
  "cyber.png",
  "oop.png",
  "bis.png",
  "algos.png",
];

const withImages = (list: Course[]): Course[] =>
  list.map((course, i) => ({
    ...course,
    image: imageFiles[`./images/${courseImageNames[i]}`],
  }));

const en: Course[] = [
  {
    title: "DevOps12345",
    instructor: "Roman Savoskin",
    description:
      "An introduction to practices that connect software development with IT operations.",
  },
  {
    title: "Web Development",
    instructor: "Aibek Kuralbayev",
    description:
      "An introduction to building websites and applications for the web.",
  },
  {
    title: "3D Modeling",
    instructor: "Aitgul Zhumakan",
    description:
      "An introduction to creating and shaping three-dimensional digital models.",
  },
  {
    title: "IT Infrastructure and Computer Networks",
    instructor: "Temirlan Zhaksylykov",
    description:
      "An introduction to computer infrastructure and the networks that connect systems.",
  },
  {
    title: "Databases",
    instructor: "Assel Smayil",
    description:
      "An introduction to storing, organizing, and working with structured data.",
  },
  {
    title: "Software Engineering",
    instructor: "Aron Karatayev",
    description:
      "An introduction to the methods used to design and build software.",
  },
  {
    title: "Fundamentals of Cybersecurity",
    instructor: "Aaso Ziro",
    description:
      "An introduction to protecting information, devices, and computer systems.",
  },
  {
    title: "Object-Oriented Programming",
    instructor: "Muratgul Muratbekova",
    description:
      "An introduction to programming with objects, classes, and their relationships.",
  },
  {
    title: "Fundamentals of Information Systems",
    instructor: "Assel Smayil",
    description:
      "An introduction to the components and purpose of information systems.",
  },
  {
    title: "Algorithms and Data Structures",
    instructor: "Yerlan Kuzbakov",
    description:
      "An introduction to common algorithms and ways to organize data.",
  },
];

const ru: Course[] = [
  {
    title: "DevOps",
    instructor: "Савоськин Роман",
    description:
      "Знакомство с практиками, объединяющими разработку программного обеспечения и его эксплуатацию.",
  },
  {
    title: "Веб-разработка",
    instructor: "Куралбаев Айбек",
    description: "Знакомство с созданием сайтов и приложений для интернета.",
  },
  {
    title: "3D-моделирование",
    instructor: "Жумакан Айтгуль",
    description:
      "Знакомство с созданием и формированием трёхмерных цифровых моделей.",
  },
  {
    title: "ИТ-инфраструктура и компьютерные сети",
    instructor: "Жаксалыков Темирлан",
    description:
      "Знакомство с компьютерной инфраструктурой и сетями, соединяющими системы.",
  },
  {
    title: "Базы данных",
    instructor: "Смайыл Асель",
    description:
      "Знакомство с хранением, организацией и обработкой структурированных данных.",
  },
  {
    title: "Инженерия программного обеспечения",
    instructor: "Каратаев Арон",
    description:
      "Знакомство с методами проектирования и создания программного обеспечения.",
  },
  {
    title: "Основы Кибербезопасности",
    instructor: "Зиро Аасо",
    description:
      "Знакомство с защитой информации, устройств и компьютерных систем.",
  },
  {
    title: "Объектно Ориентированное Программирование",
    instructor: "Муратбекова Муратгуль",
    description:
      "Знакомство с программированием на основе объектов, классов и их взаимосвязей.",
  },
  {
    title: "Основы Информационных Систем",
    instructor: "Смайыл Асель",
    description:
      "Знакомство с компонентами и назначением информационных систем.",
  },
  {
    title: "Алгоритмы и структуры данных",
    instructor: "Кузбаков Ерлан",
    description:
      "Знакомство с распространёнными алгоритмами и способами организации данных.",
  },
];

const kk: Course[] = [
  {
    title: "DevOps",
    instructor: "Роман Савоськин",
    description:
      "Бағдарламалық жасақтаманы әзірлеу мен пайдалануды байланыстыратын тәжірибелермен танысу.",
  },
  {
    title: "Веб-әзірлеу",
    instructor: "Айбек Құралбаев",
    description:
      "Интернетке арналған сайттар мен қолданбаларды жасаумен танысу.",
  },
  {
    title: "3D модельдеу",
    instructor: "Айтгүл Жұмақан",
    description:
      "Үш өлшемді цифрлық модельдерді жасау және пішіндеумен танысу.",
  },
  {
    title: "IT инфрақұрылымы және компьютерлік желілер",
    instructor: "Темірлан Жақсылықов",
    description:
      "Компьютерлік инфрақұрылыммен және жүйелерді байланыстыратын желілермен танысу.",
  },
  {
    title: "Деректер қоры",
    instructor: "Әсел Смайыл",
    description:
      "Құрылымдалған деректерді сақтау, ұйымдастыру және өңдеумен танысу.",
  },
  {
    title: "Бағдарламалық жасақтама инженериясы",
    instructor: "Арон Қаратаев",
    description:
      "Бағдарламалық жасақтаманы жобалау және жасау әдістерімен танысу.",
  },
  {
    title: "Киберқауіпсіздік негіздері",
    instructor: "Аасо Зиро",
    description:
      "Ақпаратты, құрылғыларды және компьютерлік жүйелерді қорғаумен танысу.",
  },
  {
    title: "Объектіге бағытталған бағдарламалау",
    instructor: "Мұратгүл Мұратбекова",
    description:
      "Объектілерге, кластарға және олардың байланысына негізделген бағдарламалаумен танысу.",
  },
  {
    title: "Ақпараттық жүйелер негіздері",
    instructor: "Әсел Смайыл",
    description:
      "Ақпараттық жүйелердің құрамдас бөліктері мен мақсатымен танысу.",
  },
  {
    title: "Алгоритмдер және деректер құрылымы",
    instructor: "Ерлан Құзбақов",
    description:
      "Кең таралған алгоритмдермен және деректерді ұйымдастыру тәсілдерімен танысу.",
  },
];

export const courseContent: Record<PortfolioLanguage, Course[]> = {
  en: withImages(en),
  ru: withImages(ru),
  kk: withImages(kk),
};
export const coursePageTitle: Record<PortfolioLanguage, string> = {
  en: "Courses",
  ru: "Курсы",
  kk: "Пәндер",
};
export const coursePageIntro: Record<PortfolioLanguage, string> = {
  en: "The subjects shaping my studies in Information Systems.",
  ru: "Предметы, которые формируют моё обучение на направлении информационных систем.",
  kk: "Ақпараттық жүйелер бағытындағы оқуымды қалыптастыратын пәндер.",
};
export const courseInstructorLabel: Record<PortfolioLanguage, string> = {
  en: "Instructor",
  ru: "Преподаватель",
  kk: "Оқытушы",
};
