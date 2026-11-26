import heroArt from "./assets/hero.jpg";
import coverNeon from "./assets/cover-neon.jpg";
import coverEmber from "./assets/cover-ember.jpg";
import coverStar from "./assets/cover-star.jpg";
import coverVoid from "./assets/cover-void.jpg";
import coverOutpost from "./assets/cover-outpost.jpg";
import coverChrono from "./assets/cover-chrono.jpg";

export const heroArtUrl: string = heroArt;

export type Platform = "PC" | "PS5" | "Xbox" | "Switch";

export interface Game {
  id: string;
  title: string;
  cover: string;
  platforms: Platform[];
  genre: string;
  price: number;
  oldPrice?: number;
  badge?: "Хит" | "Новинка" | "Предзаказ" | "−70%";
  release?: string;
}

export const GAMES: Game[] = [
  { id: "neon-protocol", title: "Neon Protocol", cover: coverNeon, platforms: ["PC", "PS5", "Xbox"], genre: "Экшен", price: 1499, oldPrice: 4999, badge: "−70%" },
  { id: "ember-falls", title: "Ember Falls", cover: coverEmber, platforms: ["PC", "PS5"], genre: "RPG", price: 2799, oldPrice: 3499, badge: "Хит" },
  { id: "stardrift", title: "Stardrift Odyssey", cover: coverStar, platforms: ["PC", "PS5", "Xbox"], genre: "Приключения", price: 1199, oldPrice: 1999, badge: "−70%" },
  { id: "void-hunters", title: "Void Hunters", cover: coverVoid, platforms: ["PC", "Xbox"], genre: "Хоррор", price: 899, oldPrice: 1799 },
  { id: "last-outpost", title: "Last Outpost", cover: coverOutpost, platforms: ["PC", "PS5", "Xbox"], genre: "Выживание", price: 1699, oldPrice: 2499, badge: "Хит" },
  { id: "chrono-rift", title: "Chrono Rift", cover: coverChrono, platforms: ["PC"], genre: "Стратегия", price: 999, oldPrice: 1999, badge: "Новинка" },
  { id: "neon-protocol-2", title: "Neon Protocol II", cover: coverNeon, platforms: ["PC", "PS5"], genre: "Экшен", price: 3999, release: "12.12.2026", badge: "Предзаказ" },
  { id: "ember-2", title: "Ember Falls II", cover: coverEmber, platforms: ["PC", "PS5", "Xbox"], genre: "RPG", price: 4299, release: "25.12.2026", badge: "Предзаказ" },
];

export const TABS = [
  { id: "new", label: "Новинки", gameIds: ["chrono-rift", "void-hunters", "neon-protocol", "last-outpost", "stardrift", "ember-falls", "neon-protocol-2", "ember-2"] },
  { id: "top", label: "Лидеры продаж", gameIds: ["ember-falls", "neon-protocol", "last-outpost", "stardrift", "void-hunters", "chrono-rift", "neon-protocol-2", "ember-2"] },
  { id: "preorder", label: "Предзаказы", gameIds: ["neon-protocol-2", "ember-2"] },
] as const;

export const CATEGORIES = ["Все", "Экшен", "RPG", "Стратегия", "Хоррор", "Выживание", "Приключения", "Инди", "Гонки", "Симуляторы"];

export const GIFT_CARDS = [
  { brand: "Steam", nominal: "от 300 ₽", tint: "from-[#1b2838] to-[#101820]" },
  { brand: "Xbox", nominal: "от 500 ₽", tint: "from-[#15351c] to-[#0c1f11]" },
  { brand: "PlayStation", nominal: "от 500 ₽", tint: "from-[#1c2340] to-[#11152b]" },
  { brand: "Nintendo", nominal: "от 1 000 ₽", tint: "from-[#3a1520] to-[#200b12]" },
];

export const PUBLISHERS = ["Capcom", "Bandai Namco", "Paradox Interactive", "Deep Silver", "Team17", "Curve Digital", "1C", "Take-Two", "Ubisoft", "Codemasters", "Iceberg Interactive", "Nordic Games"];

export const BLOG_POSTS = [
  {
    tag: "Гайды",
    date: "24 ноя 2026",
    title: "Как активировать ключ Steam из России: пошаговая инструкция",
    excerpt: "Разбираемся, куда вводить ключ, что делать с региональными ограничениями и как не попасть на ошибку активации.",
  },
  {
    tag: "Подборки",
    date: "20 ноя 2026",
    title: "10 игр с осенними скидками, в которые стоит сыграть до Нового года",
    excerpt: "От сурового выживания до уютных стратегий — выбрали десятку, где скидки сейчас максимальные.",
  },
  {
    tag: "Новости",
    date: "18 ноя 2026",
    title: "Предзаказ Neon Protocol II открыт: бонусы и дата релиза",
    excerpt: "Сиквел открывает предзаказы: рассказываем, что входит в издания и какие бонусы дают за раннюю покупку.",
  },
];

export const NAV = [
  { label: "Каталог", href: "#catalog" },
  { label: "Новинки", href: "#showcase" },
  { label: "Предзаказы", href: "#showcase" },
  { label: "Подарочные карты", href: "#giftcards" },
  { label: "Блог", href: "#blog" },
];

export const STORE = {
  name: "Disketa",
  tagline: "магазин игр",
  phone: "+7 (800) 555-35-35",
  email: "help@disketa.example",
  schedule: "Поддержка 24/7",
};
