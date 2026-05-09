"use client";
import React, { useState } from "react";
import { products, productCategories, Product } from "@/data/catalog";
import { ProductCard } from "@/components/features/catalog/ProductCard";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter((p: Product) => p.category === activeCategory);

  return (
    <div className="flex flex-col pb-24">
      {/* Header */}
      <Section className="pt-8 sm:pt-12 pb-8 border-b border-gray-200">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Каталог металлопроката</h1>
      </Section>

      <Section containerClassName="flex flex-col md:flex-row gap-8 py-8">
        {/* Sidebar */}
        <aside className="md:w-64 flex-shrink-0">
           <div className="flex flex-col gap-1 sticky top-24">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">Категории</span>
              <button 
                onClick={() => setActiveCategory("all")}
                className={`px-3 py-2 rounded text-sm text-left transition-colors ${activeCategory === 'all' ? 'bg-gray-100 font-semibold text-gray-900' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                 Все позиции
              </button>
              {productCategories.map((cat: string) => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-2 rounded text-sm text-left transition-colors ${activeCategory === cat ? 'bg-gray-100 font-semibold text-gray-900' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                   {cat}
                </button>
              ))}
           </div>
        </aside>

        {/* List */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="text-sm text-gray-500">
             Найдено товаров: <span className="font-semibold text-gray-900">{filteredProducts.length}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-20 text-center border border-gray-200 rounded-lg bg-gray-50">
               <h3 className="text-lg text-gray-600 mb-4">В этой категории пока пусто</h3>
               <Button variant="secondary" onClick={() => setActiveCategory("all")}>Сбросить фильтр</Button>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
