"use client";
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from "@/i18n/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { CartModal } from "./CartModal";

export default function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navContent = (
    <nav
      style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }}
      className={`backdrop-blur-xl border-b transition-all duration-300 ${
        scrolled
          ? 'bg-[#fbfaf1]/90 border-outline-variant/20 shadow-[0_2px_20px_rgba(0,0,0,0.06)]'
          : 'bg-[#fbfaf1]/70 border-outline-variant/10 shadow-none'
      }`}
    >
      <div className="flex flex-col items-center w-full px-4 md:px-8 py-3 md:py-4">
        <div className="flex justify-between items-center w-full max-w-7xl">
          {/* Left area: Menu + Search */}
          <div className="flex items-center space-x-4 text-secondary flex-1 basis-auto">
            <button 
              className="md:hidden flex items-center justify-center p-1"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
            <div className="hidden md:flex items-center space-x-2">
              <span className="material-symbols-outlined cursor-pointer">search</span>
              <span className="text-xs font-label tracking-widest uppercase">{t("common.search")}</span>
            </div>
          </div>
          {/* Logo (Center) */}
          <Link className="text-2xl md:text-3xl font-serif tracking-tighter text-primary shrink-0" href="/">
            FLORAISON
          </Link>
          {/* Actions (Right) */}
          <div className="flex items-center justify-end space-x-3 md:space-x-6 flex-1 basis-auto">
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
            <span className="material-symbols-outlined cursor-pointer text-secondary md:hidden">search</span>
            <Link href="/profile" className="hidden md:block">
              <span className="material-symbols-outlined cursor-pointer text-primary">person</span>
            </Link>
            <button onClick={() => setIsCartOpen(true)} className="relative block p-1">
              <span className="material-symbols-outlined cursor-pointer text-primary">shopping_cart</span>
              {mounted && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-on-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        {/* Nav Links (Desktop) */}
        <div className="hidden md:flex space-x-12 mt-4 font-label text-xs tracking-[0.2em] uppercase">
          <Link className="text-secondary hover:text-primary transition-colors" href="/products">{t("nav.products")}</Link>
          <Link className="text-secondary hover:text-primary transition-colors" href="/collections/a">{t("nav.collections")} A</Link>
          <Link className="text-secondary hover:text-primary transition-colors" href="/collections/b">{t("nav.collections")} B</Link>
          <Link className="text-secondary hover:text-primary transition-colors" href="/best-seller">{t("nav.bestSeller")}</Link>
          <Link className="text-secondary hover:text-primary transition-colors" href="/about">{t("nav.about")}</Link>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-background z-[100000] flex flex-col h-[100dvh] md:hidden overflow-hidden"
          >
            <div className="flex justify-between items-center px-4 py-3 border-b border-outline-variant/10 shrink-0">
              <div className="pl-2">
                <LanguageSwitcher />
              </div>
              <button 
                className="p-3 text-secondary hover:text-primary transition-transform duration-500 hover:rotate-90 flex items-center justify-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="material-symbols-outlined text-2xl font-light">close</span>
              </button>
            </div>
            
            <div className="flex-1 flex flex-col justify-center items-center overflow-y-auto py-8 px-6">
              <nav className="flex flex-col items-center space-y-8 font-headline italic text-4xl sm:text-5xl tracking-tighter text-primary w-full max-w-sm">
                <Link onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary/70 transition-colors py-2" href="/products">{t("nav.products")}</Link>
                <div className="w-12 h-[1px] bg-primary/20"></div>
                <Link onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary/70 transition-colors py-2" href="/collections/a">{t("nav.collections")} A</Link>
                <div className="w-12 h-[1px] bg-primary/20"></div>
                <Link onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary/70 transition-colors py-2" href="/collections/b">{t("nav.collections")} B</Link>
                <div className="w-12 h-[1px] bg-primary/20"></div>
                <Link onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary/70 transition-colors py-2" href="/best-seller">{t("nav.bestSeller")}</Link>
                <div className="w-12 h-[1px] bg-primary/20"></div>
                <Link onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary/70 transition-colors py-2" href="/about">{t("nav.about")}</Link>
              </nav>

              <div className="mt-16 flex items-center justify-center gap-4 border border-outline-variant/20 px-8 py-4 rounded-full">
                <span className="material-symbols-outlined text-xl text-primary font-light">person</span> 
                <Link onClick={() => setIsMobileMenuOpen(false)} className="text-[10px] font-label uppercase tracking-widest text-primary hover:text-secondary transition-colors" href="/profile">
                  {t("nav.profile") || "Tài Khoản"}
                </Link>
              </div>
            </div>
            
            <div className="shrink-0 p-8 border-t border-outline-variant/10 text-center bg-surface-container-low">
              <p className="font-headline italic text-primary/60 text-sm tracking-widest">Floraison Editorial</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CartModal />
    </nav>
  );

  // Use portal to render directly on document.body, bypassing any
  // ancestor transforms/filters that may break fixed positioning
  if (mounted) {
    return createPortal(navContent, document.body);
  }

  return navContent;
}
