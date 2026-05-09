"use client";
import React from "react";
import { CONTACTS } from "@/lib/constants";
import { Section } from "@/components/ui/Section";

export default function ContactsPage() {
  const contactList = [
    { title: "Телефоны (Отдел продаж)", value: CONTACTS.phone },
    { title: "Складской комплекс", value: CONTACTS.address },
    { title: "Режим работы базы", value: CONTACTS.workHours },
    { title: "Электронная почта", value: CONTACTS.email }
  ];

  return (
    <div className="flex flex-col pb-24">
      {/* Header */}
      <Section className="py-12 border-b border-gray-200">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Наши контакты</h1>
        <p className="text-lg text-gray-600 max-w-2xl">
          Свяжитесь с нами для оптовых закупок или консультации по ассортименту.
        </p>
      </Section>

      <Section className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Details list */}
          <div className="flex flex-col">
            <dl className="divide-y divide-gray-200 border-t border-b border-gray-200">
              {contactList.map((c, i) => (
                <div key={i} className="py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center">
                   <dt className="text-sm font-medium text-gray-500">{c.title}</dt>
                   <dd className="text-base font-semibold text-gray-900 mt-1 sm:mt-0">{c.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Minimal Map Box */}
          <div className="bg-gray-100 rounded-lg h-64 md:h-auto border border-gray-200 flex items-center justify-center p-6 text-center">
             <div>
                <span className="text-2xl block mb-2">🏢</span>
                <span className="text-gray-600 font-medium">{CONTACTS.address}</span>
             </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
