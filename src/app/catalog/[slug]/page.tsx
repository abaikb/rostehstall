"use client";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function ProductPage() {
  const [length, setLength] = useState<number>(1);
  const weightPerMeter = 4.85; 
  const totalWeight = length * weightPerMeter;

  return (
    <div className="flex flex-col pb-24">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 py-6">
        <Link href="/" className="hover:text-brand-primary">Главная</Link>
        <span>/</span>
        <Link href="/catalog" className="hover:text-brand-primary">Каталог</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">Бесшовные трубы</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-4">
        {/* Content */}
        <div className="flex flex-col gap-6 border border-gray-200 rounded-lg p-6 sm:p-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Бесшовные трубы ГОСТ</h1>
            <p className="text-gray-600">Флагманская линейка. Идеальная герметичность и выносливость к давлениям.</p>
          </div>

          <table className="w-full text-sm text-left border-t border-gray-200">
            <tbody className="divide-y divide-gray-200">
              {[["Стандарт", "ГОСТ 8732-78"], ["Марка стали", "СТ20 / СТ45"], ["Толщина стенки", "4-50 мм"], ["Производство", "СНГ / РФ"]].map(([lbl, val]) => (
                <tr key={lbl}>
                   <td className="py-3 text-gray-500">{lbl}</td>
                   <td className="py-3 font-medium text-gray-900">{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Calculator */}
        <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 sm:p-8 flex flex-col gap-6">
           <h3 className="text-lg font-bold text-gray-900">Расчет партии</h3>
           
           <div className="flex flex-col gap-4">
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Длина трубы (метры)</label>
                 <input 
                   type="number" 
                   value={length} 
                   onChange={(e) => setLength(parseFloat(e.target.value) || 0)} 
                   className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-brand-primary" 
                 />
              </div>

              <div className="flex justify-between items-center bg-white border border-gray-200 rounded p-4 mt-2">
                 <span className="text-sm text-gray-600">Ориентовочный вес:</span>
                 <span className="text-xl font-bold text-brand-primary">{totalWeight.toFixed(2)} кг</span>
              </div>
           </div>

           <Button className="w-full mt-2">Запросить прайс-лист</Button>
        </div>
      </div>
    </div>
  );
}
