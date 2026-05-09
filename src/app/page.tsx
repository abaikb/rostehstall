"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { products, Product } from "@/data/catalog";
import { ProductCard } from "@/components/features/catalog/ProductCard";

const ArrowIcon = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
    <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
  </svg>
);

export default function HomePage() {
  return (
    <div className="flex flex-col gap-24 sm:gap-32 pb-32 font-sans selection:bg-brand-primary selection:text-white">
      
      {/* 🔴 Hero Section */}
      <Section className="pt-16 sm:pt-28">
        <div className="flex flex-col items-center text-center gap-6 md:max-w-5xl mx-auto">
          <Badge variant="secondary" className="mb-2 !rounded-full !px-4 !py-1 !text-[11px] !font-medium">
             🏭 Прямые поставки с заводов РФ и СНГ
          </Badge>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter text-gray-900 leading-[1.05]">
            Крупнейшая металлобаза <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-blue-400">по металлопрокату в Кыргызстане</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-500 mt-4 max-w-2xl font-medium leading-relaxed">
            Полный ассортимент чёрного и цветного металлопроката. Арматура, трубы, листы, уголки, швеллеры и балки — всегда в наличии на складе в Бишкеке.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Button asChild size="lg" className="!rounded-full px-8 shadow-sm hover:shadow-md transition-all">
              <Link href="/catalog" className="flex items-center">
                Перейти в каталог <ArrowIcon />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="!rounded-full px-8">
              <Link href="/calculator">Онлайн-калькулятор</Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* 🔴 Statistics Counter Row */}
      <Section>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: "15 000+", label: "Успешных поставок", desc: "За всё время работы компании" },
            { value: "1 200+", label: "Постоянных клиентов", desc: "Строительные компании и заводы" },
            { value: "10+", label: "Лет на рынке", desc: "Стабильная работа с 2014 года" },
            { value: "500+", label: "Позиций на складе", desc: "Всегда в наличии в Бишкеке" },
          ].map((stat, i) => (
            <div key={i} className="bg-gray-50 border border-gray-200/60 rounded-[28px] p-6 sm:p-8 flex flex-col gap-2">
              <span className="text-3xl sm:text-4xl font-bold tracking-tighter text-gray-900">{stat.value}</span>
              <span className="text-sm font-bold text-gray-900 tracking-tight">{stat.label}</span>
              <span className="text-[13px] text-gray-500 font-medium leading-snug">{stat.desc}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* 🔴 Features Grid (Apple-like Bento) */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 border border-gray-200/60 rounded-[32px] p-8 sm:p-10 flex flex-col gap-4">
             <div className="w-12 h-12 bg-white shadow-sm border border-gray-100 rounded-2xl flex items-center justify-center text-xl text-brand-primary mb-2">🚚</div>
             <h3 className="text-xl font-bold text-gray-900 tracking-tight">Свой автопарк</h3>
             <p className="text-gray-500 text-base leading-relaxed">Никаких посредников. Собственная логистическая сеть гарантирует выезд металла в день оплаты.</p>
          </div>
          
          <div className="bg-gray-50 border border-gray-200/60 rounded-[32px] p-8 sm:p-10 flex flex-col gap-4">
             <div className="w-12 h-12 bg-white shadow-sm border border-gray-100 rounded-2xl flex items-center justify-center text-xl text-brand-primary mb-2">⚡</div>
             <h3 className="text-xl font-bold text-gray-900 tracking-tight">ЭДО и скорость</h3>
             <p className="text-gray-500 text-base leading-relaxed">Моментальное выставление ЭСФ, акты сверок онлайн. Мы ценим время вашего бухгалтера.</p>
          </div>

          <div className="bg-gray-50 border border-gray-200/60 rounded-[32px] p-8 sm:p-10 flex flex-col gap-4">
             <div className="w-12 h-12 bg-white shadow-sm border border-gray-100 rounded-2xl flex items-center justify-center text-xl text-brand-primary mb-2">🏭</div>
             <h3 className="text-xl font-bold text-gray-900 tracking-tight">Прямые контракты</h3>
             <p className="text-gray-500 text-base leading-relaxed">Работая с крупнейшими комбинатами России, мы формируем для вас заводскую цену.</p>
          </div>
        </div>
      </Section>

      {/* 🔴 Data Grid (Modern showcase) */}
      <Section className="flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-gray-200 pb-6">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-bold tracking-widest text-brand-primary uppercase">Складской ассортимент</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">Популярные позиции</h2>
          </div>
          <Button asChild variant="ghost" size="sm" className="group">
            <Link href="/catalog" className="flex items-center text-gray-600 group-hover:text-gray-900">
               Смотреть весь каталог <ArrowIcon />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product: Product) => (
            <div key={product.id} className="group border border-gray-200 hover:border-gray-300 rounded-[24px] overflow-hidden transition-all duration-300">
              <Link href={`/catalog/${product.slug}`} className="flex flex-col h-full bg-white p-6">
                <div className="mb-6 flex flex-col items-start gap-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold">{product.category}</span>
                  <div className="w-16 h-16 text-gray-200 group-hover:text-brand-primary/20 transition-colors">
                     {/* Modern minimalist generic geometric representation */}
                     <svg fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h16v16H4V4zm2 2v12h12V6H6z"/></svg>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 leading-snug tracking-tight mb-2 group-hover:text-brand-primary transition-colors">
                  {product.name}
                </h3>
                
                <div className="mt-auto pt-6 flex items-end justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Цена за тонну</span>
                    <span className="font-bold text-lg text-gray-900 tracking-tight">{product.price} <span className="text-sm font-normal text-gray-500">с/т</span></span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* 🔴 Dark CTA Box (High Contrast Modern) */}
      <Section>
         <div className="bg-gray-900 text-white rounded-[32px] sm:rounded-[48px] p-10 sm:p-16 lg:p-20 flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden">
            {/* Minimalist Graphic BG */}
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
              <svg width="400" height="400" viewBox="0 0 24 24" fill="white"><path d="M21 16.5C21 16.88 20.79 17.21 20.47 17.38L12.57 21.82C12.41 21.94 12.21 22 12 22C11.79 22 11.59 21.94 11.43 21.82L3.53 17.38C3.21 17.21 3 16.88 3 16.5V7.5C3 7.12 3.21 6.79 3.53 6.62L11.43 2.18C11.59 2.06 11.79 2 12 2C12.21 2 12.41 2.06 12.57 2.18L20.47 6.62C20.79 6.79 21 7.12 21 7.5V16.5ZM12 4.15L5 8.09L12 12.03L19 8.09L12 4.15ZM19 15.91V9.82L12.5 13.48V20.75L19 15.91ZM11.5 20.75V13.48L5 9.82V15.91L11.5 20.75Z"/></svg>
            </div>

            <div className="flex flex-col gap-6 max-w-2xl z-10 text-center lg:text-left">
               <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">Готовы обсудить <br/>индивидуальные условия?</h2>
               <p className="text-lg sm:text-xl text-gray-400 font-medium">Отправьте спецификацию или чертежи. Инженерный отдел выполнит расчет за 30 минут с учетом всех проектных скидок.</p>
            </div>
            <div className="z-10 w-full lg:w-auto shrink-0 flex justify-center">
              <Button size="lg" className="w-full sm:w-auto !rounded-full px-10 py-5 text-lg shadow-xl shadow-brand-primary/20 hover:scale-105 transition-transform !bg-brand-primary !text-white border-none">
                Загрузить заявку <ArrowIcon />
              </Button>
            </div>
         </div>
      </Section>
    </div>
  );
}
