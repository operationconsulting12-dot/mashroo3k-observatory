'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Newspaper, TrendingUp } from 'lucide-react';

const nav = [
  { name: 'الرئيسية', href: '/', icon: LayoutDashboard },
  { name: 'الأخبار', href: '/news', icon: Newspaper },
  { name: 'الفرص', href: '/opportunities', icon: TrendingUp },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-l p-4">
      <div className="p-4 border-b mb-4">
        <h1 className="font-bold text-lg">مرصد مشروعك</h1>
      </div>
      <nav className="space-y-1">
        {nav.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              pathname === item.href
                ? 'bg-mashroo3k-primary/10 text-mashroo3k-primary'
                : 'hover:bg-gray-50'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}