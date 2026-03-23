"use client";

import React, { useRef, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  category: string;
  size: string;
  price: string;
  image: string;
  href: string;
  accentFrom: string;
  accentGlow: string;
}

const products: Product[] = [
  {
    id: 'noir-intense',
    name: 'Noir Intense',
    category: 'EAU DE PARFUM',
    size: '100ML',
    price: '2.450.000đ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1pVzM0tgV3otGvg88YV52tOD15_v-VX4mgDAawdEvZICZ0UKz5KomDdZQ7cxJfvPpyFYpXHQGIXJj7T7Jx5hqQUT26x9q8fEmAKWz0y4AtcI8dgsF3K5TC2mfijRGY5BHeYq65S7klNe-KQsOcjOmznjpX8_Wrf0b9bmamxbVs9ojaY0qMHLavuZs-YbdNLKmtBTTUP_WGIH7qn-_uz1vXc7e08YiYESlgjb3_fzh63p_fgWzgvo0oF1HQkmNEeOeIS10v_XDzg',
    href: '/products/noir-intense',
    accentFrom: 'from-surface-container-low/50',
    accentGlow: 'bg-primary/5',
  },
  {
    id: 'rose-de-mai',
    name: 'Rose de Mai',
    category: 'EAU DE PARFUM',
    size: '50ML',
    price: '2.100.000đ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAb1Ec5jXQLLkkiSLpyoVQQ0mRSObXMW9abuEugBmFPysk7Ur6wKKtcSTOOZNi38C6HQ3Ab-4_Cmrl1OyERhOVuyO-TQpOqQJotG3J3M_r3wB7ieRRF8_7zJJcXCeVzARxzYgZzZpYn9gJxViVoamcLrudhTpL-gBPE6QS-ncU81zPLcb4S5k072W1Y1uDPrJu85jUwmva6R-vHY2OpRRdnYdfDjsSpDv9CD97MYPsOkau86ls_qhUEHWEBH0EayWNjW9MPSWM0tg',
    href: '/products/rose-de-mai',
    accentFrom: 'from-[#fff0f1]/50',
    accentGlow: 'bg-[#ba1a1a]/5',
  },
  {
    id: 'citrus-breeze',
    name: 'Citrus Breeze',
    category: 'EAU DE TOILETTE',
    size: '100ML',
    price: '1.850.000đ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_L4WTzslX2Dl5a4TeZuK9U297_JTm_oKI2RF4z4WBLrb5FOiAc8yH8HWU8O94kz-WjaNbi94qMOZ3LVgeUlFk1eGWXyrNPHpRcLKYi7KvZ8FG4gQZJgJLu7AnFEDioJ_iwVQmEuTfzNzaA3M5mo0M3lthsJRZEQICkFalZsEQlw-791JXxbOmhB74cOgFsAF2Xcg6dkgTIPZ74ooSDIcLQeKjPLJBY53SEu4t3kMgx_K3q0ZYxcZSM0LeV5SO3OWSfDNVQNtg8w',
    href: '/products/citrus-breeze',
    accentFrom: 'from-[#fff9e6]/50',
    accentGlow: 'bg-[#f8dec1]/20',
  },
  {
    id: 'oud-velvet',
    name: 'Oud Velvet',
    category: 'EXTRAIT DE PARFUM',
    size: '50ML',
    price: '3.200.000đ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyP-Ea6anWdDiZMxaOLHOrlmxRWiRUQy6hSQi2GLj8M6xyEKpvZTYCUmbfEDwfVenX3WMrunb2ObFqxDSFTwX69aIduyiz4DXD3HEEq8PZsFoBYoTpHryR1irU6zfQqWx_qomx3BdpbvXLHzWWUYLg3Bl2Rmof-DvtbcSCh9wDZOeq3b_Uixk3YnjAXpylnXt0BnqCPqwQ3h8l-PWGM59JOT6mvt46aY6Q1Wq9GTS6j40U29lWd1kioYFtF2tWDNSEuWYk2vGfug',
    href: '/products/oud-velvet',
    accentFrom: 'from-[#f5eee5]/50',
    accentGlow: 'bg-[#3d2e1a]/5',
  },
  {
    id: 'jasmine-nocturne',
    name: 'Jasmine Nocturne',
    category: 'EAU DE PARFUM',
    size: '75ML',
    price: '2.750.000đ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTtvIRQMEwwnXAMlyXcbr8GfcjhwHzk4PaJoJzQku9hlvsV1yV19yuprniYw0bQ8CPdg2T5Knz3tt5XjJgusNefvEhx5upmfmvU_z5tK026rV185hc38gK9lhi6LpGZXFTRJQcv0MTUYPp0JYrAdxsLjqcFabvH_esWzIX31uqL7C1a7Nzktxq-elA3LZnrn9XI-fRuY9KspGL-OxzKp7GI6HqReani0JlRAExLEqJgHmmAgNHgFjR6PYZqCh-2pnWpqDsxBr0GA',
    href: '/products/jasmine-nocturne',
    accentFrom: 'from-[#f0edf5]/50',
    accentGlow: 'bg-[#4a3d6b]/5',
  },
  {
    id: 'bamboo-mist',
    name: 'Bamboo Mist',
    category: 'EAU DE TOILETTE',
    size: '100ML',
    price: '1.950.000đ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpYjw7_q-dKN5EOYMYnXTSEV-Sux6zXJoEserzlKAbjelsc4VNiwlfsCtOD3YitMsI8EkoiRycqLzbefIChwer7zxcZ_hUd_X_989zazmO2TFevaTAbWEXIrvFiIIlFvcTD6t0ylItIkFXTv8380HZv-gz80C1JpWE6T253a2liagfl2qFJq6Dz4Cil_GSIjrsqIz_eeYKWgb7IJmK2BPDJJURpIGE4M_Z7hCORzlzX8_Go8Ue2ywcgssMVomKeSTWvrC5BXOJ0g',
    href: '/products/bamboo-mist',
    accentFrom: 'from-[#e8f0e6]/50',
    accentGlow: 'bg-[#2d5a27]/5',
  },
  {
    id: 'saffron-royal',
    name: 'Saffron Royal',
    category: 'EXTRAIT DE PARFUM',
    size: '30ML',
    price: '3.800.000đ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGfrTJuJTmixPKkK3mKwHbWQA7_X0SuZBLqSpw58Lj6LWE56uxOMrr61z4c8jFJL4MCcy2FGbAE74cv6dOIvJTJ6MHfYxXjJ7Smrt1v_vl24El8WGk74jexjnhp0M7xJdUqvuN-hlOIllpcGwGxz8adPpGkMtefZfxt2y1R-toRGmgR3ujuKOZNj9U7W8IrIvLEhV1bxzlcypiYAPrF7vDJKHWerveexjyS952FOc7OroLKB7cnMD81OQMfcGYddNo76XWn-CNlw',
    href: '/products/saffron-royal',
    accentFrom: 'from-[#fdf3e5]/50',
    accentGlow: 'bg-[#c49a20]/5',
  },
  {
    id: 'lotus-silk',
    name: 'Lotus Silk',
    category: 'EAU DE PARFUM',
    size: '75ML',
    price: '2.600.000đ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPPSycex2krEg3_w-_7f58fjW-aKZYofpl9lbxoc3EshhppuHPCZTuG8tjD8DTwewC1rRyCzE9WB9eZIhP8DP9y-rTjyFOQ6l-cMjX7VjRX5CKyClUovZ0OAqIjEpfu3OYGlObO55J0X7HD48gJehXp-QlFDu57IHEBR9ljEWSInjvZaDvI7JvLrqb4fK0XV0L7NG3gAFu3024l-HJgoHC4R493pA2ppeGxxF7iAgl659C4WOe3WICcN7pGB6PJZBH7v8xVlBZGA',
    href: '/products/lotus-silk',
    accentFrom: 'from-[#fce4ec]/50',
    accentGlow: 'bg-[#880e4f]/5',
  },
];

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex-shrink-0 w-[260px] md:w-[300px] group select-none">
      <div className="relative aspect-[3/4] bg-white flex items-center justify-center p-10 overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] group-hover:shadow-[0_20px_60px_-10px_rgba(64,1,12,0.1)] transition-all duration-700 rounded-sm">
        <div className={`absolute inset-0 bg-gradient-to-tr ${product.accentFrom} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
        <div className={`absolute w-1/2 h-1/2 ${product.accentGlow} blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-1000`}></div>
        <img
          alt={product.name}
          className="relative z-10 h-full object-contain mix-blend-multiply transition-transform duration-1000 group-hover:scale-110"
          src={product.image}
          draggable={false}
        />
        {/* Hover overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-center translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-white/60 backdrop-blur-md">
          <button className="w-full bg-primary text-on-primary py-3 font-label text-[9px] tracking-[0.3em] uppercase hover:bg-primary-container transition-colors">
            Thêm vào túi
          </button>
          <Link
            href={product.href}
            className="mt-2 text-[8px] font-label uppercase tracking-widest text-primary border-b border-primary/20 hover:border-primary pb-1 transition-colors"
          >
            Xem chi tiết
          </Link>
        </div>
      </div>
      <div className="mt-5 text-center">
        <p className="text-[9px] font-label uppercase tracking-[0.4em] text-secondary mb-1">
          {product.category} • {product.size}
        </p>
        <h4 className="text-lg font-headline text-primary mb-1">{product.name}</h4>
        <p className="font-headline text-primary text-sm opacity-80">{product.price}</p>
      </div>
    </div>
  );
}

export default function NewArrivalsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const animationRef = useRef<number | null>(null);
  const scrollPositionRef = useRef(0);
  const touchStartRef = useRef<{ x: number; scrollLeft: number } | null>(null);

  // Total width of a single set of products
  const CARD_WIDTH_DESKTOP = 300;
  const CARD_WIDTH_MOBILE = 260;
  const GAP = 32; // gap-8 = 2rem = 32px
  const SPEED = 0.5; // pixels per frame

  const getCardWidth = useCallback(() => {
    return window.innerWidth >= 768 ? CARD_WIDTH_DESKTOP : CARD_WIDTH_MOBILE;
  }, []);

  const getSingleSetWidth = useCallback(() => {
    const cardW = getCardWidth();
    return products.length * (cardW + GAP);
  }, [getCardWidth]);

  // Infinite scroll animation
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const animate = () => {
      if (!isPaused && !isDragging) {
        scrollPositionRef.current += SPEED;
        const singleSet = getSingleSetWidth();
        if (scrollPositionRef.current >= singleSet) {
          scrollPositionRef.current -= singleSet;
        }
        track.style.transform = `translateX(-${scrollPositionRef.current}px)`;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPaused, isDragging, getSingleSetWidth]);

  // Touch/drag handlers
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    touchStartRef.current = {
      x: clientX,
      scrollLeft: scrollPositionRef.current,
    };
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!touchStartRef.current || !isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const diff = touchStartRef.current.x - clientX;
    let newPos = touchStartRef.current.scrollLeft + diff;
    const singleSet = getSingleSetWidth();
    if (newPos < 0) newPos += singleSet;
    if (newPos >= singleSet) newPos -= singleSet;
    scrollPositionRef.current = newPos;
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${scrollPositionRef.current}px)`;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    touchStartRef.current = null;
  };

  // Navigation buttons
  const scrollBy = (direction: 'left' | 'right') => {
    const cardW = getCardWidth() + GAP;
    const singleSet = getSingleSetWidth();
    let target = scrollPositionRef.current + (direction === 'right' ? cardW : -cardW);
    if (target < 0) target += singleSet;
    if (target >= singleSet) target -= singleSet;

    // Smooth animated jump
    const start = scrollPositionRef.current;
    const diff = target - start;
    const duration = 400;
    const startTime = performance.now();

    const wasPaused = isPaused;
    setIsPaused(true);

    const animateJump = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      let current = start + diff * ease;
      if (current < 0) current += singleSet;
      if (current >= singleSet) current -= singleSet;
      scrollPositionRef.current = current;
      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(-${current}px)`;
      }
      if (progress < 1) {
        requestAnimationFrame(animateJump);
      } else {
        if (!wasPaused) setIsPaused(false);
      }
    };
    requestAnimationFrame(animateJump);
  };

  // Triple the products for seamless infinite appearance
  const displayProducts = [...products, ...products, ...products];

  return (
    <section className="py-40 bg-surface-container-low overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-[10px] font-label tracking-[0.4em] uppercase text-primary mb-4 block">
              Seasonal Edit
            </span>
            <h2 className="text-4xl md:text-5xl font-headline text-primary">Sản Phẩm Mới</h2>
          </div>
          <div className="flex items-center space-x-6">
            <div className="h-[1px] w-32 bg-outline-variant/30 hidden md:block"></div>
            <div className="flex space-x-3">
              <button
                onClick={() => scrollBy('left')}
                className="w-14 h-14 rounded-full border border-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all duration-500"
                aria-label="Previous"
              >
                <span className="material-symbols-outlined text-xl">chevron_left</span>
              </button>
              <button
                onClick={() => scrollBy('right')}
                className="w-14 h-14 rounded-full border border-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all duration-500"
                aria-label="Next"
              >
                <span className="material-symbols-outlined text-xl">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Track */}
      <div
        className="relative cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => { if (!isDragging) setIsPaused(false); }}
        onMouseDown={handleTouchStart}
        onMouseMove={handleTouchMove}
        onMouseUp={handleTouchEnd}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={trackRef}
          className="flex gap-8 pl-6 md:pl-[calc((100vw-1280px)/2+24px)] will-change-transform"
          style={{ width: 'max-content' }}
        >
          {displayProducts.map((product, index) => (
            <ProductCard key={`${product.id}-${index}`} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
