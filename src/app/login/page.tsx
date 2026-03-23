import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function LoginPage() {
  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left Column: Brand Immersive Editorial */}
      <section className="hidden lg:flex flex-col justify-between p-20 relative overflow-hidden bg-primary-container">
        {/* Decorative Fragmented Image Background */}
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
          <img alt="Premium perfume bottle in artistic lighting" className="w-full h-full object-cover" data-alt="Luxury perfume glass bottle with soft atmospheric shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGDNuH1b5I-h8JCrWyLvC9BLNcrk07xk7K1kljhNnEkvojxRjuMO4V8hX5yWfUGmilWhLxu8-_FGWvtf2pdglZvl89rltSC6VpfDMh4x75wlpB3sujFH_428h5xRdB3NWJbcn10o1Wjxs710wXn8Es09sTad6YUW7TOuJDdcI_u0N5_SpL1y0az03gJxttSVHv1kuFqbfkflSeD_xhaUkj32yvJKGH0s72kAcym5kF10pBfeyGVxA-Xwiq5mNYmJyYfKFdzss6cA"/>
        </div>
        <div className="relative z-10">
          <h1 className="font-headline text-5xl tracking-tighter text-surface uppercase font-bold leading-tight">
            FLORAISON
          </h1>
          <p className="font-headline text-surface mt-8 text-2xl max-w-md italic font-light leading-relaxed">
            "Khám phá dấu ấn cá nhân qua từng nốt hương tinh tế."
          </p>
        </div>
        <div className="relative z-10 flex items-end justify-between">
          <div className="text-surface-container-highest/60 text-xs uppercase tracking-[0.2em] font-label">
            Est. 2024 — Saigon Editorial
          </div>
          <div className="flex gap-4">
            <span className="w-12 h-[1px] bg-surface/30 self-center"></span>
            <p className="text-surface/80 text-sm">Nghệ thuật nước hoa cao cấp</p>
          </div>
        </div>
      </section>

      {/* Right Column: Authentication Form */}
      <section className="flex items-center justify-center p-8 md:p-12 lg:p-24 bg-surface">
        <div className="w-full max-w-md space-y-12">
          {/* Mobile Header */}
          <div className="lg:hidden text-center mb-8">
            <h1 className="font-headline text-3xl tracking-tighter text-primary uppercase font-bold">FLORAISON</h1>
          </div>
          
          <header>
            <h2 className="font-headline text-4xl text-on-background font-bold tracking-tight mb-2">Xin chào bạn</h2>
            <p className="text-secondary font-light">Chào mừng bạn trở lại với không gian của sự sang trọng.</p>
          </header>
          
          {/* Form Section */}
          <div className="space-y-8">
            {/* Tab Switcher (Subtle Tonal Shift) */}
            <div className="flex border-b border-outline-variant/15">
              <button className="pb-4 pr-8 text-sm font-label uppercase tracking-widest text-primary border-b border-primary">
                Đăng nhập
              </button>
              <button className="pb-4 px-8 text-sm font-label uppercase tracking-widest text-secondary hover:text-primary transition-colors">
                Đăng ký tài khoản
              </button>
            </div>
            
            <form className="space-y-6">
              {/* Email Input */}
              <div className="floating-label-group">
                <input className="block w-full px-0 py-4 bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary text-on-surface placeholder-transparent transition-all" id="email" placeholder=" " required type="email"/>
                <label className="font-label text-xs uppercase tracking-widest text-secondary/60" htmlFor="email">Email đăng nhập</label>
              </div>
              
              {/* Password Input */}
              <div className="floating-label-group">
                <input className="block w-full px-0 py-4 bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary text-on-surface placeholder-transparent transition-all" id="password" placeholder=" " required type="password"/>
                <label className="font-label text-xs uppercase tracking-widest text-secondary/60" htmlFor="password">Mật khẩu</label>
              </div>
              
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input className="w-4 h-4 rounded-sm border-outline-variant text-primary focus:ring-primary/20" type="checkbox"/>
                  <span className="text-sm text-secondary">Ghi nhớ tôi</span>
                </label>
                <Link className="text-sm text-primary hover:underline underline-offset-4 decoration-primary/30 transition-all italic" href="#">
                  Quên mật khẩu?
                </Link>
              </div>
              
              <div className="pt-4 space-y-4">
                <button className="w-full bg-primary text-on-primary py-5 rounded-lg font-label uppercase tracking-[0.2em] text-xs font-bold hover:bg-primary-container transition-all duration-300 shadow-lg shadow-primary/10" type="submit">
                  Đăng nhập
                </button>
                
                <div className="relative flex items-center py-4">
                  <div className="flex-grow border-t border-outline-variant/20"></div>
                  <span className="flex-shrink mx-4 text-secondary text-[10px] uppercase tracking-widest">Hoặc đăng nhập qua</span>
                  <div className="flex-grow border-t border-outline-variant/20"></div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-2 py-3 border border-outline-variant/20 hover:bg-surface-container-low transition-colors rounded-lg" type="button">
                    <img alt="Google" className="w-4 h-4 grayscale contrast-125" data-alt="Google G icon in grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIVxN-PEVQBNUdCtBCGEuiazugrrDKWMU0NVRCSrv5IhtlwA3hG_M3vv2CRVzE0PxUMFYdfMsH-GYzYAlBUE45r7HNOOVdyMon8Ri5JAHKOn8ihsNmiY2S-MhDLHbUvvuK9jzMlToIFe6zMjSKBpOkKsrliEQecj8-i5oYs0cLC7a2Xv-jwYQab5gTF_v0G4y_Vbswg-EwqWHi4O2sudGFMxnmqAn7JSheOPSNnqj3hDwElLtBthfjK2T7-MQN21vkd8lruAE1nQ"/>
                    <span className="text-xs font-label uppercase tracking-widest text-on-surface">Google</span>
                  </button>
                  <button className="flex items-center justify-center gap-2 py-3 border border-outline-variant/20 hover:bg-surface-container-low transition-colors rounded-lg" type="button">
                    <span className="material-symbols-outlined text-sm">brand_awareness</span>
                    <span className="text-xs font-label uppercase tracking-widest text-on-surface">Facebook</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
          
          <footer className="pt-8 text-center">
            <p className="text-xs text-secondary/60 uppercase tracking-widest font-label">
              Trở lại <Link className="text-on-surface hover:text-primary transition-colors underline-offset-4 underline" href="/">Cửa hàng</Link>
            </p>
          </footer>
        </div>
      </section>

      {/* Fragmented Visual Accent (Bottom Right Corner) */}
      <div className="fixed bottom-12 right-12 hidden xl:block w-32 h-40 pointer-events-none z-0">
        <div className="absolute inset-0 bg-surface-container-high border border-outline-variant/10 translate-x-4 translate-y-4"></div>
        <div className="absolute inset-0 overflow-hidden border border-outline-variant/10">
          <img alt="Flower petals in water" className="w-full h-full object-cover grayscale opacity-50" data-alt="Monochrome macro shot of delicate flower petals" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8ASVjqmn4WMtRbmkn8VUzVFyBSsW9LPF8C-bJAnveH7WMLu2gbYYYdZN6Wi9AX9u9AuPtRkym1DTpqZakXPp7u3SK6iKVgWRRwT4XPTg9bkdB5RXwj_9r46CI7zvfYCoNY2X8i5xKZkZvOzr4SamrBft3qWoE-5Pd9Zm2IcaU4XpN5E1350qXj3smHuhKRehS0DU58kFZ1XQcO_WBA7IDlfXTVvG22w174QN_p4bw1XTlxc8qrZOT8rWWVoFIZFwzex9MFwi8Pg"/>
        </div>
      </div>
    </main>
  );
}
