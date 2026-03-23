import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FadeIn, StaggerContainer, StaggerItem, ScaleIn } from '@/components/animations';

export default function AboutPage() {
  return (
    <main className="flex-1 w-full">
      {/* Hero Section */}
      <section className="relative h-[921px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/20 z-10"></div>
          <img alt="Editorial Perfume Story" className="w-full h-full object-cover" data-alt="Luxury perfume bottle among silk fabrics and morning light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjp2RsRcyFeWlbkz9WSBz5UedxCGPFLRvcPBDNcW6jtwunVPtliUALsDTllrzOT7G0sEZkBKH1mbwMhafGlpocykTSjW2EhAQdPcjE-EjZP1cTsHho9mzW3aV27uQQBX92rnMkYC32R-80JblCrqyOEluEN1AdZrGuLQsRk2tLhhipV0W0B9RAlw27iBYy0gIkc17EbtgWGH4VD461rTLV_PeGlJxyFxUteBFKzJBVkLXiXSJxwjHh4haEpKJlqXvtelCpyjA_mw"/>
        </div>
        <FadeIn delay={0.2} direction="up" className="container mx-auto px-6 relative z-20 mt-24">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.3em] text-white/90 mb-6 font-medium">Di sản Việt Nam</p>
            <h1 className="text-6xl md:text-8xl text-white font-light leading-tight tracking-tighter mb-8 font-headline">
              Nghệ thuật<br/><span className="italic">Hương thơm</span>
            </h1>
            <p className="text-lg text-white/80 max-w-lg leading-relaxed font-light font-body">
              Floraison không chỉ là nước hoa; đó là một cuộc hành trình khứu giác xuyên qua những ký ức đẹp nhất của tâm hồn Việt.
            </p>
          </div>
        </FadeIn>
        <div className="absolute bottom-12 right-12 z-20">
          <span className="material-symbols-outlined text-white text-4xl animate-bounce" data-icon="expand_more">expand_more</span>
        </div>
      </section>

      {/* Brand Story: Câu chuyện thương hiệu */}
      <section className="py-32 px-6 lg:px-24 bg-surface overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <FadeIn direction="right" className="lg:col-span-5 relative">
            <div className="bg-surface-container-high w-full aspect-[4/5] absolute -top-8 -left-8 -z-10"></div>
            <img alt="Brand Essence" className="w-full aspect-[4/5] object-cover editorial-shadow relative z-10" data-alt="Abstract golden liquid ripples reflecting warm studio light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUQDCb2wAz58Q-Nlj9Elctl527xuqh6Fl5MJWIYwTYMRrZlsklZUY4T4Q0zExHeBDekavZl4vKLFaTCsOYnfnQKTb9igkOVXkNpQUNipZqvf6pFgEJaMzchPUwDuxPulHt8fP42XZt5ZDTNV8UH5KJFJ0W1EwhfKV6UOQyZ6qvQakqAnzR6mBYrPEX_bp5Lps2m3RITtYesVjedHXT3_y-_x_Ft7iNobkUDRvlDU5NofdDzHnxik-bBV72-QvwwnhoIZkG2WlgOg"/>
          </FadeIn>
          <FadeIn direction="left" delay={0.2} className="lg:col-span-7 lg:pl-12">
            <p className="text-[0.75rem] uppercase tracking-[0.2em] text-secondary mb-4 font-body">01. Câu chuyện thương hiệu</p>
            <h2 className="text-4xl md:text-5xl mb-8 leading-snug font-headline">Hành trình bắt đầu từ <br/><span className="italic text-primary">sự nở rộ</span></h2>
            <div className="space-y-6 text-on-surface-variant leading-relaxed text-lg font-light max-w-xl font-body">
              <p>
                Floraison, tiếng Pháp có nghĩa là "sự nở rộ", được ra đời từ khát khao định nghĩa lại vẻ đẹp của hương thơm Việt Nam trên bản đồ thế giới. Chúng tôi tin rằng mỗi mùi hương là một câu chuyện chưa kể, một ký ức bị lãng quên hay một giấc mơ đang chờ thức tỉnh.
              </p>
              <p>
                Từ những vườn hoa nhài đêm tại Đà Lạt đến những cánh rừng trầm hương tĩnh lặng ở miền Trung, Floraison chắt lọc những tinh túy nhất của đất trời Việt Nam để tạo nên những tác phẩm nghệ thuật khứu giác đầy kiêu hãnh.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Inspiration: Nguồn cảm hứng */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-24">
          <FadeIn direction="up" className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <p className="text-[0.75rem] uppercase tracking-[0.2em] text-secondary mb-4 font-body">02. Nguồn cảm hứng</p>
              <h2 className="text-4xl md:text-5xl font-headline">Giao thoa giữa <br/>Đông và Tây</h2>
            </div>
            <p className="text-on-surface-variant max-w-sm font-light italic font-headline">
              "Cảm hứng của chúng tôi không đến từ những phòng thí nghiệm vô trùng, mà từ nhịp thở của thiên nhiên và văn hóa."
            </p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <StaggerItem direction="up" className="group">
              <div className="overflow-hidden aspect-[3/4] mb-6">
                <img alt="Nature Inspiration" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Macro shot of morning dew on a white lotus flower" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqb1kpvA5pLnlz2Fjz5V7RhGtLY7V61Lp_dlfGWqJxYUB2kOezsgsU9WIkY26tIwm46-jH_JDYKFZ00tnWrZ-PPloVQnL5bYT3ChNeD27ffyiAeyhqi-89vYCuLWzc8WdJmg0BOIxBxidmH8wT5SQgpMyvsdS2t_5yjWXVP7QqJx57YAjaq9ZSH8t8g_6QqU32srp9n1P6LvYAC48CZjhAatQZEQlfGhJ8AJJGXsnqevOZIkNHyrcQLBivAEHM6o_BE43IWbgAbg"/>
              </div>
              <h3 className="text-xl mb-3 font-headline">Tĩnh lặng của Sương</h3>
              <p className="text-sm text-secondary leading-relaxed font-body">Vẻ đẹp thuần khiết của những đóa sen trắng lúc bình minh, khi giọt sương còn đọng lại trên cánh hoa mỏng manh.</p>
            </StaggerItem>
            <StaggerItem direction="up" className="group pt-12 md:pt-24">
              <div className="overflow-hidden aspect-[3/4] mb-6">
                <img alt="Tradition Inspiration" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Sunlight filtering through traditional wooden window shutters" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaG0-UTSp43QxwwognoIBclbJPp9WLsYnAezWuhGuJ6cxAoVNdijK2DYxUz9wldCXHL4CdgYcyTqQK9BJG_yrB1o5hB9RQB6MAi2xOv3GPSMsQHseSl1wGFK8VwXbHyc3WWBqbLJcCvci_-clzZZMDEPZj-wb9jsb-FppwSQeIcYOiOL26NPiFxx-Tu54DciwBCcFEVurzqeclhIWQz2FeT9ZEBftSD6Cstq62MmjA6QDm8byDbjVrUKqOaZGyNMyEnwxL8eAgPA"/>
              </div>
              <h3 className="text-xl mb-3 font-headline">Ký ức Phố Cổ</h3>
              <p className="text-sm text-secondary leading-relaxed font-body">Hương gỗ cổ thụ hòa quyện cùng mùi trà sấy khô, gợi nhớ về những buổi chiều thong thả bên hiên nhà cổ Hội An.</p>
            </StaggerItem>
            <StaggerItem direction="up" className="group">
              <div className="overflow-hidden aspect-[3/4] mb-6">
                <img alt="Modernity Inspiration" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Modern minimalist architecture with sharp shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1q1hRLzs8QCK6ARxnduLI9GC93otwqsCBPHjFlzFC8lVjUUpmMf66Zr-ayY3Dt8W6uYLF_8wXh6MCrJbki70EGHn4h1PEuMIBwrblWe08euJo3TNMVNVxSlnEDY96GiMiwOSY0FXwtiZ5Nx85bFQ1jpuxz4BA8T9dlDu4xhleVbsOj3mdBX0rdyUoD6eap8lzjudDyJug6CVYsZOvqqTqaKQ0VMJ25QtQGK3U1CearFEC-sRkFTOKpWVUtsMxQA7OC8HfhCiK3g"/>
              </div>
              <h3 className="text-xl mb-3 font-headline">Nhịp thở Đương đại</h3>
              <p className="text-sm text-secondary leading-relaxed font-body">Sự sắc sảo của kim loại và pha lê, biểu tượng cho sức sống mãnh liệt và sự sang trọng của phụ nữ Việt hiện đại.</p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Craftsmanship: Nghệ thuật chế tác */}
      <section className="py-32 bg-surface">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <FadeIn direction="right">
              <p className="text-[0.75rem] uppercase tracking-[0.2em] text-secondary mb-4 font-body">03. Nghệ thuật chế tác</p>
              <h2 className="text-4xl md:text-5xl mb-12 font-headline">Sự tỉ mỉ trong <br/>từng giọt tinh chất</h2>
              <div className="space-y-12">
                <div className="flex gap-8">
                  <span className="text-primary-container text-2xl font-headline">01</span>
                  <div>
                    <h4 className="text-lg font-bold mb-2 font-body">Nguyên liệu quý hiếm</h4>
                    <p className="text-on-surface-variant font-light font-body">Chúng tôi chỉ sử dụng những loại tinh dầu tự nhiên đạt tiêu chuẩn cao nhất từ Grasse (Pháp) và các nguồn nguyên liệu bản địa Việt Nam.</p>
                  </div>
                </div>
                <div className="flex gap-8 border-t border-outline-variant/20 pt-8">
                  <span className="text-primary-container text-2xl font-headline">02</span>
                  <div>
                    <h4 className="text-lg font-bold mb-2 font-body">Pha trộn thủ công</h4>
                    <p className="text-on-surface-variant font-light font-body">Mỗi mẻ nước hoa đều được ủ lạnh và lọc thủ công để đảm bảo sự ổn định và độ sâu của các tầng hương.</p>
                  </div>
                </div>
                <div className="flex gap-8 border-t border-outline-variant/20 pt-8">
                  <span className="text-primary-container text-2xl font-headline">03</span>
                  <div>
                    <h4 className="text-lg font-bold mb-2 font-body">Thiết kế độc bản</h4>
                    <p className="text-on-surface-variant font-light font-body">Chai thủy tinh được thổi thủ công với những đường nét tối giản nhưng sang trọng, bảo vệ tinh túy bên trong khỏi tác động của ánh sáng.</p>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2} className="relative grid grid-cols-2 gap-4">
              <img alt="Process Close Up" className="w-full aspect-square object-cover editorial-shadow mt-12" data-alt="Hands holding a glass bottle filling it with amber liquid" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpPYGPOojeyeX9gnPn2n_3HEQ2y4V56nyKpRMieSgpcTqp0flziVdqWZcRiVv9DkyEBFwT-mqeXDth7HUvQjygAjtMUIAHr9jzPHEvcSzNWEgxZ80yBO-i5d9gQj8vh6MYai3gTm9SOj2zp0DQ7I_7y4k_z92JcG0iif5aAPIAharUXAF1mMUliSblFs4_ePCozBHSV9-S_VR3eulN6bRnnNTIYSmNJ3XhmkU7zdGu2ZXiKnDtr19ZqqzWjW7yenFJiq0_FWiLYQ"/>
              <img alt="Laboratory" className="w-full aspect-[3/4] object-cover editorial-shadow" data-alt="Glass laboratory equipment with botanical extracts" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0f3yud0u031haoiEXYLMJxoR0ItSaLAVirSr_-P4LpgucyvgL5CIIt42egQa7qd-FaM-jDrgSkxvxNP09tewlCzQ1PJj3t4oEqjavSzdPKbBBvKS8RVGqm8GZt41hjre5T27lodG1z6Xn3WKpRBgXGRDn-0hhLIwzq9UMRFMcqDamvjwjApUFzB0Pp4lBoGB_V1ZNKbHSHOOUXtxqYFWzlyOPhOUeKiSK5pRyy2TO0MZI-4WXbJd19NJrOpVH8ZIuIIRDJYFcWA"/>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values: Giá trị cốt lõi */}
      <section className="py-32 bg-surface-container-highest">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-24 text-center">
          <FadeIn direction="up">
            <p className="text-[0.75rem] uppercase tracking-[0.2em] text-secondary mb-4 font-body">04. Giá trị cốt lõi</p>
            <h2 className="text-4xl md:text-5xl mb-20 italic font-headline">Triết lý của chúng tôi</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <StaggerItem className="bg-surface p-12 editorial-shadow">
              <span className="material-symbols-outlined text-4xl text-primary mb-6" data-icon="nature">nature</span>
              <h3 className="text-xl mb-4 font-headline">Bền vững</h3>
              <p className="text-sm text-secondary leading-relaxed font-body">Cam kết sử dụng bao bì tái chế và hỗ trợ các cộng đồng nông dân địa phương nuôi trồng nguyên liệu bền vững.</p>
            </StaggerItem>
            <StaggerItem className="bg-surface p-12 editorial-shadow transform md:-translate-y-8">
              <span className="material-symbols-outlined text-4xl text-primary mb-6" data-icon="auto_awesome">auto_awesome</span>
              <h3 className="text-xl mb-4 font-headline">Chân thực</h3>
              <p className="text-sm text-secondary leading-relaxed font-body">Tôn trọng mùi hương nguyên bản của thiên nhiên, không sử dụng chất tạo màu hay hóa chất độc hại.</p>
            </StaggerItem>
            <StaggerItem className="bg-surface p-12 editorial-shadow">
              <span className="material-symbols-outlined text-4xl text-primary mb-6" data-icon="identity_platform">identity_platform</span>
              <h3 className="text-xl mb-3 font-headline">Tự hào Việt</h3>
              <p className="text-sm text-secondary leading-relaxed font-body">Mang tâm hồn và trí tuệ Việt vào từng sản phẩm, khẳng định vị thế thương hiệu cao cấp quốc gia.</p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-32 hero-gradient text-white">
        <ScaleIn className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl mb-8 font-light font-headline">Bắt đầu hành trình khứu giác của bạn</h2>
          <p className="text-white/70 mb-12 text-lg font-body">Đăng ký để nhận thông tin về các bộ sưu tập giới hạn và câu chuyện hậu trường của chúng tôi.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center max-w-md mx-auto">
            <input className="bg-transparent border-b border-white/30 text-white placeholder:text-white/50 focus:border-white focus:ring-0 transition-all py-3 px-4 flex-grow outline-none text-sm font-body" placeholder="Địa chỉ email của bạn" type="email"/>
            <button className="bg-white text-primary px-10 py-3 text-xs uppercase tracking-widest font-bold hover:bg-surface-container-high transition-colors duration-300 font-label">Gửi</button>
          </div>
        </ScaleIn>
      </section>
    </main>
  );
}
