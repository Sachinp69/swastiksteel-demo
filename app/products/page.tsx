"use client";

import { useState } from "react";
import { products } from "@/lib/data";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const [filters, setFilters] = useState({ type: "", grade: "", size: "" });

  const filteredProducts = products.filter((p) => {
    return (
      (filters.type === "" || p.type === filters.type) &&
      (filters.grade === "" || p.grade === filters.grade) &&
      (filters.size === "" || p.size === filters.size)
    );
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <main className="min-h-screen pt-28 px-6 md:px-16 bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Our Products
      </h1>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-6 mb-10">
        <select
          name="type"
          onChange={handleChange}
          value={filters.type}
          className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-slate-800 shadow-sm"
        >
          <option value="">All Types</option>
          <option value="Rod">Rod</option>
          <option value="Coil">Coil</option>
          <option value="Sheet">Sheet</option>
          <option value="Pipe">Pipe</option>
        </select>

        <select
          name="grade"
          onChange={handleChange}
          value={filters.grade}
          className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-slate-800 shadow-sm"
        >
          <option value="">All Grades</option>
          <option value="A500">A500</option>
          <option value="B200">B200</option>
          <option value="C300">C300</option>
          <option value="D400">D400</option>
        </select>

        <select
          name="size"
          onChange={handleChange}
          value={filters.size}
          className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-slate-800 shadow-sm"
        >
          <option value="">All Sizes</option>
          <option value="10mm">10mm</option>
          <option value="2mm">2mm</option>
          <option value="5mm">5mm</option>
          <option value="20mm">20mm</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)
        ) : (
          <p className="text-gray-500 text-center col-span-full">
            No products match your filters 😕
          </p>
        )}
      </div>
    </main>
  );
}
