"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Filter, Eye, Plus } from "lucide-react";

export type OrderStatus = "pending" | "packed" | "shipping" | "delivered" | "completed" | "cancelled";

export const mockOrders = [
  { id: "ORD-9281", customer: "Trần Lê Mai", date: "2026-03-22", total: 4500000, status: "pending" as OrderStatus },
  { id: "ORD-9280", customer: "Nguyễn Minh", date: "2026-03-21", total: 1250000, status: "packed" as OrderStatus },
  { id: "ORD-9279", customer: "Hoa Nguyen", date: "2026-03-20", total: 8900000, status: "completed" as OrderStatus },
  { id: "ORD-9278", customer: "Le Tuan", date: "2026-03-19", total: 3200000, status: "completed" as OrderStatus },
  { id: "ORD-9277", customer: "Vo Vo", date: "2026-03-18", total: 5400000, status: "cancelled" as OrderStatus },
];

export default function AdminOrdersList() {
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filteredOrders = mockOrders.filter(order => {
    if (filter !== "all" && order.status !== filter) return false;
    if (search && !order.customer.toLowerCase().includes(search.toLowerCase()) && !order.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const getStatusStyle = (status: OrderStatus) => {
    switch (status) {
      case "completed": case "delivered": return "bg-green-100 text-green-700 border-green-200";
      case "pending": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "packed": case "shipping": return "bg-blue-100 text-blue-700 border-blue-200";
      case "cancelled": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="p-8 w-full max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-serif text-primary tracking-tight mb-2">Đơn hàng</h2>
          <p className="text-secondary text-sm">Quản lý và cập nhật tiến độ đơn hàng của khách.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded hover:bg-primary/90 transition-colors text-sm font-label uppercase tracking-widest">
          <Plus className="w-4 h-4" />
          Tạo đơn mới
        </button>
      </div>

      <div className="bg-surface border border-outline-variant/20 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-outline-variant/20 flex gap-4 md:items-center flex-col md:flex-row justify-between bg-[#fbfaf1]/40">
          <div className="relative w-full md:w-96 flex items-center">
            <Search className="w-4 h-4 text-secondary absolute left-3" />
            <input 
              type="text" 
              placeholder="Tìm theo mã hoặc khách hàng..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-surface border border-outline-variant/30 rounded pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-secondary" />
            <select 
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="bg-surface border border-outline-variant/30 rounded px-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="pending">Chờ xử lý</option>
              <option value="packed">Đã đóng gói</option>
              <option value="completed">Hoàn thành</option>
              <option value="cancelled">Đã hủy</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#fbfaf1] text-xs font-label uppercase tracking-widest text-secondary border-b border-outline-variant/20">
              <tr>
                <th className="px-6 py-4 font-normal">Mã đơn</th>
                <th className="px-6 py-4 font-normal">Khách hàng</th>
                <th className="px-6 py-4 font-normal">Ngày đặt</th>
                <th className="px-6 py-4 font-normal">Tổng giá trị</th>
                <th className="px-6 py-4 font-normal">Trạng thái</th>
                <th className="px-6 py-4 font-normal text-right">Chi tiết</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {filteredOrders.map(order => (
                <tr key={order.id} className="hover:bg-surface-variant/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-primary">{order.id}</td>
                  <td className="px-6 py-4">{order.customer}</td>
                  <td className="px-6 py-4 text-secondary">{order.date}</td>
                  <td className="px-6 py-4">{order.total.toLocaleString("vi-VN")} ₫</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest border font-medium ${getStatusStyle(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link href={`/admin/orders/${order.id}`} className="inline-flex items-center justify-center text-secondary hover:text-primary transition-colors p-2">
                      <Eye className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-secondary">
                    Không tìm thấy đơn hàng phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
