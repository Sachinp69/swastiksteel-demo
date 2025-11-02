export interface Product {
  id: number;
  name: string;
  image: string;
  type: string;
  grade: string;
  size: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Steel Rod A500",
    image: "/images/prod1.jpg",
    type: "Rod",
    grade: "A500",
    size: "10mm",
    description: "High-strength steel rod ideal for construction frameworks.",
  },
  {
    id: 2,
    name: "Steel Coil B200",
    image: "/images/prod2.jpg",
    type: "Coil",
    grade: "B200",
    size: "2mm",
    description: "Durable coil suitable for automotive and fabrication use.",
  },
  {
    id: 3,
    name: "Steel Sheet C300",
    image: "/images/prod3.jpg",
    type: "Sheet",
    grade: "C300",
    size: "5mm",
    description: "Corrosion-resistant sheet for industrial use.",
  },
  {
    id: 4,
    name: "Alloy Steel Pipe D400",
    image: "/images/prod2.jpg",
    type: "Pipe",
    grade: "D400",
    size: "20mm",
    description: "Seamless alloy pipe designed for high-pressure environments.",
  },
];
