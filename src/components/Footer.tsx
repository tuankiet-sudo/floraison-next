import Link from 'next/link';
import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#f5f4eb] mt-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 px-12 py-20 max-w-7xl mx-auto">
        <div className="col-span-2">
          <span className="font-serif text-3xl mb-4 block text-primary">FLORAISON</span>
          <p className="text-secondary text-xs leading-relaxed max-w-xs font-body">
            Kiến tạo những không gian khứu giác đầy cảm hứng, tôn vinh vẻ đẹp di sản và tâm hồn người Việt thông qua nghệ thuật chế tác nước hoa thủ công.
          </p>
          <div className="flex space-x-6 mt-8">
            <Link className="text-secondary hover:text-primary" href="#"><span className="material-symbols-outlined">public</span></Link>
            <Link className="text-secondary hover:text-primary" href="#"><span className="material-symbols-outlined">share</span></Link>
            <Link className="text-secondary hover:text-primary" href="#"><span className="material-symbols-outlined">alternate_email</span></Link>
          </div>
        </div>
        <div className="flex flex-col space-y-4">
          <h5 className="font-label text-xs tracking-widest uppercase text-primary mb-2">Collections</h5>
          <Link className="text-secondary text-xs hover:text-primary" href="/products">Best Sellers</Link>
          <Link className="text-secondary text-xs hover:text-primary" href="/products">Fragrance</Link>
          <Link className="text-secondary text-xs hover:text-primary" href="/products">Home Decor</Link>
          <Link className="text-secondary text-xs hover:text-primary" href="/products">Gift Sets</Link>
        </div>
        <div className="flex flex-col space-y-4">
          <h5 className="font-label text-xs tracking-widest uppercase text-primary mb-2">Shopping Guide</h5>
          <Link className="text-secondary text-xs hover:text-primary" href="/checkout">Thanh Toán</Link>
          <Link className="text-secondary text-xs hover:text-primary" href="/policies">Vận Chuyển</Link>
          <Link className="text-secondary text-xs hover:text-primary" href="/policies">Đổi Trả</Link>
          <Link className="text-secondary text-xs hover:text-primary" href="/policies">FAQs</Link>
        </div>
        <div className="flex flex-col space-y-4">
          <h5 className="font-label text-xs tracking-widest uppercase text-primary mb-2">Policies</h5>
          <Link className="text-secondary text-xs hover:text-primary" href="/policies">Privacy</Link>
          <Link className="text-secondary text-xs hover:text-primary" href="/policies">Terms of Service</Link>
          <Link className="text-secondary text-xs hover:text-primary" href="/policies">Cookies</Link>
        </div>
        <div className="flex flex-col space-y-4">
          <h5 className="font-label text-xs tracking-widest uppercase text-primary mb-2">Contact</h5>
          <Link className="text-secondary text-xs hover:text-primary" href="#">Showroom</Link>
          <Link className="text-secondary text-xs hover:text-primary" href="#">Email Us</Link>
          <Link className="text-secondary text-xs hover:text-primary" href="#">Hotline</Link>
        </div>
      </div>
      <div className="bg-surface-container h-[1px] w-full max-w-7xl mx-auto opacity-30"></div>
      <div className="py-8 px-12 text-center">
        <p className="text-secondary text-[10px] font-label tracking-widest uppercase">© 2024 FLORAISON PERFUMERY. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
}
