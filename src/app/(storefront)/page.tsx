import React from 'react';
import Link from 'next/link';
import { FadeIn, StaggerContainer, StaggerItem, ScaleIn } from '@/components/animations';
import NewArrivalsCarousel from '@/components/NewArrivalsCarousel';
import { getDictionary } from '@/i18n/server';

export default async function Home() {
  const dict = await getDictionary();
  return (
    <main>
      {/* Hero Section */}
      <header className="relative w-full h-[120vh] min-h-[900px] flex items-center overflow-hidden bg-surface-container-low">
        <div className="absolute inset-0 z-0">
          <img alt="Forest Background" className="w-full h-full object-cover opacity-40 grayscale-[0.3]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJZX9ZVn8uDYu4F0W5i95FsY45f-9ayxa3aC7PPg7HK7hjOQCLRXERI5kRFapTXxKGVUH11SWs1hZcpczwjRKwiNAr6GGvpCyeuWc9HtkWZl7lj2k2sTadaN6I0faGbYiGI_Yzk1F7TavuTEOfrrgRjmEG0YyqdrDlB-X3QAuyZqv9rP8NqMusnOs1616S916YSYY8yWuP3XPsMZKZMI6Vbur7hlPTtYDGbzJmUt8fUTX8rLY36iLgk6nW6VI7bV1ZCsx2BFG7lw"/>
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center h-full pt-20">
          <FadeIn delay={0.6} direction="right" className="absolute top-40 left-10 hidden lg:block">
            <p className="font-headline italic text-primary/40 text-sm tracking-widest vertical-rl rotate-180">{dict.home.heroSubtitle}</p>
            <div className="h-20 w-[1px] bg-primary/20 mx-auto mt-4"></div>
          </FadeIn>
          <StaggerContainer className="w-full md:w-1/2 space-y-12" delayChildren={0.2}>
            <StaggerItem className="space-y-4">
              <span className="inline-block text-[10px] font-label tracking-[0.4em] uppercase text-primary border-l-2 border-primary pl-4">{dict.home.heroTag}</span>
              <h1 className="text-6xl md:text-8xl lg:text-[100px] font-headline text-primary leading-[0.9] tracking-tighter">
                {dict.home.heroTitle1} <br/>
                <span className="italic font-light ml-8 md:ml-20">{dict.home.heroTitle2}</span> <br/>
                <span className="block">{dict.home.heroTitle3}</span>
              </h1>
            </StaggerItem>
            <StaggerItem className="max-w-md space-y-8">
              <p className="text-secondary leading-relaxed font-body text-lg border-l border-outline-variant/30 pl-6">
                {dict.home.heroDesc}
              </p>
              <div className="flex items-center space-x-12">
                <button className="group relative flex items-center bg-primary text-on-primary px-10 py-5 font-label text-[10px] tracking-[0.3em] uppercase transition-all hover:bg-primary-container shadow-2xl overflow-hidden">
                  <span className="relative z-10">{dict.home.exploreNow}</span>
                  <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
                </button>
                <div className="flex items-center space-x-4">
                  <span className="text-[10px] font-label tracking-widest uppercase text-primary">{dict.home.viewCollection}</span>
                  <span className="material-symbols-outlined text-primary animate-bounce">arrow_right_alt</span>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
          <FadeIn delay={0.4} direction="left" className="w-full md:w-1/2 relative mt-20 md:mt-0 flex justify-center items-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square rounded-full border border-primary/5 -z-10"></div>
            <div className="relative w-3/4 aspect-[3/4] group">
              <div className="absolute -inset-4 border border-outline-variant/20 -z-10 transition-transform duration-700 group-hover:scale-105"></div>
              <div className="absolute top-10 -right-10 w-full h-full bg-surface-container-high -z-20"></div>
              <img alt="Premium Perfume Bottle" className="w-full h-full object-cover shadow-2xl grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTtvIRQMEwwnXAMlyXcbr8GfcjhwHzk4PaJoJzQku9hlvsV1yV19yuprniYw0bQ8CPdg2T5Knz3tt5XjJgusNefvEhx5upmfmvU_z5tK026rV185hc38gK9lhi6LpGZXFTRJQcv0MTUYPp0JYrAdxsLjqcFabvH_esWzIX31uqL7C1a7Nzktxq-elA3LZnrn9XI-fRuY9KspGL-OxzKp7GI6HqReani0JlRAExLEqJgHmmAgNHgFjR6PYZqCh-2pnWpqDsxBr0GA"/>
              <div className="absolute bottom-12 -left-16 bg-white/80 backdrop-blur-md p-8 shadow-2xl max-w-[240px] border border-outline-variant/10">
                <p className="font-headline italic text-primary text-2xl leading-tight">{dict.home.quote}</p>
                <div className="mt-4 flex items-center space-x-2">
                  <div className="w-8 h-[1px] bg-primary/30"></div>
                  <span className="text-[8px] font-label tracking-widest uppercase text-secondary">{dict.home.topNote}</span>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-[1px] h-40 bg-gradient-to-b from-primary/30 to-transparent"></div>
            <div className="absolute bottom-0 left-1/4 w-40 h-[1px] bg-gradient-to-r from-transparent to-primary/30"></div>
          </FadeIn>
        </div>
        <FadeIn delay={1} direction="up" className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4">
          <span className="text-[9px] font-label tracking-[0.5em] uppercase text-primary/60">{dict.home.scrollDown}</span>
          <div className="scroll-line"></div>
        </FadeIn>
      </header>

      {/* Editorial Featured Collections Section */}
      <section className="py-40 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <FadeIn className="flex flex-col md:flex-row justify-between items-start mb-32">
            <div className="max-w-2xl">
              <span className="text-[10px] font-label tracking-[0.4em] uppercase text-primary mb-4 block">{dict.home.heritage}</span>
              <h2 className="text-5xl md:text-7xl font-headline text-primary mb-8 leading-[1.1]">{dict.home.featuredColl} <br/><span className="italic font-light">{dict.home.featuredCollItalic}</span></h2>
              <p className="text-secondary font-body text-lg leading-relaxed max-w-lg">{dict.home.featuredDesc}</p>
            </div>
            <div className="mt-12 md:mt-0">
              <Link className="group flex items-center space-x-4 text-xs font-label tracking-[0.3em] uppercase text-primary border-b border-primary/20 pb-2 hover:border-primary transition-all" href="/products">
                <span>{dict.home.viewAll}</span>
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
          </FadeIn>

          {/* Asymmetrical Grid Layout */}
          <div className="relative grid grid-cols-12 gap-y-24 md:gap-y-0">
            {/* Collection 1: Large Left */}
            <FadeIn direction="up" className="col-span-12 md:col-span-7 relative group z-10">
              <div className="relative overflow-hidden aspect-[4/5] bg-surface-container-low shadow-2xl">
                <img alt="Collection Moonlight" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs7wSlgltMDMYswwyd7AvK4MJ_3keFDfhx7pb0VDK99ZSrhDl49fyIcSFDioGLj8jRDaRrUhhqsDX7u5tdwuiZUWaP3J-7QOzdAKo9PGQRQK2xb9n3wROeHuE0yv91D_H9f080sW5Z-6-p3Abny-kB-vY0CkHFwUgDbzHU0agVkqBTB9r1SWpJHov_HB_HdOhAPNQueJvdws8JzUdMpqbpQHyKrK9hRC9-HfKpSvBf2qV-b7Z3DUaifOA6rhH4C2olljs0-_m37Q"/>
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
              <div className="md:absolute -bottom-16 -right-16 bg-background p-10 max-w-sm shadow-xl md:group-hover:-translate-y-4 transition-transform duration-500">
                <p className="text-[10px] font-label uppercase tracking-[0.4em] text-secondary mb-3">Floral • Woody</p>
                <h3 className="text-3xl font-headline text-primary mb-4">Ánh Trăng Phố Hội</h3>
                <p className="text-sm text-secondary font-body leading-relaxed mb-6">Lấy cảm hứng từ ánh trăng vàng huyền ảo rọi trên mái ngói cổ kính của Hội An, hòa quyện hương hoa nhài và gỗ đàn hương quý hiếm.</p>
                <Link className="text-[9px] font-label uppercase tracking-widest text-primary border-b border-primary/30 hover:border-primary pb-1 transition-colors" href="/products/anh-trang-pho-hoi">{dict.home.discoverDet}</Link>
              </div>
            </FadeIn>

            {/* Collection 2: Medium Right Top (Overlapping) */}
            <FadeIn direction="left" delay={0.2} className="col-span-12 md:col-start-9 md:col-span-4 md:mt-[-120px] relative group">
              <div className="relative overflow-hidden aspect-[3/4] bg-surface-container-high shadow-lg">
                <img alt="Collection Forest" className="w-full h-full object-cover grayscale-[0.4] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJZX9ZVn8uDYu4F0W5i95FsY45f-9ayxa3aC7PPg7HK7hjOQCLRXERI5kRFapTXxKGVUH11SWs1hZcpczwjRKwiNAr6GGvpCyeuWc9HtkWZl7lj2k2sTadaN6I0faGbYiGI_Yzk1F7TavuTEOfrrgRjmEG0YyqdrDlB-X3QAuyZqv9rP8NqMusnOs1616S916YSYY8yWuP3XPsMZKZMI6Vbur7hlPTtYDGbzJmUt8fUTX8rLY36iLgk6nW6VI7bV1ZCsx2BFG7lw"/>
              </div>
              <div className="mt-8">
                <p className="text-[10px] font-label uppercase tracking-[0.4em] text-secondary mb-2">Mossy • Green</p>
                <h3 className="text-2xl font-headline text-primary">Rừng Sương Tây Bắc</h3>
                <p className="text-sm text-secondary font-body mt-4 leading-relaxed italic">"Hơi thở nồng nàn của núi rừng ẩn hiện trong màn sương mờ sương bạc."</p>
              </div>
            </FadeIn>

            {/* Collection 3: Horizontal Bottom Right */}
            <FadeIn direction="up" delay={0.3} className="col-span-12 md:col-start-6 md:col-span-6 md:mt-40 relative group">
              <div className="relative overflow-hidden aspect-[16/9] bg-surface-container shadow-xl">
                <img alt="Collection Sea" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPPSycex2krEg3_w-_7f58fjW-aKZYofpl9lbxoc3EshhppuHPCZTuG8tjD8DTwewC1rRyCzE9WB9eZIhP8DP9y-rTjyFOQ6l-cMjX7VjRX5CKyClUovZ0OAqIjEpfu3OYGlObO55J0X7HD48gJehXp-QlFDu57IHEBR9ljEWSInjvZaDvI7JvLrqb4fK0XV0L7NG3gAFu3024l-HJgoHC4R493pA2ppeGxxF7iAgl659C4WOe3WICcN7pGB6PJZBH7v8xVlBZGA"/>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-12">
                  <div className="text-white">
                    <p className="text-[10px] font-label uppercase tracking-[0.5em] mb-2">Fresh • Ozonic</p>
                    <h3 className="text-4xl font-headline italic">Biển Vắng Nha Trang</h3>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Background Decorative Text */}
            <div className="absolute -left-20 top-1/2 -rotate-90 hidden lg:block opacity-[0.03] select-none pointer-events-none">
              <span className="text-[180px] font-headline font-bold text-primary whitespace-nowrap">SIGNATURE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Premium New Arrivals Carousel */}
      <NewArrivalsCarousel />

      {/* Blog Preview (Editorial Section) */}
      <section className="py-32 bg-surface-container-highest/30">
        <div className="container mx-auto px-6">
          <FadeIn direction="up">
            <h2 className="text-center text-4xl font-headline text-primary mb-20 tracking-tight">{dict.home.editorial}</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <FadeIn direction="up" className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/2 aspect-square overflow-hidden">
                <img alt="Blog Image" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpYjw7_q-dKN5EOYMYnXTSEV-Sux6zXJoEserzlKAbjelsc4VNiwlfsCtOD3YitMsI8EkoiRycqLzbefIChwer7zxcZ_hUd_X_989zazmO2TFevaTAbWEXIrvFiIIlFvcTD6t0ylItIkFXTv8380HZv-gz80C1JpWE6T253a2liagfl2qFJq6Dz4Cil_GSIjrsqIz_eeYKWgb7IJmK2BPDJJURpIGE4M_Z7hCORzlzX8_Go8Ue2ywcgssMVomKeSTWvrC5BXOJ0g"/>
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                <span className="text-[10px] font-label uppercase tracking-widest text-secondary">Hương Liệu • 12.04.2024</span>
                <h3 className="text-2xl font-headline text-primary leading-snug">Nghệ thuật chiết xuất tinh dầu từ Hoa Nhài đêm</h3>
                <p className="text-secondary text-sm leading-relaxed line-clamp-3">Khám phá quy trình tỉ mỉ đằng sau những giọt hương quý hiếm được thu hoạch dưới ánh trăng...</p>
                <Link className="inline-block text-[10px] font-label uppercase tracking-[0.2em] text-primary border-b border-primary/20 hover:border-primary transition-all" href="/blog/nghe-thuat-chiet-xuat-tinh-dau">{dict.home.readMore}</Link>
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col md:flex-row gap-8 items-center md:mt-12">
              <div className="w-full md:w-1/2 aspect-square overflow-hidden order-1 md:order-2">
                <img alt="Blog Image 2" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGfrTJuJTmixPKkK3mKwHbWQA7_X0SuZBLqSpw58Lj6LWE56uxOMrr61z4c8jFJL4MCcy2FGbAE74cv6dOIvJTJ6MHfYxXjJ7Smrt1v_vl24El8WGk74jexjnhp0M7xJdUqvuN-hlOIllpcGwGxz8adPpGkMtefZfxt2y1R-toRGmgR3ujuKOZNj9U7W8IrIvLEhV1bxzlcypiYAPrF7vDJKHWerveexjyS952FOc7OroLKB7cnMD81OQMfcGYddNo76XWn-CNlw"/>
              </div>
              <div className="w-full md:w-1/2 space-y-4 order-2 md:order-1 text-right">
                <span className="text-[10px] font-label uppercase tracking-widest text-secondary">Phong Cách • 08.04.2024</span>
                <h3 className="text-2xl font-headline text-primary leading-snug">Cách chọn mùi hương theo tâm trạng mỗi ngày</h3>
                <p className="text-secondary text-sm leading-relaxed line-clamp-3">Mùi hương không chỉ là phụ kiện, nó còn là ngôn ngữ biểu đạt cảm xúc thầm lặng nhưng đầy uy lực...</p>
                <Link className="inline-block text-[10px] font-label uppercase tracking-[0.2em] text-primary border-b border-primary/20 hover:border-primary transition-all" href="/blog/cach-chon-mui-huong">{dict.home.readMore}</Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Brand Carousel */}
      <section className="py-20 bg-background border-y border-outline-variant/10">
        <StaggerContainer className="container mx-auto px-6">
          <div className="flex flex-wrap justify-between items-center opacity-30 gap-8 grayscale">
            <StaggerItem><span className="text-2xl font-serif tracking-tighter">CHANEL</span></StaggerItem>
            <StaggerItem><span className="text-2xl font-serif tracking-widest">DIOR</span></StaggerItem>
            <StaggerItem><span className="text-2xl font-serif italic">Guerlain</span></StaggerItem>
            <StaggerItem><span className="text-2xl font-serif tracking-tighter uppercase">Diptyque</span></StaggerItem>
            <StaggerItem><span className="text-2xl font-serif tracking-widest uppercase">Byredo</span></StaggerItem>
            <StaggerItem><span className="text-2xl font-serif uppercase">Le Labo</span></StaggerItem>
          </div>
        </StaggerContainer>
      </section>

      {/* Policies */}
      <section className="py-24 bg-surface-container-low">
        <StaggerContainer className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          <StaggerItem className="space-y-4">
            <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
            <h4 className="font-label text-xs tracking-widest uppercase text-primary">{dict.home.policies.authentic}</h4>
            <p className="text-secondary text-xs leading-relaxed">{dict.home.policies.authenticDesc}</p>
          </StaggerItem>
          <StaggerItem className="space-y-4">
            <span className="material-symbols-outlined text-primary text-3xl">local_shipping</span>
            <h4 className="font-label text-xs tracking-widest uppercase text-primary">{dict.home.policies.shipping}</h4>
            <p className="text-secondary text-xs leading-relaxed">{dict.home.policies.shippingDesc}</p>
          </StaggerItem>
          <StaggerItem className="space-y-4">
            <span className="material-symbols-outlined text-primary text-3xl">redeem</span>
            <h4 className="font-label text-xs tracking-widest uppercase text-primary">{dict.home.policies.gift}</h4>
            <p className="text-secondary text-xs leading-relaxed">{dict.home.policies.giftDesc}</p>
          </StaggerItem>
          <StaggerItem className="space-y-4">
            <span className="material-symbols-outlined text-primary text-3xl">support_agent</span>
            <h4 className="font-label text-xs tracking-widest uppercase text-primary">{dict.home.policies.support}</h4>
            <p className="text-secondary text-xs leading-relaxed">{dict.home.policies.supportDesc}</p>
          </StaggerItem>
        </StaggerContainer>
      </section>
    </main>
  );
}
