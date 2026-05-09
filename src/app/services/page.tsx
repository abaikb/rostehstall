"use client";
import React from "react";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";

export default function ServicesPage() {
  const services = [
    {
      title: "Газовая и плазменная резка",
      desc: "Точный раскрой металла по чертежам. Толщина реза до 100 мм.",
      features: ["Резка листа", "Раскрой труб", "Деталировка"]
    },
    {
      title: "Рубка гильотиной",
      desc: "Быстрая рубка листового проката без термического воздействия.",
      features: ["Высокая скорость", "Ровный край", "До 20 мм толщины"]
    },
    {
      title: "Антикоррозийная обработка",
      desc: "Покрытие грунтом и специальными составами перед отгрузкой на объект.",
      features: ["Грунтовка", "Покраска", "Долговечность"] // Removed \"]
    }
  ];

  return (
    <div className="flex flex-col pb-24">
      <Section className="py-12 border-b border-gray-200">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Услуги металлообработки</h1>
        <p className="text-lg text-gray-600 max-w-2xl">
          Полный цикл подготовки металлопроката перед доставкой на объект. Экономия времени и ресурсов.
        </p>
      </Section>

      <Section className="py-12">
        <div className="flex flex-col divide-y divide-gray-200 border-t border-b border-gray-200">
          {services.map((s, idx) => (
            <div key={idx} className="py-8 flex flex-col md:flex-row gap-6 md:gap-12 justify-between">
               <div className="flex flex-col md:w-2/3">
                 <h2 className="text-xl font-bold text-gray-900 mb-2">{s.title}</h2>
                 <p className="text-gray-600">{s.desc}</p>
               </div>
               <div className="flex gap-2 flex-wrap items-start md:w-1/3 md:justify-end shrink-0">
                  {s.features.map(f => (
                    <Badge key={f} variant="secondary">{f}</Badge>
                  ))}
               </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
