'use client';

import { useEffect, useState } from 'react';
import StatsCards from '@/components/common/StatsCards';
import { Newspaper, TrendingUp, CheckCircle2, Clock } from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState({ total: 0, reviewed: 0, high: 0, pending: 0 });

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStats({
            total: data.data.length,
            reviewed: data.data.filter((n: any) => n.analysis).length,
            high: data.data.filter((n: any) => n.analysis?.confidence > 80).length,
            pending: data.data.filter((n: any) => !n.analysis).length,
          });
        }
      })
      .catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">لوحة التحكم</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCards title="إجمالي الأخبار" value={stats.total} icon={Newspaper} color="blue" />
        <StatsCards title="تمت المراجعة" value={stats.reviewed} icon={CheckCircle2} color="green" />
        <StatsCards title="فرص عالية" value={stats.high} icon={TrendingUp} color="red" />
        <StatsCards title="معلقة" value={stats.pending} icon={Clock} color="yellow" />
      </div>
    </div>
  );
}