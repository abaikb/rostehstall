import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Ростехсталь — Металлопрокат №1 в Кыргызстане",
  description: "Ведущий поставщик металлопроката. Арматура, трубы, листы, уголки и услуги обработки металла в Бишкеке.",
};

import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { OrderModal } from "@/components/common/OrderModal";
import { ModalProvider } from "@/context/ModalContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-brand-bg text-brand-dark selection:bg-brand-primary selection:text-white">
        <ModalProvider>
          <Header />
          <OrderModal />
          
          <main className="flex-grow w-full max-w-7xl mx-auto px-6 sm:px-10 pt-14 sm:pt-20 text-brand-dark">
            {children}
          </main>

          <Footer />
        </ModalProvider>
      </body>
    </html>
  );
}
