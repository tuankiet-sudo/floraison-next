import React from 'react';

export default function AdminAnalyticsPage() {
  return (
    <div className="flex flex-col flex-1 bg-surface">
      <div className="p-12 flex-1">
        {/* Header Section */}
        <header className="flex justify-between items-end mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-secondary mb-2 block font-label">Dữ liệu hệ thống</span>
            <h2 className="text-4xl font-headline text-primary">Phân tích chuyên sâu</h2>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-surface-container-low px-4 py-2 rounded flex items-center space-x-2 text-sm border-b border-outline-variant/30">
              <span className="material-symbols-outlined text-sm" data-icon="calendar_today">calendar_today</span>
              <span className="font-body">Tháng này (Tháng 5, 2024)</span>
            </div>
            <button className="bg-primary text-on-primary px-6 py-2.5 rounded text-sm font-medium hover:opacity-90 transition-opacity font-body">
              Xuất báo cáo
            </button>
          </div>
        </header>

        {/* KPI Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-surface-container-low p-8 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 opacity-5">
              <span className="material-symbols-outlined text-9xl">payments</span>
            </div>
            <p className="text-xs uppercase tracking-widest text-secondary font-semibold mb-4 font-label">Total Sales</p>
            <div className="flex items-baseline space-x-2">
              <h3 className="text-3xl font-headline text-primary">1.240.000.000</h3>
              <span className="text-xs font-headline text-primary">VND</span>
            </div>
            <div className="mt-4 flex items-center text-xs text-[#15803d]">
              <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
              <span className="font-body">+12% so với tháng trước</span>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-8 relative overflow-hidden border-l-2 border-primary/10">
            <div className="absolute -right-4 -top-4 opacity-5">
              <span className="material-symbols-outlined text-9xl">shopping_cart</span>
            </div>
            <p className="text-xs uppercase tracking-widest text-secondary font-semibold mb-4 font-label">Orders</p>
            <div className="flex items-baseline space-x-2">
              <h3 className="text-3xl font-headline text-primary">856</h3>
            </div>
            <div className="mt-4 flex items-center text-xs text-primary">
              <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
              <span className="font-body">+5% tăng trưởng</span>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-8 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 opacity-5">
              <span className="material-symbols-outlined text-9xl">person_add</span>
            </div>
            <p className="text-xs uppercase tracking-widest text-secondary font-semibold mb-4 font-label">New Customers</p>
            <div className="flex items-baseline space-x-2">
              <h3 className="text-3xl font-headline text-primary">124</h3>
            </div>
            <div className="mt-4 flex items-center text-xs text-secondary">
              <span className="material-symbols-outlined text-sm mr-1">history</span>
              <span className="font-body">Ổn định theo tuần</span>
            </div>
          </div>
        </div>

        {/* Charts Section (Asymmetric) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
          {/* Revenue Trend Chart Placeholder */}
          <div className="lg:col-span-3 bg-surface-container-low p-8">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-xl font-headline text-primary">Xu hướng doanh thu</h3>
              <div className="flex space-x-2 items-center">
                <span className="w-3 h-3 rounded-full bg-primary"></span>
                <span className="text-[10px] uppercase tracking-tighter text-secondary font-label">Doanh thu thực tế</span>
              </div>
            </div>
            {/* Abstract visual representation of a chart */}
            <div className="h-64 flex items-end justify-between space-x-2">
              <div className="w-full bg-primary/10 h-32 hover:bg-primary/20 transition-colors"></div>
              <div className="w-full bg-primary/10 h-40 hover:bg-primary/20 transition-colors"></div>
              <div className="w-full bg-primary/10 h-24 hover:bg-primary/20 transition-colors"></div>
              <div className="w-full bg-primary/10 h-56 hover:bg-primary/20 transition-colors"></div>
              <div className="w-full bg-primary/10 h-48 hover:bg-primary/20 transition-colors"></div>
              <div className="w-full bg-primary h-60 hover:opacity-90 transition-colors"></div>
              <div className="w-full bg-primary/10 h-52 hover:bg-primary/20 transition-colors"></div>
            </div>
            <div className="flex justify-between mt-4 text-[10px] uppercase tracking-widest text-secondary font-label">
              <span>Thứ 2</span><span>Thứ 3</span><span>Thứ 4</span><span>Thứ 5</span><span>Thứ 6</span><span>Thứ 7</span><span>Chủ nhật</span>
            </div>
          </div>
          
          {/* Order Analysis Small Chart */}
          <div className="lg:col-span-2 bg-primary text-on-primary p-8">
            <h3 className="text-xl font-headline mb-8">Phân tích đơn hàng</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs mb-2 font-body">
                  <span>Thành công</span>
                  <span>85%</span>
                </div>
                <div className="h-1 bg-on-primary/10 w-full overflow-hidden">
                  <div className="h-full bg-on-primary w-[85%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-2 font-body">
                  <span>Đang xử lý</span>
                  <span>10%</span>
                </div>
                <div className="h-1 bg-on-primary/10 w-full overflow-hidden">
                  <div className="h-full bg-on-primary/50 w-[10%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-2 font-body">
                  <span>Đã hủy</span>
                  <span>5%</span>
                </div>
                <div className="h-1 bg-on-primary/10 w-full overflow-hidden">
                  <div className="h-full bg-error w-[5%]"></div>
                </div>
              </div>
            </div>
            <div className="mt-12 p-4 border border-on-primary/20">
              <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1 font-label">Ghi chú vận hành</p>
              <p className="text-sm italic font-headline leading-relaxed">"Tỷ lệ hoàn hàng giảm 2% so với tuần trước nhờ quy trình kiểm định mới."</p>
            </div>
          </div>
        </div>

        {/* Recent Activity Table Section */}
        <section className="mt-16">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-headline text-primary">Hoạt động gần đây</h3>
            <a className="text-xs uppercase tracking-widest text-primary font-bold border-b border-primary/20 pb-1 font-label" href="#">Xem tất cả</a>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30">
                  <th className="py-4 text-[10px] uppercase tracking-widest text-secondary font-bold font-label">Mã Đơn</th>
                  <th className="py-4 text-[10px] uppercase tracking-widest text-secondary font-bold font-label">Khách Hàng</th>
                  <th className="py-4 text-[10px] uppercase tracking-widest text-secondary font-bold font-label">Sản Phẩm</th>
                  <th className="py-4 text-[10px] uppercase tracking-widest text-secondary font-bold font-label">Giá Trị</th>
                  <th className="py-4 text-[10px] uppercase tracking-widest text-secondary font-bold font-label">Trạng Thái</th>
                  <th className="py-4 text-right text-[10px] uppercase tracking-widest text-secondary font-bold font-label">Thời Gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                <tr className="hover:bg-surface-container-low transition-colors duration-200 group">
                  <td className="py-6 font-headline text-primary">#FLR-9021</td>
                  <td className="py-6">
                    <div className="flex items-center space-x-3">
                      <span className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-[10px] font-bold">NH</span>
                      <span className="text-sm font-medium font-body">Nguyễn Hoàng Nam</span>
                    </div>
                  </td>
                  <td className="py-6 text-sm text-secondary font-body">L'Aube Rose 100ml</td>
                  <td className="py-6 font-headline text-primary">3.250.000đ</td>
                  <td className="py-6">
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-[10px] uppercase font-bold tracking-tighter">Hoàn tất</span>
                  </td>
                  <td className="py-6 text-right text-xs text-secondary opacity-60 font-body">12:45 PM</td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors duration-200 group">
                  <td className="py-6 font-headline text-primary">#FLR-9020</td>
                  <td className="py-6">
                    <div className="flex items-center space-x-3">
                      <span className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-[10px] font-bold">TT</span>
                      <span className="text-sm font-medium font-body">Trần Thanh Thảo</span>
                    </div>
                  </td>
                  <td className="py-6 text-sm text-secondary font-body">Nuit Étoilée EDP</td>
                  <td className="py-6 font-headline text-primary">2.800.000đ</td>
                  <td className="py-6">
                    <span className="px-3 py-1 bg-secondary-container text-secondary text-[10px] uppercase font-bold tracking-tighter">Đang giao</span>
                  </td>
                  <td className="py-6 text-right text-xs text-secondary opacity-60 font-body">11:20 AM</td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors duration-200 group">
                  <td className="py-6 font-headline text-primary">#FLR-9019</td>
                  <td className="py-6">
                    <div className="flex items-center space-x-3">
                      <span className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-[10px] font-bold">LM</span>
                      <span className="text-sm font-medium font-body">Lê Minh Anh</span>
                    </div>
                  </td>
                  <td className="py-6 text-sm text-secondary font-body">Discovery Set 5x2ml</td>
                  <td className="py-6 font-headline text-primary">950.000đ</td>
                  <td className="py-6">
                    <span className="px-3 py-1 bg-primary text-on-primary text-[10px] uppercase font-bold tracking-tighter">Chờ xác nhận</span>
                  </td>
                  <td className="py-6 text-right text-xs text-secondary opacity-60 font-body">Hôm qua</td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors duration-200 group">
                  <td className="py-6 font-headline text-primary">#FLR-9018</td>
                  <td className="py-6">
                    <div className="flex items-center space-x-3">
                      <span className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-[10px] font-bold">VP</span>
                      <span className="text-sm font-medium font-body">Vũ Phượng</span>
                    </div>
                  </td>
                  <td className="py-6 text-sm text-secondary font-body">L'Ombre dans l'Eau</td>
                  <td className="py-6 font-headline text-primary">4.100.000đ</td>
                  <td className="py-6">
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-[10px] uppercase font-bold tracking-tighter">Hoàn tất</span>
                  </td>
                  <td className="py-6 text-right text-xs text-secondary opacity-60 font-body">Hôm qua</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Bottom Insight Card */}
        <div className="mt-20 bg-surface-container-high p-12 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h4 className="text-2xl font-headline text-primary mb-4">Gợi ý chiến lược tháng 6</h4>
            <p className="text-secondary leading-relaxed max-w-xl font-body">
              Dựa trên xu hướng mua hàng 30 ngày qua, dòng nước hoa hương gỗ đang có sự gia tăng đột biến (24%) tại khu vực TP. Hồ Chí Minh. Chúng tôi đề xuất tăng ngân sách quảng cáo cho bộ sưu tập "Rừng Sương" vào tuần sau.
            </p>
          </div>
          <div className="w-full md:w-64 aspect-[4/5] bg-surface relative">
            <img alt="Product Insight" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700" data-alt="Close up of a luxury perfume bottle in dramatic lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOdlE5Gd1ILR9ygEQKjIcRoi0DxG0V761HkA0IO0yQVDm1mu0odUQR68zJ861bSN5GYW6CeL5ngmUVYoYo-zwHSjYp1al7sEgVpHQeKw8gFwlnNfp1Dq3tSWm9J1mju2SsJo6u7ets4JV5rZszKSIxADX1w_VdHmB_m72MtuvPiY2mU_5-R50JTEgzXs-Xak86-HCWje0RIxHBGM_B1LLGgQOJwbYF_baSfdvodzU126ziBGq3-qgbQ5Q_nT2fVzi0o8KxHdwH6w"/>
            <div className="absolute inset-0 border-[12px] border-surface-container-high/30 pointer-events-none"></div>
          </div>
        </div>
      </div>

      {/* Footer for context */}
      <footer className="bg-surface-container-low py-12 px-12 border-t border-outline-variant/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h4 className="font-headline text-2xl uppercase tracking-widest text-[#40010c] mb-6">FLORAISON</h4>
            <p className="text-sm text-secondary leading-relaxed font-body">Hệ thống quản trị nội bộ dành cho nhân viên và ban điều hành Floraison Perfumery.</p>
          </div>
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-widest font-bold text-primary font-label">Hệ thống</p>
            <ul className="space-y-2 text-sm text-secondary font-body">
              <li className="hover:underline underline-offset-4 cursor-pointer">Máy chủ trung tâm</li>
              <li className="hover:underline underline-offset-4 cursor-pointer">Bảo mật đa tầng</li>
              <li className="hover:underline underline-offset-4 cursor-pointer">Log hệ thống</li>
            </ul>
          </div>
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-widest font-bold text-primary font-label">Liên hệ IT</p>
            <ul className="space-y-2 text-sm text-secondary font-body">
              <li className="hover:underline underline-offset-4 cursor-pointer">Hỗ trợ kỹ thuật</li>
              <li className="hover:underline underline-offset-4 cursor-pointer">Báo cáo lỗi</li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-primary mb-6 font-label">Trạng thái</p>
            <div className="flex items-center space-x-2 text-sm text-[#15803d] font-medium font-body">
              <span className="w-2 h-2 rounded-full bg-[#16a34a] animate-pulse"></span>
              <span>Tất cả hệ thống đang hoạt động</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-outline-variant/10 text-[10px] uppercase tracking-widest text-secondary text-center font-label">
          © 2024 FLORAISON. Tất cả quyền được bảo lưu.
        </div>
      </footer>
    </div>
  );
}
