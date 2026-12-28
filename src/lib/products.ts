import blazer from "@/assets/blazer.webp";
import dress from "@/assets/dress.webp";
import jeans from "@/assets/jeans.webp";
import skirt from "@/assets/skirt.webp";
import sweater from "@/assets/sweater.webp";
import trench from "@/assets/trench.webp";

export interface Product {
  id: string;
  name: string;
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
    price: 2490,
    image: dress,
    alt: "Изумрудное сатиновое платье миди на тонких бретелях",
    tone: "bg-tone-pink",
  },
  {
    id: "sweater",
    name: "Свитер с косами",
    price: 1690,
    image: sweater,
    alt: "Объёмный красный свитер крупной вязки с косами",
    tone: "bg-tone-blue",
  },
  {
    id: "trench",
    name: "Тренч оверсайз",
    price: 3990,
    image: trench,
    alt: "Песочный тренч свободного кроя с поясом",
    tone: "bg-tone-lilac",
  },
  {
    id: "jeans",
    name: "Широкие джинсы",
    price: 1890,
    image: jeans,
    alt: "Тёмно-синие широкие джинсы с высокой посадкой",
    tone: "bg-tone-butter",
  },
  {
    id: "skirt",
    name: "Юбка плиссе",
    price: 1490,
    image: skirt,
    alt: "Шоколадная плиссированная юбка миди",
    tone: "bg-tone-pistachio",
  },
  {
    id: "blazer",
    name: "Двубортный жакет",
    price: 2990,
    image: blazer,
    alt: "Ярко-синий двубортный жакет",
    tone: "bg-tone-apricot",
  },
];
