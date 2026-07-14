import { Calendar, Building2, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

interface NewsCardProps {
  title: string;
  summary: string;
  agency: string;
  url: string;
  date: Date;
}

export default function NewsCard({ title, summary, agency, url, date }: NewsCardProps) {
  return (
    <div className="card hover:shadow-md transition">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-600 mt-2 line-clamp-2">{summary}</p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span className="flex items-center gap-1"><Building2 className="w-4 h-4" /> {agency}</span>
        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {format(date, 'dd MMM yyyy', { locale: ar })}</span>
        <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-mashroo3k-primary hover:underline">
          المصدر <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}