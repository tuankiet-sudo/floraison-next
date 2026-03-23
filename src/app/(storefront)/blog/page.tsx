import React from 'react';
import Link from 'next/link';

export default function BlogListingPage() {
  return (
    <main className="pt-32 pb-24 px-6 md:px-12 max-w-[1600px] mx-auto flex-1">
      {/* Hero Editorial Section */}
      <header className="mb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-7">
          <div className="relative group overflow-hidden">
            <div className="aspect-[16/9] bg-surface-container-high overflow-hidden">
              <img alt="Luxury perfume bottle on silk fabric" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Luxury perfume bottle resting on draped cream silk fabric" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMZHg_U9PXLFcosgrQ-FiboBl0ZFVOArXVa5ZKSsduRDhdgymz5Hm_tYxGnohVGnF7tb7NJRWsWsCwJAcKeDPbWAip19AM7D91BAGc9e4sstwe33pNSpuiQ6B_DThqMHltaUHRv4PUKM2zdyrskbRz8mbKYAcMKvC8l4r6Tn_ka05KY9nwznI4CZy4_Lo_dTjH1WQ91pvY0VEpmOmLoRVZZdoEKKvjYwoX33L1vDqoxYfq2k1YInWf_o0CO9H4tEsmJxPmIKR1pg"/>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-30"></div>
          </div>
        </div>
        <div className="lg:col-span-5 pb-4">
          <span className="text-[0.75rem] font-medium tracking-[0.1em] text-secondary uppercase mb-4 block">Tiêu điểm tháng này</span>
          <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight mb-6 text-primary tracking-tight">
            Nghệ thuật chọn mùi hương phù hợp với tâm hồn
          </h1>
          <p className="text-lg text-secondary leading-relaxed mb-8 max-w-md">
            Mùi hương không chỉ là một phụ kiện, nó là bản tuyên ngôn của cá tính và cảm xúc bên trong mỗi người.
          </p>
          <Link className="inline-block text-primary text-[0.75rem] font-bold tracking-[0.1em] uppercase border-b border-primary/30 pb-1 hover:border-primary transition-all" href="/blog/nghe-thuat-chon-mui-huong">
            Đọc tiếp
          </Link>
        </div>
      </header>
      
      {/* Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
        
        {/* Article 1 */}
        <article className="flex flex-col group">
          <Link href="/blog/hanh-trinh-huong-thom" className="relative aspect-[4/5] mb-8 overflow-hidden bg-surface-container-low block">
            <img alt="Vintage perfume bottles collection" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" data-alt="Collection of minimalist glass perfume bottles on a textured surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyWTVdtqXn1VX98FPWf0xE1FRjmAiWFV4_s_GE0I6mFIF2li3ykQqx-U3BFq0StaJYepPbRluxRG4p4jRy_jYkW-XTBCv_asP3-szq1WmIQsO8U_DHUmMz2D6RKMZs5hOBZfT31cNzq6_aFJZHi8Tv29tiVORqz3n4d89uowyGe490Npa8nedaqJQeRU5trUvNYeHlfwLZU5Sbk_5GqOpATkXhUGDKr08aGse2IgP3bgRS7mKZn9n7AMo15ZxATGJ7bIACjYf7-A"/>
            <div className="absolute top-4 left-4 pointer-events-none">
              <span className="bg-surface/90 backdrop-blur-md px-3 py-1 text-[0.65rem] font-bold tracking-widest uppercase text-primary">Lịch sử</span>
            </div>
          </Link>
          <div className="px-2 block">
            <Link href="/blog/hanh-trinh-huong-thom">
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">Hành trình hương thơm qua các thời đại</h3>
            </Link>
            <p className="text-secondary leading-relaxed text-sm mb-6 line-clamp-3">
              Khám phá nguồn gốc của những nốt hương kinh điển và cách chúng định hình ngành công nghiệp nước hoa hiện đại từ những năm 1920.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[0.7rem] uppercase tracking-tighter text-secondary/60 italic">15.10.2024 — 6 min read</span>
              <Link href="/blog/hanh-trinh-huong-thom">
                <span className="material-symbols-outlined text-primary text-xl" data-icon="arrow_outward">arrow_outward</span>
              </Link>
            </div>
          </div>
        </article>
        
        {/* Article 2 */}
        <article className="flex flex-col group md:mt-16">
          <Link href="/blog/bi-mat-hoa-nhai" className="relative aspect-[4/5] mb-8 overflow-hidden bg-surface-container-low block">
            <img alt="Botanical ingredients for perfume" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Close up of jasmine flowers and citrus peels for extraction" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDL6vDuPsqEwh4hQS8Em8lprVwIqClLB-UJ9xBQr1bKdNOGFpNaQfBaboLxtXo8eRMFxDCHKIDerzwxLrak7MMyUlEs7JifcQ240IaEhJpS8fLBDQOqIHkEkmQAqt_FKWH4QOQgiDoFtZ2ydDY4RJMk7I6SY4CFjtqPUe4dPAp19tlwBRnr9b45EInOGxSk905MnkCS-QfYt_djeH4Fa6MDTQdfQ7EmMSICcIv7UP_2GxvKXoxhSXFjHSMvw4K6ZblMKlf-oHfsA"/>
            <div className="absolute top-4 left-4 pointer-events-none">
              <span className="bg-surface/90 backdrop-blur-md px-3 py-1 text-[0.65rem] font-bold tracking-widest uppercase text-primary">Nguyên liệu</span>
            </div>
          </Link>
          <div className="px-2 block">
            <Link href="/blog/bi-mat-hoa-nhai">
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">Bí mật đằng sau nốt hương nhài tinh khiết</h3>
            </Link>
            <p className="text-secondary leading-relaxed text-sm mb-6 line-clamp-3">
              Tại sao hoa nhài thu hoạch vào lúc bình minh lại mang đến hương thơm quyến rũ và đắt giá nhất trong các dòng nước hoa Floraison?
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[0.7rem] uppercase tracking-tighter text-secondary/60 italic">12.10.2024 — 4 min read</span>
              <Link href="/blog/bi-mat-hoa-nhai">
                <span className="material-symbols-outlined text-primary text-xl" data-icon="arrow_outward">arrow_outward</span>
              </Link>
            </div>
          </div>
        </article>

        {/* Article 3 */}
        <article className="flex flex-col group">
          <Link href="/blog/cach-luu-giu-huong-thom" className="relative aspect-[4/5] mb-8 overflow-hidden bg-surface-container-low block">
            <img alt="Perfume being sprayed in slow motion" className="w-full h-full object-cover group-hover:translate-y-[-5%] transition-transform duration-500" data-alt="Artistic capture of perfume mist particles in soft morning light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzuuT9GvPCYsMj_NDn8OW0JPP_ksbvzNKiq2Qic-3LW_Jkc5SLAi8oUC5jshs2GWYNUcOyBK2egeCVuGLR_zn8m34aykJEBpsu1KTuCQiMl_u551vEjzmmdmvxYstWAl-1A5OLHbDkv-PODenMbgA52SQwcs31tGeRRAUeSZ63FAP4zQ0gpUhgpp41lmbjh6uPKnwJU-LLB0nq7Tmf0ySN43lgrAf8PpCEv-C7y8RAby716KtpHOsJduKeT3wbUWPV0N0wMRnWbg"/>
            <div className="absolute top-4 left-4 pointer-events-none">
              <span className="bg-surface/90 backdrop-blur-md px-3 py-1 text-[0.65rem] font-bold tracking-widest uppercase text-primary">Cẩm nang</span>
            </div>
          </Link>
          <div className="px-2 block">
            <Link href="/blog/cach-luu-giu-huong-thom">
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">Cách lưu giữ hương thơm suốt cả ngày dài</h3>
            </Link>
            <p className="text-secondary leading-relaxed text-sm mb-6 line-clamp-3">
              Những vị trí "vàng" trên cơ thể và kỹ thuật xịt nước hoa để hương thơm luôn thoang thoảng bên bạn mà không gây nồng gắt.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[0.7rem] uppercase tracking-tighter text-secondary/60 italic">08.10.2024 — 5 min read</span>
              <Link href="/blog/cach-luu-giu-huong-thom">
                <span className="material-symbols-outlined text-primary text-xl" data-icon="arrow_outward">arrow_outward</span>
              </Link>
            </div>
          </div>
        </article>

        {/* Article 4 */}
        <article className="flex flex-col group lg:mt-[-4rem]">
          <Link href="/blog/huong-go" className="relative aspect-[4/5] mb-8 overflow-hidden bg-surface-container-low block">
            <img alt="Perfume bottle on wooden table" className="w-full h-full object-cover transition-all duration-700" data-alt="Elegant perfume bottle on a dark wood surface with soft shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCByOY8zonWuVFXfWYBZJ8ruBbHMhLFRTxRMyq_ChcyRl1rE0R9s3Xbf8VeXQ-BDaeZBm3T21TMtpsIZkEw-bQkoNQwLACnj5jBaFyo-I3bVe5gF79CgFeTzgIMRBCHO3YqVse1cl2Tg9qmseHZHHvZuQV039bBRuR78wm_BNR4-T_mCxWI-91YJ-oB5GlFzd6dZyX-X7J5OPzi4dKTV11O0AI8sXk948y3Nw4f2E2jfG2-_BHRG9p1KQMqac48T_Nw7QXedC6Lkw"/>
            <div className="absolute top-4 left-4 pointer-events-none">
              <span className="bg-surface/90 backdrop-blur-md px-3 py-1 text-[0.65rem] font-bold tracking-widest uppercase text-primary">Phong cách</span>
            </div>
          </Link>
          <div className="px-2 block">
            <Link href="/blog/huong-go">
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">Hương gỗ: Sự tĩnh lặng của quý tộc</h3>
            </Link>
            <p className="text-secondary leading-relaxed text-sm mb-6 line-clamp-3">
              Vẻ đẹp của gỗ đàn hương và tuyết tùng trong việc xây dựng hình ảnh một người phụ nữ độc lập, tri thức và đầy bí ẩn.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[0.7rem] uppercase tracking-tighter text-secondary/60 italic">05.10.2024 — 7 min read</span>
              <Link href="/blog/huong-go">
                <span className="material-symbols-outlined text-primary text-xl" data-icon="arrow_outward">arrow_outward</span>
              </Link>
            </div>
          </div>
        </article>

        {/* Article 5 */}
        <article className="flex flex-col group md:mt-24 lg:mt-0">
          <Link href="/blog/nuoc-hoa-niche" className="relative aspect-[4/5] mb-8 overflow-hidden bg-surface-container-low block">
            <img alt="Abstract olfactory art" className="w-full h-full object-cover transition-all duration-500 hover:scale-105" data-alt="Abstract golden liquid swirls representing perfume base notes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDML7pW0k7Nw3-JAyknKUItQeEoz7kCyZY8hxyzIid6CllUabkaIRw4inVJV9tmGoLCs4sOLC1lDT9UaCsrs1J8FW4XIaMQ5AfQCIO0OnxPtL0ORyx8sGAS6XbanxrKzVP6dQlE84rqz42QlOgwljjRLRcYmhWCa_Upil_0uo3mf96pzmBdlvzrsw0bgUmDQb9Mu9_OEJ_bzDcTF1CTvDqPc4xgNtI4mSxLMurJpqdtn0q_vw7cYJP2b5_49cVaxweEdCfi4LrMBQ"/>
            <div className="absolute top-4 left-4 pointer-events-none">
              <span className="bg-surface/90 backdrop-blur-md px-3 py-1 text-[0.65rem] font-bold tracking-widest uppercase text-primary">Xu hướng</span>
            </div>
          </Link>
          <div className="px-2 block">
            <Link href="/blog/nuoc-hoa-niche">
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">Nước hoa Niche: Khi mùi hương là bản sắc</h3>
            </Link>
            <p className="text-secondary leading-relaxed text-sm mb-6 line-clamp-3">
              Định nghĩa lại sự xa xỉ trong thế giới mùi hương - không dành cho đám đông, chỉ dành cho những tâm hồn đồng điệu.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[0.7rem] uppercase tracking-tighter text-secondary/60 italic">01.10.2024 — 8 min read</span>
              <Link href="/blog/nuoc-hoa-niche">
                <span className="material-symbols-outlined text-primary text-xl" data-icon="arrow_outward">arrow_outward</span>
              </Link>
            </div>
          </div>
        </article>

        {/* Newsletter Subscription (Asymmetric Card) */}
        <div className="lg:mt-20 flex items-center justify-center p-8 border border-outline-variant/20 bg-surface-container-low relative">
          <div className="text-center">
            <span className="material-symbols-outlined text-4xl text-primary mb-4" data-icon="mail">mail</span>
            <h3 className="text-xl font-headline font-bold mb-4">Đăng ký bản tin hương thơm</h3>
            <p className="text-sm text-secondary mb-6 px-4">Nhận những câu chuyện về nghệ thuật khứu giác và ưu đãi độc quyền hàng tuần.</p>
            <div className="relative border-b border-outline-variant/40 pb-2 mb-6">
              <input className="w-full bg-transparent border-none focus:ring-0 text-sm text-on-surface placeholder-secondary/40 px-0" placeholder="Email của bạn" type="email"/>
            </div>
            <button className="w-full bg-primary text-on-primary py-3 text-[0.7rem] font-bold tracking-widest uppercase hover:bg-primary-container transition-colors">Gửi đi</button>
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="mt-24 flex justify-center items-center space-x-4">
        <span className="material-symbols-outlined text-secondary cursor-pointer hover:text-primary" data-icon="chevron_left">chevron_left</span>
        <span className="text-sm font-bold text-primary px-3 py-1 border-b-2 border-primary">01</span>
        <span className="text-sm text-secondary px-3 py-1 hover:text-primary cursor-pointer">02</span>
        <span className="text-sm text-secondary px-3 py-1 hover:text-primary cursor-pointer">03</span>
        <span className="material-symbols-outlined text-secondary cursor-pointer hover:text-primary" data-icon="chevron_right">chevron_right</span>
      </div>
    </main>
  );
}
