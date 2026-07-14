'use client';

import { useState, useEffect } from 'react';
import { Briefcase, User, Target } from 'lucide-react';

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/opportunities')
      .then(res => res.json())
      .then(data => {
        if (data.success) setOpportunities(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-mashroo3k-primary"></div></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">مركز الفرص</h1>
      <div className="grid gap-4">
        {opportunities.map((item) => (
          <div key={item.id} className="card">
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-gray-600">
              <div className="flex items-center gap-2"><Target className="w-4 h-4" /> {item.targetClient}</div>
              <div className="flex items-center gap-2"><User className="w-4 h-4" /> {item.decisionMaker}</div>
              <div className="flex items-center gap-2"><Briefcase className="w-4 h-4" /> {item.serviceOffer}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}