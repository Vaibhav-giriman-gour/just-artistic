import { useState, useEffect } from "react";

export interface Product {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    category: 'watercolor' | 'acrylic' | 'charcoal';
}

const mockProducts: Product[] = [
    { id: '1', name: "Pastel Dream Set", price: 145.50, imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f", category: "watercolor" },
    { id: '2', name: "Ocean Mist Acrylic", price: 200.00, imageUrl: "https://images.unsplash.com/photo-1541963463532-d68292c34b19", category: "acrylic" },
    { id: '3', name: "Midnight Charcoal", price: 180.00, imageUrl: "https://images.unsplash.com/photo-1547891299-1738a4c14778", category: "charcoal" },
];

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return { products, loading };
};