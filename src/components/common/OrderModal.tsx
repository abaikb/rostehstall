"use client";
import React, { useState } from "react";
import { useOrderModal } from "@/context/ModalContext";
import { Button } from "@/components/ui/Button";

export const OrderModal = () => {
  const { isModalOpen, closeModal, modalData } = useOrderModal();
  const [loading, setLoading] = useState(false);

  if (!isModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      closeModal();
      alert("Форма отправлена (симуляция)");
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-gray-900/40 animate-reveal" 
        onClick={closeModal}
      ></div>

      <div className="relative z-10 w-full max-w-lg bg-white rounded-lg shadow-xl animate-reveal overflow-hidden">
        <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
           <h3 className="text-lg font-semibold text-gray-900">Заявка на расчет</h3>
           <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 p-1">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
           </button>
        </div>

        <div className="px-6 py-6 border-b border-gray-100 bg-gray-50/50">
           {modalData ? (
             <div className="flex flex-col gap-1">
                <span className="text-xs text-gray-500 font-medium">Предмет расчета</span>
                <span className="font-semibold text-gray-900">{modalData.productLabel} ({modalData.materialName})</span>
                <span className="text-brand-primary font-bold">{modalData.resultValue.toFixed(2)} {modalData.resultUnit}</span>
             </div>
           ) : (
             <p className="text-sm text-gray-500">Укажите контакты, и мы перезвоним вам в течение 10 минут.</p>
           )}
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-6 flex flex-col gap-4">
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Имя</label>
             <input required type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" placeholder="Ваше имя" />
           </div>
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
             <input required type="tel" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" placeholder="+996 (---) -- -- --" />
           </div>
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Комментарий</label>
             <textarea rows={2} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary resize-none" placeholder="Уточнения к заказу..."></textarea>
           </div>
           <Button disabled={loading} type="submit" className="w-full mt-2">
             {loading ? "Отправка..." : "Отправить"}
           </Button>
        </form>
      </div>
    </div>
  );
};
