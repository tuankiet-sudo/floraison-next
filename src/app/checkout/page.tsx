import React from 'react';
import Link from 'next/link';

export default function CheckoutPage() {
  return (
    <div className="bg-background text-on-background min-h-screen font-body flex flex-col">
      {/* Top Navigation Anchor (Focused Mode) */}
      <header className="fixed top-0 w-full z-50 bg-[#fbfaf1]/70 backdrop-blur-xl">
        <div className="flex justify-between items-center px-6 md:px-12 py-6 max-w-[1920px] mx-auto border-b border-outline-variant/15">
          <Link className="text-3xl font-headline tracking-tighter text-primary" href="/">FLORAISON</Link>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-secondary" data-icon="shopping_bag">shopping_bag</span>
            <span className="font-label text-xs uppercase tracking-widest text-secondary hidden md:block">Thanh toán an toàn</span>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto flex-grow w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Checkout Form */}
          <div className="lg:col-span-7">
            {/* Stepper */}
            <nav className="flex items-center gap-8 mb-16 overflow-x-auto pb-4 no-scrollbar">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center text-[10px] font-bold">1</span>
                <span className="font-label text-[10px] uppercase tracking-[0.2em] text-primary whitespace-nowrap">Thông tin</span>
              </div>
              <div className="h-[1px] w-8 bg-outline-variant/30"></div>
              <div className="flex items-center gap-3 opacity-40">
                <span className="w-6 h-6 rounded-full border border-secondary text-secondary flex items-center justify-center text-[10px] font-bold">2</span>
                <span className="font-label text-[10px] uppercase tracking-[0.2em] text-secondary whitespace-nowrap">Giao hàng</span>
              </div>
              <div className="h-[1px] w-8 bg-outline-variant/30"></div>
              <div className="flex items-center gap-3 opacity-40">
                <span className="w-6 h-6 rounded-full border border-secondary text-secondary flex items-center justify-center text-[10px] font-bold">3</span>
                <span className="font-label text-[10px] uppercase tracking-[0.2em] text-secondary whitespace-nowrap">Thanh toán</span>
              </div>
            </nav>

            <section className="space-y-12">
              <div>
                <h2 className="text-3xl font-headline mb-8 text-primary">Thông tin giao hàng</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <label className="font-label text-[10px] uppercase tracking-widest text-secondary">Họ và tên</label>
                    <input className="editorial-input" placeholder="Nguyễn Văn A" type="text"/>
                  </div>
                  <div className="space-y-1">
                    <label className="font-label text-[10px] uppercase tracking-widest text-secondary">Số điện thoại</label>
                    <input className="editorial-input" placeholder="090 123 4567" type="tel"/>
                  </div>
                  <div className="md:col-span-2 space-y-1">
                    <label className="font-label text-[10px] uppercase tracking-widest text-secondary">Email</label>
                    <input className="editorial-input" placeholder="example@email.com" type="email"/>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-headline mb-6 text-tertiary">Địa chỉ nhận hàng</h3>
                <div className="space-y-8">
                  <div className="space-y-1">
                    <label className="font-label text-[10px] uppercase tracking-widest text-secondary">Địa chỉ cụ thể</label>
                    <input className="editorial-input" placeholder="Số nhà, tên đường..." type="text"/>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-1">
                      <label className="font-label text-[10px] uppercase tracking-widest text-secondary">Tỉnh / Thành phố</label>
                      <select className="editorial-input appearance-none bg-transparent">
                        <option>Hồ Chí Minh</option>
                        <option>Hà Nội</option>
                        <option>Đà Nẵng</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-label text-[10px] uppercase tracking-widest text-secondary">Quận / Huyện</label>
                      <select className="editorial-input appearance-none bg-transparent">
                        <option>Quận 1</option>
                        <option>Quận 3</option>
                        <option>Quận 7</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-label text-[10px] uppercase tracking-widest text-secondary">Phường / Xã</label>
                      <select className="editorial-input appearance-none bg-transparent">
                        <option>Phường Bến Nghé</option>
                        <option>Phường Đa Kao</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-headline mb-6 text-tertiary">Phương thức thanh toán</h3>
                <div className="grid grid-cols-1 gap-4">
                  <label className="flex items-center p-6 bg-surface-container-low border border-transparent hover:border-outline-variant/30 cursor-pointer transition-all group">
                    <input defaultChecked className="w-4 h-4 text-primary border-outline focus:ring-primary" name="payment" type="radio"/>
                    <div className="ml-4 flex items-center justify-between w-full">
                      <div>
                        <p className="font-medium text-sm">Thanh toán khi nhận hàng (COD)</p>
                        <p className="text-xs text-secondary mt-1">Giao hàng và thu tiền tận nơi</p>
                      </div>
                      <span className="material-symbols-outlined text-secondary" data-icon="payments">payments</span>
                    </div>
                  </label>
                  
                  <label className="flex items-center p-6 bg-surface-container-low border border-transparent hover:border-outline-variant/30 cursor-pointer transition-all group">
                    <input className="w-4 h-4 text-primary border-outline focus:ring-primary" name="payment" type="radio"/>
                    <div className="ml-4 flex items-center justify-between w-full">
                      <div>
                        <p className="font-medium text-sm">Thẻ tín dụng / Ghi nợ</p>
                        <p className="text-xs text-secondary mt-1">Visa, Mastercard, JCB</p>
                      </div>
                      <div className="flex gap-2">
                        <span className="material-symbols-outlined text-secondary" data-icon="credit_card">credit_card</span>
                      </div>
                    </div>
                  </label>
                  
                  <label className="flex items-center p-6 bg-surface-container-low border border-transparent hover:border-outline-variant/30 cursor-pointer transition-all group">
                    <input className="w-4 h-4 text-primary border-outline focus:ring-primary" name="payment" type="radio"/>
                    <div className="ml-4 flex items-center justify-between w-full">
                      <div>
                        <p className="font-medium text-sm">Chuyển khoản ngân hàng</p>
                        <p className="text-xs text-secondary mt-1">Quét mã QR qua ứng dụng ngân hàng</p>
                      </div>
                      <span className="material-symbols-outlined text-secondary" data-icon="account_balance">account_balance</span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="pt-8">
                <button className="w-full md:w-auto bg-primary text-on-primary px-12 py-5 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors duration-300">
                  Đặt hàng ngay
                </button>
                <p className="mt-4 text-[10px] text-secondary uppercase tracking-widest text-center md:text-left">
                  Bằng cách nhấn đặt hàng, bạn đồng ý với các Điều khoản &amp; Chính sách của Floraison.
                </p>
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary (Floating) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32 space-y-8">
              <div className="bg-surface-container-low p-8 md:p-12 relative overflow-hidden">
                {/* Subtle Background Texture */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAyods59Sld0JxinzFauKcoxRjY_FNwL43Lebexg__6Lma0Rj5aLdZ_bjloP5ILwOEJk416Lj9cAeegm5dJASOTzC4cCCRVjfxcOC4U5UsRyFnx6-07kaqFbhF7tD5k_ES6yi-uzkLCQXFl5E5SjEE3OtCRU9BUVt5yC4FRc3Uw47w6_uuU9jVObrCyU06jOhsLb0mGPBphULQ6Ft695zpCUI75JN2vo2K3GVR1tds0hh_xe1aS15zd_Crz50a-U10_jdBNosuSyw')" }}></div>
                
                <h2 className="text-2xl font-headline mb-8 border-b border-outline-variant/20 pb-4">Đơn hàng của bạn</h2>
                
                <div className="space-y-6">
                  {/* Product 1 */}
                  <div className="flex gap-4">
                    <div className="w-20 h-24 bg-surface flex-shrink-0 relative">
                      <img alt="Scent Bottle" className="w-full h-full object-cover grayscale-[0.2]" data-alt="Nước hoa Floraison Signature" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2BFbSMUvs4yq17b8GIFsuEQUVNu8gcKwqcjmLMDRJYc7by9g0Y9UQWntLIdckIwGXIidL5gCcs-klRiizvyuAzEWglSg96NcC6sKCmN7NIFoYyHSQ81TzE_6kBE3AU9t7On378GWUCUM6so25iun0qsm5Q4L9P-UbvXrNu3W--NW4d1LjfNfyGEztNRcrRLP3r00YrCV-FRHPq7EhDCUc6GsFtrdYLEX8l6DVbiMLv-lu9eGosyrRLOU3VQ8irZK_hl1B086W6A"/>
                      <span className="absolute -top-2 -right-2 bg-primary text-on-primary text-[10px] w-5 h-5 flex items-center justify-center rounded-full">1</span>
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="font-label text-[10px] uppercase tracking-widest text-secondary">EAU DE PARFUM</p>
                      <p className="font-medium text-sm mt-1">L'Aube Printanière</p>
                      <p className="text-xs text-secondary mt-1">100ml</p>
                    </div>
                    <div className="ml-auto flex items-center">
                      <span className="font-headline text-sm">3.200.000₫</span>
                    </div>
                  </div>
                  
                  {/* Product 2 */}
                  <div className="flex gap-4">
                    <div className="w-20 h-24 bg-surface flex-shrink-0 relative">
                      <img alt="Travel Spray" className="w-full h-full object-cover grayscale-[0.2]" data-alt="Nước hoa du lịch mini" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmTGvl0cUOBa7ypuDs24q4ZbfLTLpa9ci5fhfTU7CpKiJU4876HTB1xHhhc-fCWtwMRyqSgZZfVc23AYfxwG3I9s38SHAwGvmTyCGSa7SnpPc_guDwb9do6er4si4A99lyhr9oOzd9eJcDaNjLsZ6p8rjiLB5h9h5OkTJ9xF0gKpzpei2EQxuPw8PtcYkE_qDadDtB-m13j8TN4HjYvrpTMyj-tsqmoQ2LBdIsTzqYkIw0DXssFQEIILECUT6mBZ46l5PnH-WbLw"/>
                      <span className="absolute -top-2 -right-2 bg-primary text-on-primary text-[10px] w-5 h-5 flex items-center justify-center rounded-full">1</span>
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="font-label text-[10px] uppercase tracking-widest text-secondary">TRAVEL SPRAY</p>
                      <p className="font-medium text-sm mt-1">Minuit à Paris</p>
                      <p className="text-xs text-secondary mt-1">10ml</p>
                    </div>
                    <div className="ml-auto flex items-center">
                      <span className="font-headline text-sm">850.000₫</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 space-y-4 border-t border-outline-variant/20 pt-8">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-secondary">Tạm tính</span>
                    <span className="font-headline text-sm">4.050.000₫</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-secondary">Phí vận chuyển</span>
                    <span className="text-[10px] uppercase tracking-widest text-primary">Miễn phí</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-outline-variant/10">
                    <span className="font-label text-xs uppercase tracking-[0.2em] font-bold">Tổng cộng</span>
                    <span className="font-headline text-2xl text-primary font-bold">4.050.000₫</span>
                  </div>
                </div>
                
                {/* Coupon Code */}
                <div className="mt-8">
                  <div className="flex gap-2">
                    <input className="editorial-input flex-grow text-sm" placeholder="Mã giảm giá" type="text"/>
                    <button className="font-label text-[10px] uppercase tracking-widest border border-outline-variant/40 px-6 hover:bg-surface-container-highest transition-colors">Áp dụng</button>
                  </div>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-surface-container-high/30 flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm text-primary" data-icon="verified_user">verified_user</span>
                  <span className="font-label text-[9px] uppercase tracking-widest leading-tight">Bảo mật thanh toán</span>
                </div>
                <div className="p-4 bg-surface-container-high/30 flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm text-primary" data-icon="local_shipping">local_shipping</span>
                  <span className="font-label text-[9px] uppercase tracking-widest leading-tight">Giao hàng hỏa tốc</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Component Anchor */}
      <footer className="bg-[#f5f4eb] py-20 px-12 relative border-t border-outline-variant/10 mt-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto">
          <div className="space-y-6">
            <span className="font-headline text-2xl uppercase tracking-widest text-[#40010c]">FLORAISON</span>
            <p className="font-body text-sm leading-relaxed text-[#5f5e5e]">Nghệ thuật hương thơm tinh tế, kiến tạo không gian cảm xúc từ những nốt hương thiên nhiên thuần khiết nhất.</p>
          </div>
          <div>
            <h4 className="font-label text-xs uppercase tracking-widest mb-6 font-bold text-primary">Sản phẩm</h4>
            <ul className="space-y-4 font-body text-sm text-[#5f5e5e]">
              <li className="hover:underline decoration-[#40010c] underline-offset-4 cursor-pointer">Nước hoa</li>
              <li className="hover:underline decoration-[#40010c] underline-offset-4 cursor-pointer">Nến thơm</li>
              <li className="hover:underline decoration-[#40010c] underline-offset-4 cursor-pointer">Tinh dầu du lịch</li>
            </ul>
          </div>
          <div>
            <h4 className="font-label text-xs uppercase tracking-widest mb-6 font-bold text-primary">Hỗ trợ</h4>
            <ul className="space-y-4 font-body text-sm text-[#5f5e5e]">
              <li className="hover:underline decoration-[#40010c] underline-offset-4 cursor-pointer">Chính sách vận chuyển</li>
              <li className="hover:underline decoration-[#40010c] underline-offset-4 cursor-pointer">Đổi trả &amp; Hoàn tiền</li>
              <li className="hover:underline decoration-[#40010c] underline-offset-4 cursor-pointer">Câu hỏi thường gặp</li>
            </ul>
          </div>
          <div>
            <h4 className="font-label text-xs uppercase tracking-widest mb-6 font-bold text-primary">Bản tin</h4>
            <p className="text-xs text-secondary mb-4">Đăng ký để nhận thông tin về các bộ sưu tập mới nhất.</p>
            <div className="flex border-b border-outline-variant/30 pb-2">
              <input className="bg-transparent border-none text-sm w-full focus:ring-0" placeholder="Email của bạn" type="email"/>
              <button className="material-symbols-outlined text-primary" data-icon="arrow_forward">arrow_forward</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-[10px] text-[#5f5e5e] uppercase tracking-widest">© 2024 FLORAISON. Tất cả quyền được bảo lưu.</p>
          <div className="flex gap-6">
            <span className="material-symbols-outlined text-secondary hover:text-primary cursor-pointer text-lg" data-icon="facebook">social_leaderboard</span>
            <span className="material-symbols-outlined text-secondary hover:text-primary cursor-pointer text-lg" data-icon="camera">camera</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
