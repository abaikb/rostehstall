"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/data/navigation";
import { CONTACTS } from "@/lib/constants";

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 mt-24 pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-24 border-b border-gray-100 pb-16">
          
          {/* Brand Profile */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image 
                src="/images/logo.png" 
                alt="Ростехсталь" 
                width={200} 
                height={52} 
                className="h-10 w-auto object-contain" 
              />
            </Link>
            <p className="text-[15px] text-gray-500 leading-relaxed font-medium max-w-sm">
              Интегрированные решения для крупного бизнеса. Надежные поставки металлопроката высшего класса от заводов РФ и СНГ на строительные объекты Кыргызстана.
            </p>
            <div className="flex items-center gap-3 pt-2">
               {['Telegram', 'WhatsApp', 'Instagram'].map(social => (
                 <button key={social} className="px-4 py-2 bg-gray-50 border border-gray-200/60 rounded-full text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors">
                   {social}
                 </button>
               ))}
            </div>
          </div>

          {/* Navigation Matrix */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
            
            <div className="flex flex-col gap-6">
              <h4 className="font-bold text-gray-900 text-[13px] uppercase tracking-widest">Платформа</h4>
              <ul className="flex flex-col gap-4 text-[14px]">
                {navLinks.slice(0, 3).map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-gray-500 font-medium hover:text-brand-primary transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <h4 className="font-bold text-gray-900 text-[13px] uppercase tracking-widest">Сервисы</h4>
              <ul className="flex flex-col gap-4 text-[14px]">
                {navLinks.slice(3, 6).map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-gray-500 font-medium hover:text-brand-primary transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 col-span-2 md:col-span-1">
              <h4 className="font-bold text-gray-900 text-[13px] uppercase tracking-widest">Контакты</h4>
              <address className="not-italic text-[14px] text-gray-500 font-medium flex flex-col gap-4">
                <a href={`tel:${CONTACTS.phoneRaw}`} className="text-lg font-bold tracking-tight text-gray-900 hover:text-brand-primary transition-colors">{CONTACTS.phone}</a>
                <a href={`mailto:${CONTACTS.email}`} className="hover:text-brand-primary">{CONTACTS.email}</a>
                <span className="leading-snug">{CONTACTS.address}</span>
              </address>
            </div>

          </div>
        </div>

        {/* Deep Bottom Layer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[13px] font-medium text-gray-400">
          <p>© {new Date().getFullYear()} ОсОО «Ростехсталь». Все права защищены и охраняются законом.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-gray-600 transition-colors cursor-pointer">Политика конфиденциальности</span>
            <span className="hover:text-gray-600 transition-colors cursor-pointer px-3 py-1 bg-gray-50 rounded text-gray-500 tracking-widest uppercase text-[10px]">ISO 9001:2015</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
