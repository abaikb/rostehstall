"use client";
import React from "react";
import { companyStats, companyPrinciples } from "@/data/company";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export default function AboutPage() {
  return (
    <div className="flex flex-col pb-24">
      {/* Header */}
      <Section className="py-12 border-b border-gray-200">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">О компании</h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          «Ростехсталь» — ведущий поставщик металлопроката в Кыргызстане. Мы обеспечиваем бесперебойные поставки для ключевых строительных и промышленных объектов страны.
        </p>
      </Section>

      {/* Stats */}
      <Section className="py-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-b border-gray-200">
         {companyStats.map((stat, idx) => (
            <div key={idx} className="flex flex-col">
               <div className="text-3xl font-bold text-brand-primary mb-1">{stat.v}</div>
               <div className="text-sm font-semibold text-gray-900">{stat.l}</div>
               <div className="text-sm text-gray-500 mt-1">{stat.d}</div>
            </div>
         ))}
      </Section>

      {/* Principles */}
      <Section className="py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Наши принципы</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {companyPrinciples.map((p, i) => (
            <Card key={i} className="p-6">
               <h4 className="text-base font-semibold text-gray-900 mb-2">{p.title}</h4>
               <p className="text-gray-600 text-sm">{p.desc}</p>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
