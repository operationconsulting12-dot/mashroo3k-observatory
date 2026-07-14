'use client';

import { useState, useEffect } from 'react';
import NewsCard from '@/components/common/NewsCard';

interface NewsItem {
  id: string;
  title: string;
  officialSummary: string;
  agencyName: string;
  sourceUrl: string;
  publishedAt: string;
}

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => {
        if (data.success) setNews(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-mashroo3k-primary"></div></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">ذكاء السوق</h1>
      <div className="space-y-4">
        {news.map((item) => (
          <NewsCard
            key={item.id}
            title={item.title}
            summary={item.officialSummary}
            agency={item.agencyName}
            url={item.sourceUrl}
            date={new Date(item.publishedAt)}
          />
        ))}
      </div>
    </div>
  );
}