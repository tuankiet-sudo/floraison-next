"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams } from 'next/navigation';

export default function CollectionPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const params = useParams();
  const slug = params.slug as string;
  
  // Format slug to Title Case
  const collectionName = slug ? slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'Bộ Sưu Tập';

  // Different images based on some keywords or default
  let heroImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuCs7wSlgltMDMYswwyd7AvK4MJ_3keFDfhx7pb0VDK99ZSrhDl49fyIcSFDioGLj8jRDaRrUhhqsDX7u5tdwuiZUWaP3J-7QOzdAKo9PGQRQK2xb9n3wROeHuE0yv91D_H9f080sW5Z-6-p3Abny-kB-vY0CkHFwUgDbzHU0agVkqBTB9r1SWpJHov_HB_HdOhAPNQueJvdws8JzUdMpqbpQHyKrK9hRC9-HfKpSvBf2qV-b7Z3DUaifOA6rhH4C2olljs0-_m37Q";
  if (slug === 'b' || slug === 'best-seller') {
    heroImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuDJZX9ZVn8uDYu4F0W5i95FsY45f-9ayxa3aC7PPg7HK7hjOQCLRXERI5kRFapTXxKGVUH11SWs1hZcpczwjRKwiNAr6GGvpCyeuWc9HtkWZl7lj2k2sTadaN6I0faGbYiGI_Yzk1F7TavuTEOfrrgRjmEG0YyqdrDlB-X3QAuyZqv9rP8NqMusnOs1616S916YSYY8yWuP3XPsMZKZMI6Vbur7hlPTtYDGbzJmUt8fUTX8rLY36iLgk6nW6VI7bV1ZCsx2BFG7lw";
  }

  const filterContent = (
    <div className="space-y-12">
      {/* Price Range */}
      <section>
        <h3 className="text-[0.75rem] font-label uppercase tracking-[0.1em] text-on-surface-variant mb-6">Khoảng Giá</h3>
        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="rounded-none border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Dưới 1.000.000đ</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="rounded-none border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">1.000.000đ - 3.000.000đ</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="rounded-none border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Trên 3.000.000đ</span>
          </label>
        </div>
      </section>
      {/* Brand */}
      <section>
        <h3 className="text-[0.75rem] font-label uppercase tracking-[0.1em] text-on-surface-variant mb-6">Thương Hiệu</h3>
        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="rounded-none border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Floraison Private</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="rounded-none border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Le Jardin</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="rounded-none border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Artisan Series</span>
          </label>
        </div>
      </section>
      {/* Type */}
      <section>
        <h3 className="text-[0.75rem] font-label uppercase tracking-[0.1em] text-on-surface-variant mb-6">Loại Sản Phẩm</h3>
        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="rounded-none border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Eau de Parfum</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="rounded-none border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Extrait de Parfum</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="rounded-none border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Scented Oil</span>
          </label>
        </div>
      </section>
      {/* Gender */}
      <section>
        <h3 className="text-[0.75rem] font-label uppercase tracking-[0.1em] text-on-surface-variant mb-6">Giới Tính</h3>
        <div className="grid grid-cols-1 gap-4">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="border-outline-variant text-primary focus:ring-primary w-4 h-4" name="gender" type="radio"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Nam</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="border-outline-variant text-primary focus:ring-primary w-4 h-4" name="gender" type="radio"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Nữ</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input className="border-outline-variant text-primary focus:ring-primary w-4 h-4" name="gender" type="radio"/>
            <span className="text-sm text-secondary group-hover:text-primary transition-colors">Unisex</span>
          </label>
        </div>
      </section>
    </div>
  );

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <div className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden mb-16 pt-20">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt={collectionName} className="w-full h-full object-cover opacity-80 grayscale-[0.2]" />
          <div className="absolute inset-0 bg-background/50 backdrop-blur-[2px]"></div>
        </div>
        <div className="relative z-10 text-center flex flex-col items-center max-w-3xl px-6">
          <span className="text-sm font-label uppercase tracking-[0.3em] text-primary mb-4 block">Collection</span>
          <h1 className="text-6xl md:text-7xl font-headline italic tracking-tighter text-primary">{collectionName}</h1>
          <p className="mt-6 text-secondary font-body max-w-md leading-relaxed">Khám phá dấu ấn độc bản của nốt hương {collectionName} qua những tạo tác thủ công tinh tế nhất.</p>
        </div>
      </div>

      <div className="px-8 max-w-7xl mx-auto pb-20">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Mobile Filter Toggle */}
          <div className="md:hidden flex justify-between items-center mb-2">
            <button 
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 border border-outline-variant/30 px-4 py-2 text-sm font-label uppercase tracking-widest text-primary hover:bg-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined text-lg">tune</span>
              Bộ lọc
            </button>
          </div>

          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            {filterContent}
          </aside>

          {/* Mobile Filter Drawer */}
          <AnimatePresence>
            {isFilterOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsFilterOpen(false)}
                  className="fixed inset-0 bg-background/50 backdrop-blur-sm z-[100]"
                />
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="fixed top-0 left-0 h-full w-[85%] max-w-[320px] bg-background shadow-2xl z-[101] overflow-hidden md:hidden border-r border-outline-variant/20 flex flex-col"
                >
                  <div className="flex justify-between items-center px-6 py-6 border-b border-outline-variant/20 shrink-0">
                    <h2 className="text-xl font-headline text-primary">Bộ lọc</h2>
                    <button onClick={() => setIsFilterOpen(false)} className="text-secondary hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto px-6 py-8">
                    {filterContent}
                  </div>
                  
                  <div className="p-6 border-t border-outline-variant/20 bg-background shrink-0">
                    <button 
                      onClick={() => setIsFilterOpen(false)}
                      className="w-full bg-primary text-on-primary py-4 rounded-lg text-xs font-label uppercase tracking-[0.2em] hover:bg-primary-container transition-all shadow-lg shadow-primary/10"
                    >
                      Áp dụng
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Product Grid Area */}
          <div className="flex-1">
            {/* Sorting & Info Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-outline-variant/20">
              <p className="text-sm text-secondary italic mb-4 md:mb-0">Hiển thị 24 sản phẩm của Floraison</p>
              <div className="flex items-center gap-4">
                <span className="text-[0.7rem] font-label uppercase tracking-widest text-secondary">Sắp xếp:</span>
                <select className="bg-transparent border-none text-sm font-body focus:ring-0 text-on-surface cursor-pointer py-0">
                  <option>Mới Nhất</option>
                  <option>Tên: A - Z</option>
                  <option>Giá: Thấp đến Cao</option>
                  <option>Giá: Cao đến Thấp</option>
                </select>
              </div>
            </div>
            {/* Main Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
              
              {/* Product Card 1 */}
              <Link href="/products/l-aube-rose" className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                  <img alt="Perfume Bottle" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Luxury perfume bottle in minimalist lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCmNhUbEqPb3U9z_UzhmlGVc0t27um5xF8UbolkxOOsv2ocBn1IsddvZaaLMdl9HL-1_3z-t1ZMeDyoj0xeND3pigzOPaVlQnSLPhz3eVqMH6dUX8dwi9NiNwm3x-_qy6rNl_LwFGCbyyKaj6TIDIE1j6p5eWgKhRLfEf6yWKhhFLBHjnZKvPhMnI6925lrL-Z72rj78pP51kbNa2YZmUMfCYn2uqB4XikSjwsTljFtK8kigNKcxVHs_28w9_B5mMSWzUrFDlMZA"/>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <button className="w-full bg-primary text-on-primary py-3 text-[0.75rem] font-label uppercase tracking-widest">Thêm vào giỏ</button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[0.7rem] font-label uppercase tracking-[0.15em] text-secondary">Floraison Private</p>
                  <h3 className="text-lg font-headline text-primary group-hover:italic transition-all">L'Aube Rose</h3>
                  <p className="text-sm font-headline font-light text-primary">2.450.000₫</p>
                </div>
              </Link>

              {/* Product Card 2 */}
              <Link href="/products/santal-nuit" className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                  <img alt="Perfume Bottle" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Modern geometric perfume bottle on stone surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARf8pzZLOtzmThO5RX_yxTLxL11W0chawywQsHdRFjbAgQbSSXMUOojR92GFWXMvJo3LLwFZu8Cwk1lHlgAs4X368Wc9kCESJ0qT6Dhr0WflrDqllZClYH3IeHa2qZKJT-NbrT6kSa8hvZYatN0nuYB_AXMrJkN3Z57EcD4zUxYAU8Yit858dtE58b8hr0t46pc3d8NS37vGGEcXQIvPNmBLnA9oze85E_tQw20qoGKp6gIw6svWgsHVIGDapWkAgYhlJuuWUmoQ"/>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <button className="w-full bg-primary text-on-primary py-3 text-[0.75rem] font-label uppercase tracking-widest">Thêm vào giỏ</button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[0.7rem] font-label uppercase tracking-[0.15em] text-secondary">Artisan Series</p>
                  <h3 className="text-lg font-headline text-primary group-hover:italic transition-all">Santal Nuit</h3>
                  <p className="text-sm font-headline font-light text-primary">3.100.000₫</p>
                </div>
              </Link>

              {/* Product Card 3 */}
              <Link href="/products/vert-desert" className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                  <img alt="Perfume Bottle" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Amber glass perfume bottle with dark cap" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCocENEQsSp8Hdd_iZmjhdosV6CTh2jfQFxTBLojiqKTB0xJKMCPQjSyPTmYDNuH9yqBLXY8QCUyaoH_2smcSZJlRmBjucimouJP4IbRSx3xH5w7CkD29xfyeHx3uA7MrlZDicPE-IGjSy1cUEZjFZw2I_GgXfjPQSPCq77cDMOdnY8Rzqs9zd4_b-BMwLSN7_He0XPFvfz9YgEI8juyoyVMcsZJ3-BcBAUUAtKDmut8v1kVlh8CFuA7FAyd3QzAbKkVeafBhjrwQ"/>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <button className="w-full bg-primary text-on-primary py-3 text-[0.75rem] font-label uppercase tracking-widest">Thêm vào giỏ</button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[0.7rem] font-label uppercase tracking-[0.15em] text-secondary">Le Jardin</p>
                  <h3 className="text-lg font-headline text-primary group-hover:italic transition-all">Vert Désert</h3>
                  <p className="text-sm font-headline font-light text-primary">1.850.000₫</p>
                </div>
              </Link>

              {/* Product Card 4 */}
              <Link href="/products/jasmin-velours" className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                  <img alt="Perfume Bottle" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Clear perfume bottle with floral background blur" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASR3AyaLV0M9ukwg5VoDFKl5QlEcQoss-nm1AA2L4Pj-3dPdLiPkGKL6hzeVh5CmcwMcJt2hZo84siNeFWPxncwnGuM_6dtRlxHqh3smBnyCGMihimo4Mgchom34AyD0JzqVqhpbz0RETpuEB64EqfxFg5Uo5wrv3RBLwrNYjUGNWdKIk3O2soCuvUmSU1rNlKVzWC5LbELaNWPuChrEPHjqUNvZdDOMl8jBlxsJlIIyb91RDB7dhIwa08SGSFyKAlL4j3sXMkdQ"/>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <button className="w-full bg-primary text-on-primary py-3 text-[0.75rem] font-label uppercase tracking-widest">Thêm vào giỏ</button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[0.7rem] font-label uppercase tracking-[0.15em] text-secondary">Floraison Private</p>
                  <h3 className="text-lg font-headline text-primary group-hover:italic transition-all">Jasmin Velours</h3>
                  <p className="text-sm font-headline font-light text-primary">2.900.000₫</p>
                </div>
              </Link>

              {/* Product Card 5 (Asymmetric Stagger) */}
              <Link href="/products/cuir-dor" className="group cursor-pointer md:translate-y-8">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                  <img alt="Perfume Bottle" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Vintage style perfume bottle with gold details" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqSrEuWm90sVtWYCxnG2QM4rmbtSL0sINfopz1ZdhIY41WWKVKaCPEbVddoZeBvCqVPpKCb1pIp0ecdEqDZPtdMlhsaDkAOXkSphPy-v3Qf2OqUE42kuxQtgUjz8QB6504fQAjOey9WVnIClLPwUU8_Uj2HbkN6J2QRXoBWnSkYa_pMuCNz0I4ry7ZQzJTvhjVRnLWIaZ7cBl4eLgnWmJEIfEo7QyR-_GKwWGtXmt4pGNGrZyWTC-2WqDKPTKqWwFq7hj_BDKtUQ"/>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
                </div>
                <div className="space-y-1">
                  <p className="text-[0.7rem] font-label uppercase tracking-[0.15em] text-secondary">Artisan Series</p>
                  <h3 className="text-lg font-headline text-primary group-hover:italic transition-all">Cuir d'Or</h3>
                  <p className="text-sm font-headline font-light text-primary">3.500.000₫</p>
                </div>
              </Link>

              {/* Product Card 6 */}
              <Link href="/products/oud-imperial" className="group cursor-pointer md:translate-y-8">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                  <img alt="Perfume Bottle" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Sleek black perfume bottle on reflective surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyP-Ea6anWdDiZMxaOLHOrlmxRWiRUQy6hSQi2GLj8M6xyEKpvZTYCUmbfEDwfVenX3WMrunb2ObFqxDSFTwX69aIduyiz4DXD3HEEq8PZsFoBYoTpHryR1irU6zfQqWx_qomx3BdpbvXLHzWWUYLg3Bl2Rmof-DvtbcSCh9wDZOeq3b_Uixk3YnjAXpylnXt0BnqCPqwQ3h8l-PWGM59JOT6mvt46aY6Q1Wq9GTS6j40U29lWd1kioYFtF2tWDNSEuWYk2vGfug"/>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
                </div>
                <div className="space-y-1">
                  <p className="text-[0.7rem] font-label uppercase tracking-[0.15em] text-secondary">Floraison Private</p>
                  <h3 className="text-lg font-headline text-primary group-hover:italic transition-all">Oud Imperial</h3>
                  <p className="text-sm font-headline font-light text-primary">4.200.000₫</p>
                </div>
              </Link>

              {/* Product Card 7 */}
              <Link href="/products/iris-blanc" className="group cursor-pointer md:translate-y-8">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                  <img alt="Perfume Bottle" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Frosted glass bottle with silver accents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG4AWGRNRnpiZTEICeqv6OEF1oDm2ciZqY8is8E7zUCNyhITIrGN7QIAycOl9nEKYB3LQf8I9C8J-XBo8TeLHe3K36EB_kNmczoOCJ3IKiI0Mvdp0KwODXbdCoyzGt_jmrZijFTXMQJKC0Y5pSi7aR9Gze9v3u6aQcpteraTMuuEHb2nkyEiL1lM3fnuT2NveJ9_O7PBYN9ghERHuleuacQ6WqxwE1gRnWGFWz9qxwvwCgbQnX2iCAcV12DFJw-ql6aKLH6DiQTA"/>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
                </div>
                <div className="space-y-1">
                  <p className="text-[0.7rem] font-label uppercase tracking-[0.15em] text-secondary">Le Jardin</p>
                  <h3 className="text-lg font-headline text-primary group-hover:italic transition-all">Iris Blanc</h3>
                  <p className="text-sm font-headline font-light text-primary">2.150.000₫</p>
                </div>
              </Link>

              {/* Product Card 8 */}
              <Link href="/products/l-exploration" className="group cursor-pointer md:translate-y-8">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                  <img alt="Perfume Bottle" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Collection of small sample perfume vials" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsAdsu83iI3b9MmxpbNZBOgR_vtb5n6Y6RCcgeqqeTgvYH6QlMnf0HGE9W-TQt9ozROFYTUeSQWaoONV_4lrvkrfdDykWasB9yBsOYtvDUa6j48ZOxjsxYn-UXIkoh1KBbBFDFp1wcthRL7gJHmKiKmtKpmM2B40174L0hv8c1lVQMTtLJcwG3S563oMhEq0xQUwXdX7f-tden5ODVm2a8626eGAZKrqg3rIWqe71DcPPCHVw-kvAoORCY11RITf74M5gG5eHmYw"/>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
                </div>
                <div className="space-y-1">
                  <p className="text-[0.7rem] font-label uppercase tracking-[0.15em] text-secondary">Discovery Set</p>
                  <h3 className="text-lg font-headline text-primary group-hover:italic transition-all">L'Exploration</h3>
                  <p className="text-sm font-headline font-light text-primary">950.000₫</p>
                </div>
              </Link>

            </div>

            {/* Pagination */}
            <div className="mt-32 flex justify-center items-center gap-8">
              <button className="text-secondary hover:text-primary transition-colors">
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <div className="flex gap-6 text-sm font-label">
                <span className="text-primary border-b border-primary pb-1 cursor-default">01</span>
                <span className="text-secondary hover:text-primary cursor-pointer transition-colors">02</span>
                <span className="text-secondary hover:text-primary cursor-pointer transition-colors">03</span>
                <span className="text-secondary hover:text-primary cursor-pointer transition-colors">04</span>
              </div>
              <button className="text-secondary hover:text-primary transition-colors">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
