import React from 'react';
import Link from 'next/link';

export default function UserProfilePage() {
  return (
    <main className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto flex-1 w-full">
      {/* Dashboard Header */}
      <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-secondary mb-2 block">Thành viên cao cấp</span>
          <h1 className="text-5xl md:text-6xl text-primary font-headline tracking-tight">Hồ sơ của tôi</h1>
        </div>
        <div className="flex items-center gap-4 border-l border-outline-variant/30 pl-6">
          <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center overflow-hidden">
            <img className="w-full h-full object-cover" data-alt="Portrait of a sophisticated male customer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWSAnXOxYAI8Ehn223tMaAj3Fkp9Sjb7Vxv7aDdrkMG6Z1qoemT9KDtdpLelHvEObUwd87osU2Dg1Ac4o8WH1u1Y8FuYnMLg4_zcStMzn3o4CxgsC7JODV0pLz36Qa0rEJmYWqFjIzl-KSLlfUUc-bdJ1pu75KJOKu2uC1pGP4av7WGCdpedoubwp_MKq1t7YktzIimAnoBbUt3Vcsj33MO3ORIfLtxze97KV7GGuNH7Dg1eLonXC-8LGeysEgVhiViE6WIJTYsA"/>
          </div>
          <div>
            <p className="font-medium text-lg leading-none">Minh Phan</p>
            <p className="text-sm text-secondary">minh.phan@email.com</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav className="space-y-1">
            <Link className="flex items-center gap-4 px-4 py-3 bg-primary text-on-primary rounded-lg transition-all duration-200" href="/profile">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>account_circle</span>
              <span className="font-medium">Thông tin cá nhân</span>
            </Link>
            <Link className="flex items-center gap-4 px-4 py-3 text-secondary hover:bg-surface-container-highest transition-all duration-200 rounded-lg group" href="#">
              <span className="material-symbols-outlined group-hover:text-primary">receipt_long</span>
              <span className="font-medium group-hover:text-primary">Lịch sử đơn hàng</span>
            </Link>
            <Link className="flex items-center gap-4 px-4 py-3 text-secondary hover:bg-surface-container-highest transition-all duration-200 rounded-lg group" href="#">
              <span className="material-symbols-outlined group-hover:text-primary">favorite</span>
              <span className="font-medium group-hover:text-primary">Danh sách yêu thích</span>
            </Link>
            <Link className="flex items-center gap-4 px-4 py-3 text-secondary hover:bg-surface-container-highest transition-all duration-200 rounded-lg group" href="#">
              <span className="material-symbols-outlined group-hover:text-primary">location_on</span>
              <span className="font-medium group-hover:text-primary">Địa chỉ đã lưu</span>
            </Link>
            <div className="h-[1px] bg-outline-variant/20 my-4"></div>
            <button className="w-full flex items-center gap-4 px-4 py-3 text-secondary hover:text-error transition-all duration-200">
              <span className="material-symbols-outlined">logout</span>
              <span className="font-medium">Đăng xuất</span>
            </button>
          </nav>
        </aside>

        {/* Main Content Canvas */}
        <div className="lg:col-span-9 space-y-16">
          {/* Personal Info Section */}
          <section id="personal-info">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-headline text-tertiary">Thông tin chi tiết</h2>
              <button className="text-[0.75rem] font-bold uppercase tracking-widest text-primary border-b border-primary/30 hover:border-primary transition-all pb-1">Chỉnh sửa</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 bg-surface-container-low p-8 rounded-xl">
              <div className="space-y-1">
                <label className="text-[0.65rem] font-bold uppercase tracking-widest text-secondary/70">Họ và tên</label>
                <p className="text-lg border-b border-outline-variant/20 pb-2">Phan Nhật Minh</p>
              </div>
              <div className="space-y-1">
                <label className="text-[0.65rem] font-bold uppercase tracking-widest text-secondary/70">Số điện thoại</label>
                <p className="text-lg border-b border-outline-variant/20 pb-2">+84 901 234 567</p>
              </div>
              <div className="space-y-1">
                <label className="text-[0.65rem] font-bold uppercase tracking-widest text-secondary/70">Ngày sinh</label>
                <p className="text-lg border-b border-outline-variant/20 pb-2">12/04/1992</p>
              </div>
              <div className="space-y-1">
                <label className="text-[0.65rem] font-bold uppercase tracking-widest text-secondary/70">Giới tính</label>
                <p className="text-lg border-b border-outline-variant/20 pb-2">Nam</p>
              </div>
            </div>
          </section>

          {/* Order History Section (Recent) */}
          <section id="orders">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-headline text-tertiary">Đơn hàng gần đây</h2>
              <button className="text-[0.75rem] font-bold uppercase tracking-widest text-secondary hover:text-primary transition-colors">Xem tất cả</button>
            </div>
            <div className="overflow-hidden bg-white shadow-[0_10px_40px_rgba(27,28,23,0.04)] rounded-xl border border-outline-variant/10">
              <table className="w-full text-left">
                <thead className="bg-surface-container-highest/30">
                  <tr>
                    <th className="px-6 py-4 text-[0.7rem] font-bold uppercase tracking-widest text-secondary">Mã đơn</th>
                    <th className="px-6 py-4 text-[0.7rem] font-bold uppercase tracking-widest text-secondary">Sản phẩm</th>
                    <th className="px-6 py-4 text-[0.7rem] font-bold uppercase tracking-widest text-secondary">Ngày đặt</th>
                    <th className="px-6 py-4 text-[0.7rem] font-bold uppercase tracking-widest text-secondary">Trạng thái</th>
                    <th className="px-6 py-4 text-[0.7rem] font-bold uppercase tracking-widest text-secondary text-right">Tổng tiền</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  <tr>
                    <td className="px-6 py-5 font-medium">#FLR-8821</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-surface-container-low rounded p-1">
                          <img className="w-full h-full object-contain" data-alt="Small luxury perfume bottle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAIJ84aocUQcMqaB01iURxniEPydp-WYG4owUL4yZWJluhMECasky0A4pJxidOJ2x2JUgkTbnubPBO2QZiwS_jluFN3oukEjrAHN-DBA4609xSBAyqp5uhWb9YSWbeuUNRmlgapnijGB9CFGLRvhg2a7Iylb4CUL_WScAxgEM6BkyyT2uDQ76WTIao-Y1fG7mIn3FssCMwp4tu1qSTtPqMyoeHBkJdP_VM4Xtnbb6DOaOSK_I1MfwgsvBH3UW84009NZxQB43C-A"/>
                        </div>
                        <span className="text-sm">Eclat d'Or 50ml</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm">20/10/2023</td>
                    <td className="px-6 py-5">
                      <span className="inline-block px-2 py-1 bg-green-50 text-green-700 text-[0.65rem] font-bold uppercase rounded">Đã giao</span>
                    </td>
                    <td className="px-6 py-5 text-right font-headline">3.450.000₫</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-5 font-medium">#FLR-7540</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-surface-container-low rounded p-1">
                          <img className="w-full h-full object-contain" data-alt="Classic glass perfume bottle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDb3736HqkxWHBANSOxno59ouwGj7GINhs1OSaAUIlErksr0ifecI6NBDWHi8YMD358uVEZx5ab5v50Nelw7KaYZxLPy_8ZIcwH6RXpdZFMgd3QQ6QMpyELnwjAbTjs5eyIPzmkTdN_rolHBxfA097l96Kb_SLoFbKTwIBXSzrjQ9kBsMlWkt-TXggRzOrwym15oiXtTd8diXRgaLoMdWaXxW817NV_JGAPguakxNuJBzA53PGeBhgO8KtAP5CmO2yQJazNRaIRaQ"/>
                        </div>
                        <span className="text-sm">Mystic Wood 100ml</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm">15/09/2023</td>
                    <td className="px-6 py-5">
                      <span className="inline-block px-2 py-1 bg-green-50 text-green-700 text-[0.65rem] font-bold uppercase rounded">Đã giao</span>
                    </td>
                    <td className="px-6 py-5 text-right font-headline">5.200.000₫</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Bento Grid for Addresses & Wishlist */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Addresses */}
            <section id="addresses">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-headline text-tertiary">Địa chỉ đã lưu</h2>
                <button className="material-symbols-outlined text-primary">add_location_alt</button>
              </div>
              <div className="bg-surface-container-highest/30 p-6 rounded-xl border border-outline-variant/20 relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-primary/10 text-primary text-[0.6rem] font-bold px-2 py-1 rounded uppercase">Mặc định</div>
                <h3 className="font-bold mb-2">Nhà riêng</h3>
                <p className="text-sm text-secondary leading-relaxed mb-4">
                  123 Đường Lê Lợi, Phường Bến Thành,<br/>Quận 1, TP. Hồ Chí Minh
                </p>
                <div className="flex gap-4">
                  <button className="text-[0.7rem] font-bold text-primary uppercase">Chỉnh sửa</button>
                  <button className="text-[0.7rem] font-bold text-secondary uppercase">Xóa</button>
                </div>
              </div>
            </section>

            {/* Wishlist Preview */}
            <section id="wishlist">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-headline text-tertiary">Yêu thích</h2>
                <button className="text-[0.75rem] font-bold uppercase tracking-widest text-secondary hover:text-primary transition-colors">Xem 8 sản phẩm</button>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
                <Link href="/products/velvet-rose" className="min-w-[140px] group block">
                  <div className="aspect-[4/5] bg-surface-container-low rounded-lg p-3 mb-2 relative overflow-hidden">
                    <img className="w-full h-full object-contain mix-blend-multiply transition-transform group-hover:scale-110 duration-500" data-alt="Minimalist perfume bottle in warm light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMqIa9IvlbS8g3xdqITsYSFjaFbmPQssinJ4U3eWkvNoLst1cf0zThhZrXFn_P3QYG7BMn--c7-mHHRCV59XoaZhYHecqbZqrRJLMvJXKG-iuY-6UJet7yYobYyDbKjb8t8lZMItndFTqgI_hk9L2fE6i4wdrabbZEchamnYlTEI-RBnIoH1rqxH0P86ZkOHnEor60jyMhGEX5U6cqDlBGchFteDsu0IpYeAXoSK1O9v1N7_WV0WLXPCsLP6FOO3JUFKWQFFUWBQ"/>
                    <button className="absolute top-2 right-2 material-symbols-outlined text-primary/40 hover:text-primary transition-colors" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</button>
                  </div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-widest text-secondary mb-1">Floraison</p>
                  <p className="text-sm font-medium line-clamp-1 group-hover:text-primary">Velvet Rose</p>
                  <p className="font-headline text-xs mt-1">2.900.000₫</p>
                </Link>
                
                <Link href="/products/azure-mist" className="min-w-[140px] group block">
                  <div className="aspect-[4/5] bg-surface-container-low rounded-lg p-3 mb-2 relative overflow-hidden">
                    <img className="w-full h-full object-contain mix-blend-multiply transition-transform group-hover:scale-110 duration-500" data-alt="Elegant square perfume bottle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwsOu8HXgF3oJ7PjndzCPgSTa50vAEOwqQfiCLYh7mWEctVGaMOm_yHz5qv4NQD8DbEmnPJLf3AlXxLLP8p4xbxPEYCV4RTUehQDpI_f9jcZFIXABPtwfGnoItV4JNb8TQXNXy2NaDno8BD5NVVh8GdHjdy4lg83EeS_Y1-MnchxaOkLOnFrgxhDvNVC6sdNk1yxCHPgRJvBaUq7OTRMJEVb8COWJ9_ZXLByv7aRZ7GcEL_NuNvM6sYU1hiv35SktDK6s7GgCG1A"/>
                    <button className="absolute top-2 right-2 material-symbols-outlined text-primary/40 hover:text-primary transition-colors" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</button>
                  </div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-widest text-secondary mb-1">Floraison</p>
                  <p className="text-sm font-medium line-clamp-1 group-hover:text-primary">Azure Mist</p>
                  <p className="font-headline text-xs mt-1">3.150.000₫</p>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
