import React from 'react';
import Link from 'next/link';

export default function BlogDetailPage() {
  return (
    <main className="pt-24 min-h-screen flex-1">
      {/* Header Section */}
      <header className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-12 text-center">
        <div className="mb-6">
          <span className="font-label text-[0.75rem] tracking-[0.1em] uppercase text-secondary">Hương Liệu &amp; Di Sản</span>
        </div>
        <h1 className="font-headline text-4xl md:text-6xl text-primary leading-tight max-w-4xl mx-auto mb-8 tracking-tight">
          Nghệ thuật chiết xuất tinh dầu từ Hoa Nhài đêm
        </h1>
        <div className="flex items-center justify-center space-x-6 text-sm text-secondary font-label uppercase tracking-widest">
          <span>By Lê Minh Anh</span>
          <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
          <span>12 Tháng 10, 2023</span>
          <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
          <span>Editorial</span>
        </div>
      </header>

      {/* Hero Image Section (Asymmetric Layout) */}
      <section className="relative px-6 md:px-12 mb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-0">
          <div className="col-span-12 md:col-start-2 md:col-span-10 relative">
            {/* Fragmented Image Frame */}
            <div className="absolute -inset-4 bg-surface-container-high -z-10 translate-x-4 translate-y-4"></div>
            <img alt="Cánh hoa nhài trắng tinh khiết trong bóng đêm" className="w-full h-[716px] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700" data-alt="Cánh hoa nhài trắng tinh khiết trong bóng đêm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvjbHRniBOkKjtwI9NI4pNKYdo7i-OpnYyx_m2DOlJh7ZO7oPmWndqrR8m5PLBGQDIdI5Va5h6kM6jHElZpDofpaUgnL62R6TUwfNBBaUhR7haqtOBazy4BZIC-iCsKS49yfm-AiYF-LIqKS1id2ownWgsy5eQpkggPcaqAmQFlvjQiLqMPYIuOQ-zoIxm-vyaKGwwV2UWOT4_6KXulFmXDnCnkAn7VH4AlxLUVDaSfSOY4QNvq2MM2_sCaIg4WlcUpVjqR4F3vg"/>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-6 pb-24">
        <div className="editorial-dropcap font-body text-lg leading-relaxed text-on-surface space-y-8">
          <p>
            Hoa nhài không chỉ là biểu tượng của sự thuần khiết, mà trong thế giới của Floraison, nó là một "linh hồn" bí ẩn chỉ thực sự bộc lộ bản sắc vào thời khắc đêm đen nhất. Nghệ thuật chiết xuất tinh dầu nhài không dành cho những người vội vã. Đó là một vũ điệu của sự kiên nhẫn, nơi mỗi cánh hoa được nâng niu như một viên ngọc quý trước khi tan chảy vào trong những nốt hương tinh xảo.
          </p>
          <p>
            Tại các cánh đồng hoa miền Nam nước Pháp, quy trình này bắt đầu từ lúc 4 giờ sáng, khi sương đêm vẫn còn đọng trên lá. Các nghệ nhân thu hoạch hoa bằng tay, đảm bảo rằng cấu trúc mỏng manh của cánh hoa không bị tổn thương. Sức nóng của mặt trời là kẻ thù của hương thơm; chính vì thế, việc thu hoạch phải hoàn tất trước khi tia nắng đầu tiên chạm vào mặt đất.
          </p>
          
          <h2 className="font-headline text-3xl text-primary mt-12 mb-6 tracking-tight">Kỹ thuật Enfleurage: Hơi thở của thời gian</h2>
          <p>
            Khác với các phương pháp chưng cất hơi nước thông thường, Floraison bảo tồn kỹ thuật *Enfleurage* truyền thống cho dòng sản phẩm cao cấp nhất. Cánh hoa được đặt trên các tấm kính phủ mỡ thực vật tinh khiết. Qua nhiều ngày, chất béo này "hấp thụ" hương thơm cốt lõi của hoa nhài một cách tự nhiên nhất.
          </p>
          
          {/* Quote Block */}
          <blockquote className="border-l-2 border-primary pl-8 py-4 my-12 italic font-headline text-2xl text-primary-container">
            "Chúng tôi không chỉ trích xuất mùi hương; chúng tôi đang cố gắng đóng chai linh hồn của màn đêm tĩnh lặng."
          </blockquote>
          
          <p>
            Thành quả cuối cùng là "Absolute" – một loại tinh chất đậm đặc, ấm áp và có chiều sâu kỳ ảo mà không máy móc hiện đại nào có thể sao chép hoàn hảo. Mỗi giọt tinh dầu là sự kết tinh của hàng ngàn đóa hoa nhài, mang theo cả câu chuyện về đất đai, sương sớm và đôi bàn tay khéo léo của con người.
          </p>
          
          <div className="grid grid-cols-2 gap-8 my-16">
            <div className="relative group">
              <img alt="Chiết xuất tinh dầu trong phòng thí nghiệm cổ điển" className="aspect-[4/5] object-cover" data-alt="Chiết xuất tinh dầu trong phòng thí nghiệm cổ điển" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8KJbTgH7UNY_BCO8BXM4mhPP4mEJYemmQ56USE_8n1gwRnvX96q_e6vfVBOTUpgt8k8ytU-soG8gEZMpgQSQCwMk7shN3IuWmo4R0fJk0HKqSwX3fNzjSA809-qkXs2zWJNa1jsY10loJhiPWj5qXoExskMC0ZOyocMmlVi3rXgrSUW1Oc_3iLnwEADiWrs7VuY8twqgUCvnD7btGKHCIXQsAUl7jYXe2trd2c3ePNfwrfzzU5eV76gumDDBf-kxAk7foYJFFig"/>
              <p className="mt-2 font-label text-[0.65rem] uppercase tracking-widest text-secondary">Phòng thí nghiệm Floraison, Grasse</p>
            </div>
            <div className="relative group mt-12">
              <img alt="Những lọ tinh dầu thủy tinh sang trọng" className="aspect-[4/5] object-cover" data-alt="Những lọ tinh dầu thủy tinh sang trọng" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9EElFwHwYiyeSuJvr1uaPYseio95YtQQc6r5AbJHOKSlZz_scGLECvhv07ixgtTQRk2R3YJvvYmLEXhp5Np3OFFKAUEgOl-pFAUW0l5asNcs0tAvy8NZ8K6tabGj_eSa1pxg0b2lZe0R5f2uQLjU3uycvJe7zBlxlBWTVXI2feKWG5UPMhi3hx7GsnasgYoNXL4pWA-pgM1jZbWolhgfvRO34oLz53nXZBDlsZae_e-r7UDjOlJJlMULL-mHBbX5LYXCzQkak8w"/>
              <p className="mt-2 font-label text-[0.65rem] uppercase tracking-widest text-secondary">Tinh chất Jasmine Absolute</p>
            </div>
          </div>
          
          <p>
            Kết thúc hành trình chiết xuất, hương nhài được ủ trong các bình gốm tối màu tại hầm rượu của chúng tôi trong tối thiểu sáu tháng. Quá trình "ngủ đông" này cho phép các phân tử hương thơm ổn định và hòa quyện, tạo nên nốt hương cuối đặc trưng: vừa thanh khiết của hoa trắng, vừa nồng nàn của đất mẹ.
          </p>
        </div>

        {/* Tags & Share */}
        <div className="mt-20 pt-12 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-2">
            <span className="px-4 py-1 text-[0.7rem] font-label uppercase tracking-wider bg-surface-container-low text-secondary">Nước hoa</span>
            <span className="px-4 py-1 text-[0.7rem] font-label uppercase tracking-wider bg-surface-container-low text-secondary">Thủ công</span>
            <span className="px-4 py-1 text-[0.7rem] font-label uppercase tracking-wider bg-surface-container-low text-secondary">Hoa Nhài</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="font-label text-xs uppercase tracking-widest text-secondary">Chia sẻ:</span>
            <Link className="text-primary hover:opacity-70 transition-opacity" href="#">Fb</Link>
            <Link className="text-primary hover:opacity-70 transition-opacity" href="#">Ig</Link>
            <Link className="text-primary hover:opacity-70 transition-opacity" href="#">Pn</Link>
          </div>
        </div>
      </article>

      {/* Related Posts Section */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex justify-between items-end mb-16">
            <h3 className="font-headline text-3xl text-primary tracking-tight italic">Cảm hứng tiếp theo</h3>
            <Link className="font-label text-xs uppercase tracking-[0.2em] text-primary border-b border-primary pb-1 hover:pb-2 transition-all" href="/blog">
              Xem tất cả bài viết
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Related Card 1 */}
            <Link href="/blog/ky-uc-rung-thong" className="group cursor-pointer block">
              <div className="overflow-hidden mb-6 aspect-[4/5] bg-surface">
                <img alt="Rừng thông buổi sáng" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Rừng thông buổi sáng mờ ảo trong sương" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhwivhMHI0vT7FOP9m7h8K1J94zzzkeCxjFeTKUUpFDddKkaU79lpnoAmb1bGv_tvybo9fGDkvK0uc6BEkjoLxnUXD4pmJDBQAcvP8Y7wbUp4fFb6YRhE1kBKJ7i75EKdwVHov2j27Y8dpi6JhquR3_8FiSJ4B5Ip-mSPo7sOsJHNsgPTTbr1Hvy2ruAWI9q9kucBo36gaLZ7XbZ9JUwnWmMcPqyuqMsFhugzCaWAZzlK4MEcCdixkTjnLTnI_-UlmpWdjpmGjDg"/>
              </div>
              <span className="font-label text-[0.65rem] uppercase tracking-widest text-secondary block mb-2">Gỗ &amp; Nhựa Sống</span>
              <h4 className="font-headline text-xl text-primary mb-3">Ký ức về những cánh rừng thông cổ thụ</h4>
              <p className="text-sm text-secondary leading-relaxed line-clamp-2">Khám phá cách chúng tôi tái hiện hương thơm của sự tĩnh lặng và sức sống từ những thân cây trăm tuổi.</p>
            </Link>

            {/* Related Card 2 */}
            <Link href="/blog/su-toi-gian" className="group cursor-pointer block">
              <div className="overflow-hidden mb-6 aspect-[4/5] bg-surface">
                <img alt="Thiết kế chai nước hoa tối giản" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Thiết kế chai nước hoa tối giản trên nền lụa" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFZwkyY-llqLxTHLUauGwJV7hKwK9zZLTjsN_j4xpPc3AloQwKXiXWuk-wFKUoKHHvhEBntEmQy-j86IWwdtOTnm1ZrXCPBMPRxaM_3F2tf_92QgGsXxjyZHG813INt0Paxolzeyqw2HtXNOybxhst43iUAd4u6Z42K3I0L8-FRFDFhabOVBnDT-L1IuJ0nJheOLg_eKnqa5L6ZmyJ5cHd_MDiEtpJlIi4QJFK8Nh1e5AiRhrl1sRxm_6hHADIX6OabIGiZQD0JA"/>
              </div>
              <span className="font-label text-[0.65rem] uppercase tracking-widest text-secondary block mb-2">Triết Lý Thiết Kế</span>
              <h4 className="font-headline text-xl text-primary mb-3">Sự tối giản trong nghệ thuật tạo tác vỏ chai</h4>
              <p className="text-sm text-secondary leading-relaxed line-clamp-2">Mỗi đường cong, mỗi cạnh vát đều mang một ý nghĩa riêng trong ngôn ngữ thiết kế của Floraison.</p>
            </Link>

            {/* Related Card 3 */}
            <Link href="/blog/hoa-hong-damask" className="group cursor-pointer block">
              <div className="overflow-hidden mb-6 aspect-[4/5] bg-surface">
                <img alt="Hoa hồng Damask hồng nhạt" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Cận cảnh cánh hoa hồng Damask hồng nhạt" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP52_1nNL-u1pPvNINh4M6FjeH3__M7BpIUDl3cjirQZym5-fkoL-f5-6vpADinFttNO5mDWh9pSBGdhHb5ogxYP1f95LkyahZsRo7piaLEfcKkrA3qhauZ9wvXpYoiewQl-nyhXaxBKxWc8pBfboQVNpaU3HSC5ZIH99jB4u6igcP3SFdd8loz5E6s9DSALXyIFehCv_Gf_3SO5V0Zc6gYMu7z7awMqEKtDBLAmsJB8szgQer8tzOBC52M8mkHygFfQdMOlFXwQ"/>
              </div>
              <span className="font-label text-[0.65rem] uppercase tracking-widest text-secondary block mb-2">Nguyên Liệu Quý</span>
              <h4 className="font-headline text-xl text-primary mb-3">Hoa hồng Damask: Nữ hoàng của các loài hoa</h4>
              <p className="text-sm text-secondary leading-relaxed line-clamp-2">Tại sao chỉ có hoa hồng thu hoạch vào tháng Năm tại Grasse mới tạo nên tầng hương hoàn hảo nhất?</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-surface text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h3 className="font-headline text-2xl text-primary mb-4 italic">Đăng ký nhận bản tin tâm hồn</h3>
          <p className="text-sm text-secondary mb-10 font-body">Nhận những câu chuyện về hương thơm và các ưu đãi đặc quyền dành riêng cho cộng đồng Floraison.</p>
          <form className="flex flex-col md:flex-row gap-4">
            <input className="flex-grow bg-transparent border-none border-b border-outline-variant/30 focus:ring-0 focus:border-primary text-primary font-body px-0 py-3 text-sm placeholder:text-secondary/50" placeholder="Địa chỉ email của bạn" type="email"/>
            <button className="bg-primary text-white font-label text-[0.7rem] uppercase tracking-[0.2em] px-10 py-4 hover:bg-primary-container transition-colors" type="submit">Đăng ký</button>
          </form>
        </div>
      </section>
    </main>
  );
}
