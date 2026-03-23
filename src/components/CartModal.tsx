"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useTranslation } from "@/i18n/LanguageContext";
import Link from 'next/link';

export function CartModal() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeItem, subtotal } = useCart();
  const { t } = useTranslation();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-primary/20 backdrop-blur-[2px] z-[99998]"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.8 }}
            className="fixed top-0 right-0 h-[100dvh] w-full sm:w-[480px] bg-surface-container-low shadow-[0_0_40px_rgba(0,0,0,0.1)] z-[99999] flex flex-col border-l border-outline-variant/20"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-8 border-b border-outline-variant/10 shrink-0 bg-background">
              <div className="flex flex-col">
                <span className="text-[9px] font-label tracking-[0.3em] text-secondary uppercase mb-2">Floraison Editorial</span>
                <h2 className="text-3xl font-headline tracking-tighter text-primary">
                  {t("cart.title") !== "cart.title" ? t("cart.title") : "Giỏ hàng"}
                </h2>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-secondary hover:text-primary transition-transform duration-500 hover:rotate-90 p-2 -mr-2"
                aria-label="Close cart"
              >
                <span className="material-symbols-outlined text-[28px] font-light">close</span>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-2 bg-background">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-secondary opacity-80">
                  <span className="material-symbols-outlined text-[64px] mb-8 font-light text-outline-variant">shopping_bag</span>
                  <p className="font-label text-xs uppercase tracking-[0.2em] text-center mb-10 leading-relaxed">
                    {t("cart.empty") !== "cart.empty" ? t("cart.empty") : "Giỏ hàng của bạn đang trống"}
                  </p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="px-10 py-5 bg-primary text-on-primary text-[10px] font-label uppercase tracking-[0.3em] hover:bg-primary-container transition-all shadow-lg"
                  >
                    {t("cart.continueShopping") !== "cart.continueShopping" ? t("cart.continueShopping") : "Tiếp tục mua sắm"}
                  </button>
                </div>
              ) : (
                <div className="space-y-2 pt-4 pb-8">
                  {items.map((item) => (
                    <div key={item.id} className="group flex gap-6 p-4 hover:bg-surface-container transition-colors border-b border-outline-variant/10 last:border-0 relative">
                      <div className="w-[100px] aspect-[4/5] bg-surface-container-low overflow-hidden relative shrink-0">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply opacity-90 transition-transform duration-700 group-hover:scale-110" />
                        ) : (
                          <div className="w-full h-full bg-surface-container-low" />
                        )}
                        <div className="absolute inset-0 bg-primary/5"></div>
                      </div>
                      
                      <div className="flex flex-col justify-between flex-1 py-1">
                        <div className="w-full pr-8">
                            <span className="text-[8px] font-label tracking-[0.2em] text-secondary uppercase block mb-2">{item.type}</span>
                            <h3 className="text-lg font-headline text-primary leading-tight hover:italic transition-all cursor-default">{item.name}</h3>
                            <p className="text-xs text-secondary mt-1 italic">{item.subtitle}</p>
                            {item.size && <p className="text-[9px] text-secondary mt-3 font-label uppercase tracking-widest">{item.size}</p>}
                        </div>
                        
                        <div className="flex items-end justify-between mt-6">
                          <div className="flex items-center space-x-4">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="text-secondary hover:text-primary p-1 flex items-center justify-center transition-colors"
                            >
                              <span className="material-symbols-outlined text-[16px] font-light">remove</span>
                            </button>
                            <span className="font-label text-xs w-4 text-center">{String(item.quantity).padStart(2, '0')}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="text-secondary hover:text-primary p-1 flex items-center justify-center transition-colors"
                            >
                              <span className="material-symbols-outlined text-[16px] font-light">add</span>
                            </button>
                          </div>
                          <span className="text-sm font-headline tracking-wide text-primary">
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                          </span>
                        </div>
                      </div>

                      <button 
                        onClick={() => removeItem(item.id)}
                        className="absolute top-4 right-2 text-outline-variant hover:text-error transition-all p-2 opacity-0 group-hover:opacity-100 rotate-90 group-hover:rotate-0"
                        aria-label="Remove item"
                      >
                        <span className="material-symbols-outlined text-[20px] font-light">close</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="shrink-0 p-8 bg-background border-t border-outline-variant/10 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
                <div className="flex justify-between items-end mb-8">
                  <span className="text-[10px] font-label uppercase tracking-widest text-secondary">
                    {t("cart.subtotal") !== "cart.subtotal" ? t("cart.subtotal") : "Tạm tính"}
                  </span>
                  <span className="text-2xl font-headline text-primary tracking-tight">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(subtotal)}
                  </span>
                </div>
                <div className="space-y-5">
                  <Link 
                    href="/checkout" 
                    onClick={() => setIsCartOpen(false)}
                    className="relative flex items-center justify-center w-full bg-primary text-on-primary py-5 text-[10px] font-label uppercase tracking-[0.3em] hover:bg-primary-container transition-all group overflow-hidden shadow-xl"
                  >
                    <span className="relative z-10">{t("cart.checkout") !== "cart.checkout" ? t("cart.checkout") : "Tiến hành thanh toán"}</span>
                    <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
                  </Link>
                  <Link 
                    href="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="block w-full text-center py-2 text-[9px] font-label uppercase tracking-[0.2em] text-secondary hover:text-primary transition-colors underline underline-offset-4 decoration-outline-variant"
                  >
                    {t("cart.viewCart") !== "cart.viewCart" ? t("cart.viewCart") : "Xem giỏ hàng"}
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
