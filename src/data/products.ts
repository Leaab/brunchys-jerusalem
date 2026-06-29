export type ProductCategory = "Sucré" | "Salé" | "Mixte";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  description: string;
  image: string;
}

export const products: Product[] = [
  {
    id: "brunch-pour-1",
    name: "Brunch pour 1",
    price: 80,
    category: "Sucré",
    description:
      "Pain au chocolat + croissant, crêpes, yaourt + granola, cookies, gaufres liégeoises, toppings.",
    image: "/images/brunch-for-one.jpg",
  },
  {
    id: "box-gourmande",
    name: "Box Gourmande",
    price: 150,
    category: "Sucré",
    description:
      "Gaufres liégeoises, gaufres de foire, crêpes, pancakes, jus d'orange, toppings, fruits de saison.",
    image: "/images/box-gourmande.jpg",
  },
  {
    id: "box-de-luxe",
    name: "Box de Luxe",
    price: 180,
    category: "Sucré",
    description:
      "Viennoiseries, muffin, bol de pancakes, tiramisu, yaourt + granola, mousse au chocolat, Actimel, jus de fruit, chouquettes, gaufres liégeoises, cookies, tigrés ou marbrés, crêpes, toppings.",
    image: "/images/box-luxe.jpg",
  },
  {
    id: "box-salee",
    name: "Box salée",
    price: 260,
    category: "Salé",
    description:
      "Pains spéciaux, viennoiseries, wraps saumon, salade composée, fromages et fruits secs, tomates mozzarella, shakshouka, dips, tomates séchées, beurre, confiture.",
    image: "/images/box-salee.jpg",
  },
  {
    id: "box-sucree-salee",
    name: "Box sucrée-salée",
    price: 280,
    category: "Mixte",
    description:
      "Viennoiseries, gâteau au fromage, quiche aux légumes, pains spéciaux + beurre & confiture, jus de fruits, brioche perdue, salade fraîche, dips, tomates séchées, tapenade.",
    image: "/images/box-sucree-salee.jpg",
  },
  {
    id: "cheese-board",
    name: "Cheese Board",
    price: 360,
    category: "Salé",
    description:
      "Plateau de fromages pour 4 à 6 personnes : camembert, brie, chèvre, cheddar, mozzarella, assortis aux fruits et légumes de saison.",
    image: "/images/cheese-board.jpg",
  },
  {
    id: "cookie-a-partager",
    name: "Cookie à partager",
    price: 130,
    category: "Sucré",
    description: "Grand cookie gourmand à partager.",
    image: "/images/cookie-a-partager.jpg",
  },
  {
    id: "gaufres-liegeoises",
    name: "Gaufres liégeoises",
    price: 8,
    category: "Sucré",
    description: "Par sachets de 5 ou 10.",
    image: "/images/gaufres-liegeoises.jpg",
  },
];

export type CategoryFilter = "Tous" | ProductCategory;

export const categoryFilters: CategoryFilter[] = [
  "Tous",
  "Sucré",
  "Salé",
  "Mixte",
];
