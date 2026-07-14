'use client';

import { Bell, Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b p-4 flex items-center justify-between">
      <div className="flex-1 max-w-xl relative">
        <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="بحث..."
          className="w-full pr-10 pl-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-mashroo3k-primary"
        />
      </div>
      <button className="relative">
        <Bell className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
      </button>
    </header>
  );
}