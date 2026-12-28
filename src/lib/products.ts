import blazer from "@/assets/blazer.webp";
import dress from "@/assets/dress.webp";
import jeans from "@/assets/jeans.webp";
import skirt from "@/assets/skirt.webp";
import sweater from "@/assets/sweater.webp";
import trench from "@/assets/trench.webp";

export const categories = [
  { id: "dresses", label: "Платья" },
  { id: "outerwear", label: "Верхняя одежда" },
  { id: "trousers", label: "Брюки" },
  { id: "skirts", label: "Юбки" },
  { id: "tops", label: "Свитеры и жакеты" },
  { id: "accessories", label: "Аксессуары" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  image: string;
  alt: string;
  /** Matches the photo's backdrop, so the photo and caption read as one block. */
  tone: string;
}

export const products: Product[] = [
  {
    id: "dress",
    name: "Сатиновое платье",
    category: "dresses",
    price: 2490,
    image: dress,
    alt: "Изумрудное сатиновое платье миди на тонких бретелях",
    tone: "bg-tone-pink",
  },
  {
    id: "sweater",
    name: "Свитер с косами",
    category: "tops",
    price: 1690,
    image: sweater,
    alt: "Объёмный красный свитер крупной вязки с косами",
    tone: "bg-tone-blue",
  },
  {
    id: "trench",
    name: "Тренч оверсайз",
    category: "outerwear",
    price: 3990,
    image: trench,
    alt: "Песочный тренч свободного кроя с поясом",
    tone: "bg-tone-lilac",
  },
  {
    id: "jeans",
    name: "Широкие джинсы",
    category: "trousers",
    price: 1890,
    image: jeans,
    alt: "Тёмно-синие широкие джинсы с высокой посадкой",
    tone: "bg-tone-butter",
  },
  {
    id: "skirt",
    name: "Юбка плиссе",
    category: "skirts",
    price: 1490,
    image: skirt,
    alt: "Шоколадная плиссированная юбка миди",
    tone: "bg-tone-pistachio",
  },
  {
    id: "blazer",
    name: "Двубортный жакет",
    category: "tops",
    price: 2990,
    image: blazer,
    alt: "Ярко-синий двубортный жакет",
    tone: "bg-tone-apricot",
  },
];
