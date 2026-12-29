import blazer from "@/assets/blazer.webp";
import dress from "@/assets/dress.webp";
import jeans from "@/assets/jeans.webp";
import skirt from "@/assets/skirt.webp";
import sweater from "@/assets/sweater.webp";
import trench from "@/assets/trench.webp";

export const WHATSAPP_NUMBER = "31657659906";

export const categories = [
  { id: "dresses", label: "Платья" },
  { id: "outerwear", label: "Верхняя одежда" },
  { id: "trousers", label: "Брюки" },
  { id: "skirts", label: "Юбки" },
  { id: "tops", label: "Свитеры и жакеты" },
  { id: "accessories", label: "Аксессуары" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  image: string;
  alt: string;
  /** One line shown on the card. */
  summary: string;
  /** Full text shown in the product window. */
  description: string;
  details: string[];
};

export const products: Product[] = [
  {
    id: "dress",
    name: "Сатиновое платье",
    category: "dresses",
    price: 2490,
    image: dress,
    alt: "Изумрудное сатиновое платье миди на тонких бретелях",
    summary: "Изумрудное миди на тонких бретелях с мягким блеском.",
    description:
      "Струящееся платье-комбинация глубокого изумрудного цвета. Гладкий сатин красиво переливается на свету и мягко повторяет силуэт, а длина миди делает образ элегантным. Наденьте с босоножками на вечер или с объёмным жакетом и кедами на каждый день.",
    details: ["Длина миди", "Тонкие бретели", "Мягкий вырез-качель", "Цвет: изумрудный"],
  },
  {
    id: "sweater",
    name: "Свитер с косами",
    category: "tops",
    price: 1690,
    image: sweater,
    alt: "Объёмный красный свитер крупной вязки с косами",
    summary: "Объёмный красный свитер крупной вязки — тёплый и уютный.",
    description:
      "Яркий свитер свободного кроя с крупными рельефными косами. Мягкая объёмная вязка согревает в прохладные дни, а насыщенный красный цвет освежает любой базовый гардероб. Хорошо сочетается со светлыми брюками, джинсами и юбкой плиссе.",
    details: ["Свободный крой", "Крупная вязка с косами", "Круглый вырез", "Цвет: красный"],
  },
  {
    id: "trench",
    name: "Тренч оверсайз",
    category: "outerwear",
    price: 3990,
    image: trench,
    alt: "Песочный тренч свободного кроя с поясом",
    summary: "Классический песочный тренч свободного кроя с поясом.",
    description:
      "Вещь, которая не выходит из моды: двубортный тренч песочного оттенка в свободном силуэте. Пояс подчёркивает талию, а длина ниже колена защищает от ветра. Носите нараспашку поверх свитера или запахнув на пояс — подойдёт и к платью, и к джинсам.",
    details: ["Силуэт оверсайз", "Двубортная застёжка", "Пояс в комплекте", "Цвет: песочный"],
  },
  {
    id: "jeans",
    name: "Широкие джинсы",
    category: "trousers",
    price: 1890,
    image: jeans,
    alt: "Тёмно-синие широкие джинсы с высокой посадкой",
    summary: "Тёмно-синие джинсы с высокой посадкой и широкой штаниной.",
    description:
      "Джинсы свободного кроя, которые визуально вытягивают силуэт. Высокая посадка подчёркивает талию, а широкая штанина от бедра даёт свободу движений. Тёмно-синий деним легко сочетается с белой футболкой, свитером или жакетом.",
    details: ["Высокая посадка", "Широкая штанина", "Плотный деним", "Цвет: тёмно-синий"],
  },
  {
    id: "skirt",
    name: "Юбка плиссе",
    category: "skirts",
    price: 1490,
    image: skirt,
    alt: "Шоколадная плиссированная юбка миди",
    summary: "Шоколадная плиссированная миди, лёгкая в движении.",
    description:
      "Юбка миди с мелкой плиссировкой тёплого шоколадного оттенка. Складки красиво раскрываются при ходьбе и держат форму в течение дня. Универсальная вещь: с облегающим топом получится женственный образ, со свитером и ботинками — уютный осенний.",
    details: ["Длина миди", "Мелкая плиссировка", "Посадка на талии", "Цвет: шоколадный"],
  },
  {
    id: "blazer",
    name: "Двубортный жакет",
    category: "tops",
    price: 2990,
    image: blazer,
    alt: "Ярко-синий двубортный жакет",
    summary: "Ярко-синий жакет с чёткой линией плеч — акцент образа.",
    description:
      "Двубортный жакет насыщенного синего цвета, который собирает любой образ. Чёткая линия плеч и приталенный силуэт смотрятся строго, а яркий оттенок добавляет характера. Носите с белой футболкой и джинсами или с брюками в офис.",
    details: ["Двубортная застёжка", "Структурные плечи", "Лацканы", "Цвет: ярко-синий"],
  },
];

/** "2 490 ₴" with non-breaking spaces, same on server and in the browser. */
export function formatPrice(price: number): string {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0₴`;
}

export function orderLink(product: Pick<Product, "name" | "price">): string {
  const text = `Здравствуйте! Хочу заказать: ${product.name}, ${formatPrice(product.price)}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function normalize(text: string): string {
  return text.toLowerCase().replaceAll("ё", "е").trim();
}

/** Keeps products in the category (any when undefined) whose name contains every word of the query; "ё" and "е" match each other. */
export function filterProducts(
  list: Product[],
  query: string,
  category: string | undefined,
): Product[] {
  const words = normalize(query).split(/\s+/);
  return list.filter((p) => {
    const name = normalize(p.name);
    return (
      (category === undefined || p.category === category) &&
      words.every((word) => name.includes(word))
    );
  });
}
