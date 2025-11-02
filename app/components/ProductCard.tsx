import React from "react";
import Image from "next/image";
import { Product } from "@/lib/data";

interface ProductCardProps {
  product : Product;
}

 const ProductCard:React.FC<ProductCardProps> = ({ product }: ProductCardProps) => {
  return (
    <div className="p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition-transform hover:-translate-y-1">
      <Image
        src={product.image}
        alt={product.name}
        width={400}
        height={250}
        className="rounded-lg mb-4 object-cover"
      />
      <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-3">{product.description}</p>
      <div className="flex flex-wrap gap-3 text-sm text-gray-700">
        <span className="bg-gray-100 px-3 py-1 rounded-md">Type: {product.type}</span>
        <span className="bg-gray-100 px-3 py-1 rounded-md">Grade: {product.grade}</span>
        <span className="bg-gray-100 px-3 py-1 rounded-md">Size: {product.size}</span>
      </div>
    </div>
  );
}
export default ProductCard;
