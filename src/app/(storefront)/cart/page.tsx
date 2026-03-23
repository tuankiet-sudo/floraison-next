import React from 'react';
import Link from 'next/link';

export default function ShoppingCartPage() {
  return (
    <main className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto flex-1 w-full">
      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight text-primary">Giỏ hàng của bạn</h1>
        <p className="text-secondary mt-4 font-body tracking-wide uppercase text-xs">Phòng trưng bày hương thơm cá nhân</p>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Product List Area */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Line Item 1 */}
          <div className="flex flex-col md:flex-row gap-8 pb-12 border-b border-outline-variant/20">
            <div className="w-full md:w-48 aspect-[4/5] bg-surface-container-low overflow-hidden flex-shrink-0 relative">
              <img alt="Nước hoa cao cấp" className="w-full h-full object-cover mix-blend-multiply opacity-90" data-alt="Premium perfume glass bottle on minimalist background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9U8XniA-M6EbcK-rWhV9yq6MRByx-XWFxloun5KoDy9Pq9SX5qalJpMHSRntEfMSnuvdxuPPqYC6RnILpmW-AA2v6yQ2MOrvf4tmLuTfJDA6NCV6sah3dNsS-gWgOdt_4oCRUhxHtxR1Gh-Gm42Qz08sJTnWAHZe1Vm7n32hiiOwZa8Jt7SgRzqrQO2xylvisBjtR7PnbBHsT0dwCh7htmBLVS6tsrZadb7ChbFZl-Qm_QKLuQnP9j_Jdp0EXvcYJfkn-kb4rdA"/>
              <div className="absolute inset-0 bg-primary/5"></div>
            </div>
            
            <div className="flex flex-col justify-between flex-grow">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-label tracking-[0.2em] text-secondary uppercase block mb-1">EAU DE PARFUM</span>
                    <h3 className="text-2xl font-headline text-on-surface">L'Heure Bleue</h3>
                    <p className="text-sm text-secondary mt-1 italic">Hương hoa nhài &amp; Gỗ đàn hương</p>
                  </div>
                  <button className="text-secondary hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-xl" data-icon="close">close</span>
                  </button>
                </div>
                
                <div className="mt-6 flex items-center space-x-6">
                  <div className="flex items-center border border-outline-variant/30 px-3 py-1">
                    <button className="p-1 text-secondary hover:text-primary">
                      <span className="material-symbols-outlined text-sm" data-icon="remove">remove</span>
                    </button>
                    <span className="px-4 font-label text-sm">01</span>
                    <button className="p-1 text-secondary hover:text-primary">
                      <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
                    </button>
                  </div>
                  <span className="text-secondary text-sm font-label">50ml</span>
                </div>
              </div>
              
              <div className="mt-8 md:mt-0 flex justify-end">
                <span className="text-xl font-headline text-primary">3.200.000₫</span>
              </div>
            </div>
          </div>
          
          {/* Line Item 2 */}
          <div className="flex flex-col md:flex-row gap-8 pb-12 border-b border-outline-variant/20">
            <div className="w-full md:w-48 aspect-[4/5] bg-surface-container-low overflow-hidden flex-shrink-0 relative">
              <img alt="Nến thơm cao cấp" className="w-full h-full object-cover mix-blend-multiply opacity-90" data-alt="Luxury scented candle in dark glass container" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrYpJCQEfM3MlfobhW51ZLjbBB45wsz8VgWwygq7AWuXQqSv08J1m0Cdjl7d-I2AfkQdChbk6HCiyAcRj1ZIlcDonuECbjwmqFYRlEOgUcnd20h-kqcgIicWR39f4wqZuJC1GtMtpMo3YmyDOcpPMybelhnzYagqdbK2ymlocD7UW_5pYxaekGhW6jKHMj2-dSHO8XKJrQL1y4UNb_0MqlSAE7YdMO9pjtf59FWEGNcWA13hkkQzET0uwh-JJaIdlVZh-rViG_og"/>
              <div className="absolute inset-0 bg-primary/5"></div>
            </div>
            
            <div className="flex flex-col justify-between flex-grow">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-label tracking-[0.2em] text-secondary uppercase block mb-1">BOUGIE PARFUMÉE</span>
                    <h3 className="text-2xl font-headline text-on-surface">Forêt Obscure</h3>
                    <p className="text-sm text-secondary mt-1 italic">Hương thông &amp; Hổ phách</p>
                  </div>
                  <button className="text-secondary hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-xl" data-icon="close">close</span>
                  </button>
                </div>
                
                <div className="mt-6 flex items-center space-x-6">
                  <div className="flex items-center border border-outline-variant/30 px-3 py-1">
                    <button className="p-1 text-secondary hover:text-primary">
                      <span className="material-symbols-outlined text-sm" data-icon="remove">remove</span>
                    </button>
                    <span className="px-4 font-label text-sm">01</span>
                    <button className="p-1 text-secondary hover:text-primary">
                      <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
                    </button>
                  </div>
                  <span className="text-secondary text-sm font-label">250g</span>
                </div>
              </div>
              
              <div className="mt-8 md:mt-0 flex justify-end">
                <span className="text-xl font-headline text-primary">1.450.000₫</span>
              </div>
            </div>
          </div>
          
        </div>
        
        {/* Summary Area */}
        <div className="lg:col-span-4">
          <div className="bg-surface-container-low p-8 sticky top-32">
            <h2 className="text-xl font-headline text-primary mb-8 border-b border-outline-variant/20 pb-4">Tóm tắt đơn hàng</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-sm text-secondary">Tạm tính</span>
                <span className="text-sm font-body">4.650.000₫</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-secondary">Phí vận chuyển</span>
                <span className="text-sm font-body">Miễn phí</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-outline-variant/20">
                <span className="text-base font-headline">Tổng cộng</span>
                <span className="text-2xl font-headline text-primary">4.650.000₫</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <Link href="/checkout" className="block w-full text-center bg-primary text-on-primary py-5 rounded-lg font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-all shadow-lg shadow-primary/10">
                Tiến hành thanh toán
              </Link>
              <Link href="/products" className="block w-full text-center py-4 text-xs font-label uppercase tracking-widest text-secondary hover:text-primary transition-colors underline underline-offset-8 decoration-outline-variant">
                Tiếp tục mua sắm
              </Link>
            </div>
            
            <div className="mt-12 space-y-6">
              <div className="flex items-start space-x-4">
                <span className="material-symbols-outlined text-primary" data-icon="verified">verified</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-1">Cam kết chính hãng</p>
                  <p className="text-[11px] text-secondary leading-relaxed">Mỗi sản phẩm đều được kiểm định chất lượng nghiêm ngặt.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="material-symbols-outlined text-primary" data-icon="local_shipping">local_shipping</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-1">Giao hàng Editorial</p>
                  <p className="text-[11px] text-secondary leading-relaxed">Đóng gói cao cấp và giao hàng tận tay trong 24-48h.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
