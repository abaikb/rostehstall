export interface Product {
  id: number;
  name: string;
  category: string;
  isNew: boolean;
  price: string;
  slug: string;
  image?: string;
}

export const products: Product[] = [
  { id: 1, name: "Труба профильная 40х40х2 мм", category: "Трубный прокат", isNew: true, price: "68 500", slug: "truba-profilnaya-40x40x2" },
  { id: 2, name: "Арматура А500С 12 мм", category: "Сортовой прокат", isNew: true, price: "64 200", slug: "armatura-a500s-12mm" },
  { id: 3, name: "Лист г/к 3 мм Ст3", category: "Листовой прокат", isNew: false, price: "72 000", slug: "list-gk-3mm-st3" },
  { id: 4, name: "Уголок стальной 50х50х5 мм", category: "Фасонный прокат", isNew: false, price: "69 000", slug: "ugolok-stalnoy-50x50x5" },
  { id: 5, name: "Труба профильная 60х40х3 мм", category: "Трубный прокат", isNew: false, price: "68 500", slug: "truba-profilnaya-60x40x3" },
  { id: 6, name: "Швеллер 10П", category: "Фасонный прокат", isNew: true, price: "75 400", slug: "shveller-10p" },
];

export const productCategories = [
  "Трубы", 
  "Листы", 
  "Арматура", 
  "Уголки", 
  "Швеллеры", 
  "Медь"
];
