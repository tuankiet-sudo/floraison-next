import React from 'react';
import AdminSidebar from '@/components/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background text-on-background min-h-screen font-body text-sm relative">
      <AdminSidebar />
      {/* Content */}
      <div className="ml-64 flex flex-col min-h-screen">
        {children}
      </div>
    </div>
  );
}
