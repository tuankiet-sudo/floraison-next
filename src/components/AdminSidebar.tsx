'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from "@/i18n/LanguageContext";

export default function AdminSidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const links = [
    { href: '/admin', label: t('admin.products') || 'Products', icon: 'inventory_2' },
    { href: '/admin/orders', label: t('admin.orders') || 'Orders', icon: 'shopping_bag' },
    { href: '/admin/blogs', label: t('admin.blogs') || 'Blog', icon: 'edit_note' },
    { href: '/admin/analytics', label: t('admin.analytics') || 'Analytics', icon: 'analytics' },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 border-r border-outline-variant/20 bg-surface-container-low flex flex-col py-8 z-40">
      <div className="px-8 mb-12">
        <Link href="/admin">
          <h1 className="font-headline italic text-lg text-primary">{t('admin.panel') || 'Admin Panel'}</h1>
        </Link>
        <p className="font-label text-[10px] tracking-[0.2em] uppercase text-secondary mt-1">Floraison Editorial</p>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        {links.map((link) => {
          const isActive = pathname === link.href || (link.href !== '/admin' && pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                isActive
                  ? 'flex items-center bg-primary text-on-primary rounded-r-full py-3 px-8 my-1 transition-transform duration-200 hover:translate-x-1'
                  : 'flex items-center text-secondary py-3 px-8 my-1 hover:bg-surface-container-highest transition-transform duration-200 hover:translate-x-1'
              }
            >
              <span className="material-symbols-outlined mr-3" data-icon={link.icon}>{link.icon}</span>
              <span className="font-label text-sm tracking-wide uppercase">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-8 mb-8">
        <button className="w-full py-3 px-4 bg-primary-container text-on-primary-container text-[11px] tracking-widest uppercase font-semibold hover:opacity-90 transition-opacity">
          {t('admin.newCollection') || 'New Collection'}
        </button>
      </div>
      
      <div className="border-t border-outline-variant/10 pt-6">
        <Link href="/" className="flex items-center text-secondary py-2 px-8 hover:text-primary transition-colors">
          <span className="material-symbols-outlined mr-3" data-icon="storefront">storefront</span>
          <span className="font-label text-[11px] tracking-widest uppercase">{t('common.goHome') || 'Storefront'}</span>
        </Link>
        <Link href="#" className="flex items-center text-secondary py-2 px-8 hover:text-primary transition-colors">
          <span className="material-symbols-outlined mr-3" data-icon="settings">settings</span>
          <span className="font-label text-[11px] tracking-widest uppercase">{t('admin.settings') || 'Settings'}</span>
        </Link>
        <Link href="#" className="flex items-center text-secondary py-2 px-8 hover:text-error transition-colors">
          <span className="material-symbols-outlined mr-3" data-icon="logout">logout</span>
          <span className="font-label text-[11px] tracking-widest uppercase">{t('admin.logout') || 'Logout'}</span>
        </Link>
      </div>
    </aside>
  );
}
