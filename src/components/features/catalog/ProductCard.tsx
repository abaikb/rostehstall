"use client";
import React from "react";
import Link from "next/link";
import { Product } from "@/data/catalog";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const ProductCard = ({ product }: { product: Product }) => {
  return (
    <Card hoverable className="flex flex-col group h-full">
      <Link href={`/catalog/${product.slug}`} className="flex flex-col h-full p-5">
        <div className="mb-4">
          <Badge variant="secondary" className="mb-3">{product.category}</Badge>
          <h3 className="text-lg font-semibold text-gray-900 leading-tight group-hover:text-brand-primary transition-colors">
            {product.name}
          </h3>
        </div>
        
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500">Цена</span>
            <span className="font-semibold text-gray-900">{product.price} с/т</span>
          </div>
          <span className="text-brand-primary text-sm font-medium">Подробнее →</span>
        </div>
      </Link>
    </Card>
  );
};
