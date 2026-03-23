"use client";
import React, { useState, use } from "react";
import Link from "next/link";
import { ArrowLeft, User, MapPin, CreditCard, ShoppingBag, CheckCircle } from "lucide-react";
import { mockOrders, OrderStatus } from "../page";

// Fake line items for UI mapping
const mockLineItems = [
  { id: 1, name: "Le Labo Santal 33", variant: "100ml", price: 6800000, quantity: 1 },
  { id: 2, name: "Diptyque Another 13", variant: "50ml", price: 4200000, quantity: 1 }
];

export default function AdminOrderDetails({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const orderId = unwrappedParams.id;
  const orderInfo = mockOrders.find(o => o.id === orderId) || mockOrders[0];
  
  const [status, setStatus] = useState<OrderStatus>(orderInfo.status);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusUpdate = () => {
    setIsUpdating(true);
    setTimeout(() => {
      setIsUpdating(false);
      alert("Cập nhật trạng thái thành công!");
    }, 600);
  };

  const getStatusColor = (s: OrderStatus) => {
    switch (s) {
      case "completed": case "delivered": return "bg-green-100 text-green-700";
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "packed": case "shipping": return "bg-blue-100 text-blue-700";
      case "cancelled": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-8 w-full max-w-5xl mx-auto font-body">
      <Link href="/admin/orders" className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors text-sm mb-8">
        <ArrowLeft className="w-4 h-4" /> Về danh sách đơn hàng
      </Link>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <h2 className="text-3xl font-serif text-primary tracking-tight">Đơn hàng {orderId}</h2>
            <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-medium ${getStatusColor(status)}`}>
              {status}
            </span>
          </div>
          <p className="text-secondary text-sm">Đặt lúc: {orderInfo.date} 14:03 PM</p>
        </div>
        
        <div className="flex items-center gap-3 bg-surface p-2 rounded-lg border border-outline-variant/20 shadow-sm">
          <select 
            value={status}
            onChange={(e) => setStatus(e.target.value as OrderStatus)}
            className="bg-transparent border-none text-sm font-medium focus:ring-0 outline-none cursor-pointer"
          >
            <option value="pending">Chờ xử lý</option>
            <option value="packed">Đã đóng gói</option>
            <option value="shipping">Đang giao</option>
            <option value="delivered">Đã giao</option>
            <option value="completed">Hoàn thành</option>
            <option value="cancelled">Đã hủy</option>
          </select>
          <button 
            onClick={handleStatusUpdate}
            disabled={isUpdating}
            className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded text-xs uppercase tracking-widest hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            {isUpdating ? "Đang cập nhật..." : <><CheckCircle className="w-3.5 h-3.5" /> Lưu</>}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-surface rounded-xl border border-outline-variant/20 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant/20 flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-secondary" />
              <h3 className="font-medium text-lg text-primary">Sản phẩm đặt mua</h3>
            </div>
            <div className="p-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-secondary border-b border-outline-variant/10 text-xs uppercase tracking-widest font-label">
                    <th className="pb-3 font-normal">Sản phẩm</th>
                    <th className="pb-3 font-normal text-center">SL</th>
                    <th className="pb-3 font-normal text-right">Tổng</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/5">
                  {mockLineItems.map(item => (
                    <tr key={item.id}>
                      <td className="py-4">
                        <p className="font-medium text-primary">{item.name}</p>
                        <p className="text-secondary text-xs mt-1">{item.variant}</p>
                      </td>
                      <td className="py-4 text-center">{item.quantity}</td>
                      <td className="py-4 text-right font-medium">{(item.price * item.quantity).toLocaleString("vi-VN")} ₫</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-8 pt-4 border-t border-outline-variant/10 flex flex-col items-end gap-2 text-sm">
                <div className="w-64 flex justify-between text-secondary">
                  <span>Tạm tính</span>
                  <span>11.000.000 ₫</span>
                </div>
                <div className="w-64 flex justify-between text-secondary">
                  <span>Phí ship</span>
                  <span>Miễn phí</span>
                </div>
                <div className="w-64 flex justify-between font-medium text-lg mt-2 pt-2 border-t border-outline-variant/10">
                  <span>Tổng tiền</span>
                  <span className="text-primary">11.000.000 ₫</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface rounded-xl border border-outline-variant/20 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-5 h-5 text-secondary" />
              <h3 className="font-medium text-lg text-primary">Khách hàng</h3>
            </div>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-secondary mb-1 text-xs">Tên khách hàng</p>
                <p className="font-medium text-primary">{orderInfo.customer}</p>
              </div>
              <div className="pt-3 border-t border-outline-variant/10">
                <p className="text-secondary mb-1 text-xs">Thông tin liên hệ</p>
                <p className="text-primary">0987 654 321</p>
                <p className="text-primary text-xs mt-1">customer@example.com</p>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-xl border border-outline-variant/20 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-5 h-5 text-secondary" />
              <h3 className="font-medium text-lg text-primary">Giao hàng</h3>
            </div>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-secondary mb-1 text-xs">Địa chỉ</p>
                <p className="font-medium text-primary">123 Phố Nước Hoa, Quận 1</p>
                <p className="text-primary text-xs mt-1">TP. Hồ Chí Minh, Việt Nam</p>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-xl border border-outline-variant/20 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <CreditCard className="w-5 h-5 text-secondary" />
              <h3 className="font-medium text-lg text-primary">Thanh toán</h3>
            </div>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center">
                <p className="text-secondary">Phương thức</p>
                <p className="font-medium">Chuyển khoản</p>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-outline-variant/10">
                <p className="text-secondary">Tình trạng</p>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs">Đã thanh toán</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
