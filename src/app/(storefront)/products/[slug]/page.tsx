import React from 'react';
import Link from 'next/link';

export default function ProductDetailPage() {
  return (
    <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex-1">
      {/* Breadcrumb */}
      <nav className="mb-12 flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] text-secondary">
        <Link href="/">Trang chủ</Link>
        <span className="material-symbols-outlined text-[12px]">chevron_right</span>
        <Link href="/products">Sản phẩm</Link>
        <span className="material-symbols-outlined text-[12px]">chevron_right</span>
        <span className="text-primary font-bold">L'Aube Radiante</span>
      </nav>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        {/* Image Gallery: Asymmetric Layout */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-12 gap-4">
            {/* Thumbnails */}
            <div className="col-span-2 space-y-4">
              <div className="aspect-[4/5] bg-surface-container-low cursor-pointer border border-primary/10">
                <img className="w-full h-full object-cover" data-alt="Nước hoa Floraison chai thủy tinh cao cấp góc nghiêng" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVuGjErxqululzd83J1RWt6cmJJMjL5E_htjQfA5GAG8iyVag5RvpVfPAVr-PhSSBR-LbQ9FAlEHlnOWdvUAWf83HD-TQ7FyH_443hFLn5rvfkR5VrjmtRLL-AIaJadwmRylo3fWl7vkydgzPCMrQoaMGU32-E2hyB2XGkbNlY2eMzaVCwoI18ZjTU3KPjXB_yBmWEzixGD85i7Y0PwDD96xXmbNS646GzFVbjke1H54TFRDAWugOcscisTXvqXw0p0fTuWL2lgQ"/>
              </div>
              <div className="aspect-[4/5] bg-surface-container-low cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                <img className="w-full h-full object-cover" data-alt="Chi tiết vòi xịt nước hoa cao cấp" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-FciRV-UvEgZmkuOK54By0EztNvG0tPpbBr0-TNEC2dLQqsNwEVLK4Ec9IY4U6owr1OZI-SarFEnyEjUaNNVgf4ymus3m4aTGoMO-xDSg39YbGO9u-3Y5uJWv30llPUUZx5VeGazjUn-mvLLu-oU09zI_0BGrEqbb2VLLA8bf_j6_VRFKvFYfTNU6486PmyORWKUs8oF-N__FB_LYsMsFuFsFbQ_1m0TZhSNRco3enQPHNZuRJ_8vIirzAIe2mN7PL9gFwFxyhQ"/>
              </div>
              <div className="aspect-[4/5] bg-surface-container-low cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                <img className="w-full h-full object-cover" data-alt="Nước hoa Floraison đặt cạnh các thành phần tự nhiên" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGVao5R5BWsOL3ZlQVi3jZg5LpW-TWhifiHQIcotuwmUv33mi5Nrml7_JkftHxNXHRWPwaxeiapexBS2cN-VOn9rD2nQpw-1L1yGRnuYUscO9mWkEUbqncb8F4P3ipCtnbUdf0Izg9vZveESMVsJcV7i0MBqQZ5xzbHhwdgMMPps__y8LtpywffWQRZPHQ8P_JwCVWUyqc7fesWzHRrTaIzGxCKBFii-rtq2W-ZndsmKTB2O_oaso0o4iHMSm_cu1VyHUE_lcgKA"/>
              </div>
            </div>
            {/* Main Image */}
            <div className="col-span-10 relative">
              <div className="absolute -inset-4 bg-surface-container-high -z-10 translate-x-2 translate-y-2"></div>
              <div className="aspect-[4/5] overflow-hidden editorial-shadow">
                <img className="w-full h-full object-cover" data-alt="Nước hoa Floraison L'Aube Radiante chai thủy tinh tinh xảo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFzCLUEq987OoBmeNjYsxSWXaxbVz1PFc3HkUpQsSUmBt91OLeAsW5pD3m6CSRGpGfR2F_x4agKdke2iLrZxE72oyg79jP3wcgJweS1A-Lo3vh6BKNE8hetVeSoPELQNUL_hton9MitJyCG4UQO6TYWawXyQPXPzIv-R5MRxBlH36pYfVf4rdsBRqEupBnUaLqetNGTuPIRrPSoc8eJHKrONRnz7d-n71Ccsv_W-gPj-_DAMAvLiAhOr3wbcJDUA_rModR3moxCQ"/>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="mb-2">
            <span className="text-[11px] uppercase tracking-[0.25em] text-secondary font-medium">EAU DE PARFUM</span>
          </div>
          <h1 className="font-headline text-5xl font-light text-primary leading-tight mb-4 tracking-tighter">L'Aube Radiante</h1>
          <div className="flex items-end space-x-4 mb-8">
            <span className="font-headline text-2xl text-primary tracking-tight">3.250.000 VND</span>
            <span className="text-secondary text-sm mb-1">50ml / 1.7 fl.oz</span>
          </div>

          <div className="space-y-12">
            {/* Description */}
            <div className="border-t border-outline-variant/30 pt-8">
              <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-4">Mô tả sản phẩm</h3>
              <p className="text-secondary leading-[1.8] font-light italic">
                Một buổi bình minh rạng rỡ đọng lại trong từng giọt hương. L'Aube Radiante mở đầu bằng sự tươi mát của cam Bergamot Ý, dần chuyển mình sang nốt giữa thanh khiết của hoa Nhài trắng và kết thúc bằng sự ấm áp kéo dài của Gỗ Đàn Hương vùng Mysore.
              </p>
            </div>

            {/* Collection Meta */}
            <div className="grid grid-cols-3 gap-6 border-t border-outline-variant/30 pt-8">
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-2">Thương hiệu</h3>
                <p className="text-sm text-secondary">Maison Lumière</p>
              </div>
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-2">Bộ sưu tập</h3>
                <p className="text-sm text-secondary">The Morning Muse</p>
              </div>
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-2">Độ lưu hương</h3>
                <p className="text-sm text-secondary">8 - 12 Giờ</p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4">
              <button className="w-full bg-primary text-on-primary py-5 rounded-lg text-xs uppercase tracking-[0.3em] font-medium hover:bg-primary-container transition-colors duration-500 editorial-shadow">
                Thêm vào giỏ hàng
              </button>
              <button className="w-full mt-4 flex items-center justify-center space-x-2 py-3 text-xs uppercase tracking-[0.2em] text-primary hover:opacity-60 transition-opacity">
                <span className="material-symbols-outlined text-sm">favorite</span>
                <span>Thêm vào danh sách ước</span>
              </button>
            </div>

            {/* Brand Description */}
            <div className="bg-surface-container-low p-8 relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-5 text-6xl font-serif">ML</div>
              <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-4">Về thương hiệu</h3>
              <p className="text-xs text-secondary leading-relaxed">
                Maison Lumière là nhà chế tác nước hoa cao cấp của Pháp, nổi tiếng với nghệ thuật pha trộn nguyên liệu thiên nhiên quý hiếm. Mỗi tác phẩm là một câu chuyện được kể qua mùi hương, lấy cảm hứng từ ánh sáng và vẻ đẹp của thiên nhiên.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section (Compact Horizontal) */}
      <section className="mt-32 border-t border-outline-variant/20 pt-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-headline text-3xl text-primary tracking-tight">Đánh giá khách hàng</h2>
            <div className="flex items-center mt-2 text-primary">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-sm">star_half</span>
              <span className="ml-2 text-xs uppercase tracking-widest font-medium">4.8 / 5.0 (24 Đánh giá)</span>
            </div>
          </div>
          <button className="text-[10px] uppercase tracking-[0.2em] font-bold border-b border-primary pb-1 text-primary hover:opacity-60">Viết đánh giá</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-surface-container-low/50">
            <p className="text-xs italic text-secondary leading-relaxed mb-4">"Hương thơm thanh khiết như nắng sớm. Độ lưu hương cực kỳ ấn tượng trên da mình."</p>
            <p className="text-[10px] uppercase tracking-widest font-bold text-primary">— Minh Anh T.</p>
          </div>
          <div className="p-6 bg-surface-container-low/50">
            <p className="text-xs italic text-secondary leading-relaxed mb-4">"Thiết kế chai quá đẹp, cầm rất chắc tay. Đây là mùi hương yêu thích mới của mình."</p>
            <p className="text-[10px] uppercase tracking-widest font-bold text-primary">— Hoàng Nam</p>
          </div>
          <div className="p-6 bg-surface-container-low/50">
            <p className="text-xs italic text-secondary leading-relaxed mb-4">"Giao hàng nhanh, đóng gói rất kỹ và sang trọng. Xứng đáng với giá tiền."</p>
            <p className="text-[10px] uppercase tracking-widest font-bold text-primary">— Diệp Chi</p>
          </div>
        </div>
      </section>

      {/* Related Products (Editorial Bento Style) */}
      <section className="mt-32">
        <h2 className="font-headline text-3xl text-primary tracking-tight mb-12 text-center italic">Có thể bạn sẽ thích</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {/* Product 1 */}
          <Link href="/products/noir-enigmatique" className="group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low mb-4 relative">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Nước hoa Floraison phiên bản Noir" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKn3q9kS4H2fXnSyyl_CMmyz5bSLnsiKbzzXM8S1c0-2FvwiQJK1BMbaYqvsXMqGqbKw9rvBTTXyzCPB84P1X0iVA0iwCGp5cqtK7l4VqruLcFT5j9QB68HNKV6U6cIK19nh2SroDGhEJuyJXOxD6rA49VvYBXuYT-Oy-sOCcXY-CzttuZR7aP8bl4VGLbUd8sCQrEyRiVadIA_XwR_br9U0NkI-zMBS5xzgRCdhLWVwnIC8pMzynxKUJeIHGFr_pLF8LMlgojBw"/>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-secondary block mb-1">MUSE COLLECTION</span>
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Noir Énigmatique</h3>
            <p className="font-headline text-sm text-primary mt-1">2.800.000 VND</p>
          </Link>
          
          {/* Product 2 */}
          <Link href="/products/santal-absolu" className="group cursor-pointer pt-8">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low mb-4 relative">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Nước hoa Floraison chai vuông tối giản" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7M-lCwVdJOm8xKazD1glq6TO_PtC6ypUr2uAdcUu4ljCbdiNyobsTmkTT4wOETBsQzQQWcjmbol3q4e3VcyaUFo_y8X2vEIo4mmZtlt7hjQLX3xk-adbSsONxhPDFPjCdytkeYhmGB7Sfo_gBIMCAaqzYpaKJfDxXRsdOqp3uXItAzln9gfqRy1Vqwmdd2h-XXiv5MvOPZWLWQJcl4852INXEf3-PmXm0AFY9evb1bwZ5bZsr89TuTWb9hXWyp0qeoOVDBUK58A"/>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-secondary block mb-1">CORE SERIES</span>
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Santal Absolu</h3>
            <p className="font-headline text-sm text-primary mt-1">3.100.000 VND</p>
          </Link>
          
          {/* Product 3 */}
          <Link href="/products/rose-de-mai" className="group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low mb-4 relative">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Nước hoa Floraison cánh hoa khô trang trí" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBtA-CLSeylF2qyKu_8tDYaQzOfzheYt382U8yVkpjJeKPsQPw_Jhm5WIKC_KFMXJhDRHfAObQAczu185E4L8xt-t599P62ZbsomwBwu_o-NfM24-GaTaAbJqLZu_t9lJTXvpMUC67IyFRQmbqQc3Qh1Sv2JA1lDxKSnx1UwfUgyu_BrYmolR4fh88N_m5f90b2M71tQTuEgohinWe8AJEdhj7TN4pjMbAh9PbaD5nEQc2E0zW-H8wrQnmWVb8m7I6keNJVikdXw"/>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-secondary block mb-1">MUSE COLLECTION</span>
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Rose de Mai</h3>
            <p className="font-headline text-sm text-primary mt-1">3.500.000 VND</p>
          </Link>
          
          {/* Product 4 */}
          <Link href="/products/oud-imperial" className="group cursor-pointer pt-8">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low mb-4 relative">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Nước hoa Floraison màu vàng hổ phách" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1guQmC1f32yOfxJsrcF04l_kML7Mj_ef2baZe-tL-EIai3DPNuzRL6eIkzdPNt0wrBFRo_oMGExAJAAOVPmM4EJVZG-1AsDMDYvnHz7AcdVOkEdlZfXVSWjMrmHHVPs1BM2mkNdLLXPBFBkg5m6uTnSDwW_Jx8xTy8Pr9qfNWskALcqYKOEjVHoDkETH7xFWqWfGpLWyhZiyXF1h5yrszWeIWoLHc4N2ohG_rEN7hIlJ6smV3zejBJm7DehU6BJJqpdkFQJtxRA"/>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-secondary block mb-1">ELIXIR LINE</span>
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Oud Imperial</h3>
            <p className="font-headline text-sm text-primary mt-1">4.200.000 VND</p>
          </Link>
        </div>
      </section>

      {/* Same Brand Products */}
      <section className="mt-32">
        <h2 className="font-headline text-3xl text-primary tracking-tight mb-12 text-center italic">Thêm từ Maison Lumière</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {/* Brand Product 1 */}
          <Link href="/products/le-crepuscule-dore" className="group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low mb-4 relative">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Le Crépuscule Doré" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7M-lCwVdJOm8xKazD1glq6TO_PtC6ypUr2uAdcUu4ljCbdiNyobsTmkTT4wOETBsQzQQWcjmbol3q4e3VcyaUFo_y8X2vEIo4mmZtlt7hjQLX3xk-adbSsONxhPDFPjCdytkeYhmGB7Sfo_gBIMCAaqzYpaKJfDxXRsdOqp3uXItAzln9gfqRy1Vqwmdd2h-XXiv5MvOPZWLWQJcl4852INXEf3-PmXm0AFY9evb1bwZ5bZsr89TuTWb9hXWyp0qeoOVDBUK58A"/>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-secondary block mb-1">MAISON LUMIÈRE</span>
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Le Crépuscule Doré</h3>
            <p className="font-headline text-sm text-primary mt-1">3.450.000 VND</p>
          </Link>

          {/* Brand Product 2 */}
          <Link href="/products/nuit-de-velours" className="group cursor-pointer pt-8">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low mb-4 relative">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Nuit de Velours" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBtA-CLSeylF2qyKu_8tDYaQzOfzheYt382U8yVkpjJeKPsQPw_Jhm5WIKC_KFMXJhDRHfAObQAczu185E4L8xt-t599P62ZbsomwBwu_o-NfM24-GaTaAbJqLZu_t9lJTXvpMUC67IyFRQmbqQc3Qh1Sv2JA1lDxKSnx1UwfUgyu_BrYmolR4fh88N_m5f90b2M71tQTuEgohinWe8AJEdhj7TN4pjMbAh9PbaD5nEQc2E0zW-H8wrQnmWVb8m7I6keNJVikdXw"/>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-secondary block mb-1">MAISON LUMIÈRE</span>
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Nuit de Velours</h3>
            <p className="font-headline text-sm text-primary mt-1">2.900.000 VND</p>
          </Link>

          {/* Brand Product 3 */}
          <Link href="/products/eclat-de-jardin" className="group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low mb-4 relative">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Éclat de Jardin" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_L4WTzslX2Dl5a4TeZuK9U297_JTm_oKI2RF4z4WBLrb5FOiAc8yH8HWU8O94kz-WjaNbi94qMOZ3LVgeUlFk1eGWXyrNPHpRcLKYi7KvZ8FG4gQZJgJLu7AnFEDioJ_iwVQmEuTfzNzaA3M5mo0M3lthsJRZEQICkFalZsEQlw-791JXxbOmhB74cOgFsAF2Xcg6dkgTIPZ74ooSDIcLQeKjPLJBY53SEu4t3kMgx_K3q0ZYxcZSM0LeV5SO3OWSfDNVQNtg8w"/>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-secondary block mb-1">MAISON LUMIÈRE</span>
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Éclat de Jardin</h3>
            <p className="font-headline text-sm text-primary mt-1">2.650.000 VND</p>
          </Link>

          {/* Brand Product 4 */}
          <Link href="/products/brume-eternelle" className="group cursor-pointer pt-8">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low mb-4 relative">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Brume Éternelle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1guQmC1f32yOfxJsrcF04l_kML7Mj_ef2baZe-tL-EIai3DPNuzRL6eIkzdPNt0wrBFRo_oMGExAJAAOVPmM4EJVZG-1AsDMDYvnHz7AcdVOkEdlZfXVSWjMrmHHVPs1BM2mkNdLLXPBFBkg5m6uTnSDwW_Jx8xTy8Pr9qfNWskALcqYKOEjVHoDkETH7xFWqWfGpLWyhZiyXF1h5yrszWeIWoLHc4N2ohG_rEN7hIlJ6smV3zejBJm7DehU6BJJqpdkFQJtxRA"/>
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-secondary block mb-1">MAISON LUMIÈRE</span>
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Brume Éternelle</h3>
            <p className="font-headline text-sm text-primary mt-1">3.800.000 VND</p>
          </Link>
        </div>
      </section>

      {/* Recently Viewed (Small Slider Style) */}
      <section className="mt-32 pt-16 border-t border-outline-variant/10">
        <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-8">Sản phẩm đã xem</h4>
        <div className="flex space-x-6 overflow-x-auto pb-6 custom-scrollbar">
          <Link href="/products/santal-absolu" className="min-w-[120px] flex items-center space-x-4">
            <div className="w-16 h-16 bg-surface-container-low overflow-hidden">
              <img className="w-full h-full object-cover" data-alt="Nước hoa mini 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYDbDltgbmLZLRPCtLe3EY8xjFRWaIWH0bKn_nZUdVSI4327ZSyw-onp_-PU7FAnaQlQCpEqjxRrsdAB0ePCVAvsQnkcD7953Z25-78XqMpkqNQEsbbOk8rl7COQMBkfGc0gB2dAVm5MoVkgTnYfx_0pK8EkvK4pfGzPoCKT_e7h8fPK7k6KAtM8txWcgKHV8_esY5FKYQ3DEt8zYL_GzE4W2e_C0RmtY4fuzsejdDXJFbxPZ_u37zNqm8Fr8AZped5jxk5nnXhA"/>
            </div>
            <div>
              <p className="text-[9px] font-bold text-primary uppercase">Santal Absolu</p>
              <p className="text-[9px] text-secondary">3.100.000 VND</p>
            </div>
          </Link>
          <Link href="/products/noir-enigmatique" className="min-w-[120px] flex items-center space-x-4">
            <div className="w-16 h-16 bg-surface-container-low overflow-hidden">
              <img className="w-full h-full object-cover" data-alt="Nước hoa mini 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4rDb2gKpLYlVErpxR0lyxCsELybXutqefgGMEZQ4E48TxgPxboER17V42wB8xq3eXHZTHEhzWCswjmQvhvSpsA4Mhwie5Xynq_Bs9_J7bwsbaFFTsCWLW-t_q6ctWeh7KelNRvRRISruvQ__jciQ-aTCPzvpvg6WDHiCUbFlo6igJIVWPWBPF8bpjlxx8qH8IOb5JrhC6syv12b941VfMRkXNenLMrs1QM3wZjL-_N2z9GFZJwBym7HK9Ixm1X-0MhdbE0jclTA"/>
            </div>
            <div>
              <p className="text-[9px] font-bold text-primary uppercase">Noir Énigmatique</p>
              <p className="text-[9px] text-secondary">2.800.000 VND</p>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
