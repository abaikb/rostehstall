"use client";
import React from "react";
import { Section } from "@/components/ui/Section";
import { MetalCalculator } from "@/components/calculator/MetalCalculator";

export default function CalculatorPage() {
  return (
    <div className="flex flex-col pb-32">
      {/* Modern Hero for Calculator */}
      <Section className="pt-16 sm:pt-28 pb-12">
        <div className="flex flex-col gap-4 max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">
            Калькулятор
          </h1>
        </div>
      </Section>

      <Section>
        {/* Metal Calculator is now wrapped natively inside the updated sleek MetalCalculator internal components */}
        <div className="bg-white border border-gray-100 rounded-[32px] sm:rounded-[48px] p-4 sm:p-6 lg:p-10 shadow-sm">
          <MetalCalculator />
        </div>
      </Section>
    </div>
  );
}
