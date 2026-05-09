"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/navigation";
import { CONTACTS } from "@/lib/constants";
import { useOrderModal } from "@/context/ModalContext";
import { Button } from "@/components/ui/Button";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openModal } = useOrderModal();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.02)] py-2" : "bg-white border-b border-gray-100 py-4"}`}>
      <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 sm:px-10">
        
        {/* Modern Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <Image 
            src="/images/logo.png" 
            alt="Ростехсталь" 
            width={180} 
            height={47} 
            className="h-9 w-auto object-contain" 
            priority 
          />
        </Link>

        {/* Desktop Nav - Modern Pill Container */}
        <nav className="hidden md:flex items-center gap-1 bg-gray-50/80 border border-gray-200/60 rounded-full px-2 py-1.5">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`px-5 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 ${
                pathname === link.href 
                  ? "bg-white text-gray-900 shadow-sm border border-gray-200/50 scale-100" 
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-100 scale-95 hover:scale-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <a href={`tel:${CONTACTS.phoneRaw}`} className="hidden xl:flex flex-col items-end group">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest group-hover:text-brand-primary transition-colors duration-300">Отдел продаж</span>
            <span className="text-[16px] font-bold text-gray-900 tracking-tight mt-0.5">{CONTACTS.phone}</span>
          </a>
          <Button variant="primary" size="md" onClick={openModal} className="hidden sm:flex !rounded-full px-7 py-2.5 shadow-sm hover:shadow-md text-[13px] tracking-wide">
             Оставить заявку
          </Button>
          
          {/* Mobile toggle */}
          <button 
            className="md:hidden flex flex-col justify-center gap-1.5 p-2 w-10 h-10 bg-gray-50 rounded-full border border-gray-200 active:scale-95 transition-transform" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
             <span className={`h-0.5 w-5 bg-gray-700 rounded-full mx-auto transition-all ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
             <span className={`h-0.5 w-5 bg-gray-700 rounded-full mx-auto transition-all ${mobileMenuOpen ? "opacity-0" : ""}`}></span>
             <span className={`h-0.5 w-5 bg-gray-700 rounded-full mx-auto transition-all ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[100%] left-0 right-0 h-screen bg-white border-t border-gray-100 z-40 p-6 animate-reveal">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`p-5 rounded-2xl text-lg tracking-tight transition-all ${pathname === link.href ? "bg-gray-50 text-brand-primary font-bold shadow-sm border border-gray-100" : "text-gray-600 font-medium hover:bg-gray-50"}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-8 border-t border-gray-100 pt-8 flex flex-col gap-4">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center">Горячая линия</span>
              <a href={`tel:${CONTACTS.phoneRaw}`} className="text-3xl font-bold text-center text-gray-900 tracking-tight">{CONTACTS.phone}</a>
              <Button variant="primary" className="w-full mt-4 !rounded-2xl py-4 text-base" onClick={() => {openModal(); setMobileMenuOpen(false);}}>
                 Сделать быстрый заказ
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
