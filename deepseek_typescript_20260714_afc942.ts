import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { generateContentHash } from '@/lib/utils/hash';

// بيانات تجريبية للمزامنة
const SAMPLE_NEWS = [
  {
    title: 'خادم الحرمين الشريفين يترأس جلسة مجلس الوزراء',
    summary: 'ترأس خادم الحرمين الشريفين جلسة مجلس الوزراء اليوم في الرياض.',
    agency: 'وكالة الأنباء السعودية',
    url: 'https://www.spa.gov.sa/123',
    date: new Date(),
    sector: 'سياسي',
    topics: ['سياسي', 'حكومة'],
  },
  {
    title: 'وزارة الاستثمار تعلن حوافز جديدة للمستثمرين',
    summary: 'أعلنت وزارة الاستثمار عن حزمة حوافز جديدة لجذب الاستثمارات.',
    agency: 'وكالة الأنباء السعودية',
    url: 'https://www.spa.gov.sa/456',
    date: new Date(Date.now() - 86400000),
    sector: 'اقتصاد',
    topics: ['استثمار', 'اقتصاد'],
  },
];

export async function POST(request: NextRequest) {
  const auth = request.headers.get('authorization');
  if (auth !== `Bearer ${process.env.SYNC_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    let newCount = 0;
    const source = await prisma.source.findFirst() || await prisma.source.create({
      data: {
        name: 'وكالة الأنباء السعودية',
        baseUrl: 'https://www.spa.gov.sa',
        connectorType: 'api',
        isEnabled: true,
      },
    });

    for (const item of SAMPLE_NEWS) {
      const hash = generateContentHash(item.url, item.title, item.date);
      const existing = await prisma.newsItem.findUnique({ where: { contentHash: hash } });
      if (!existing) {
        await prisma.newsItem.create({
          data: {
            title: item.title,
            officialSummary: item.summary,
            agencyName: item.agency,
            sourceUrl: item.url,
            publishedAt: item.date,
            sector: item.sector,
            topics: item.topics,
            contentHash: hash,
            sourceId: source.id,
          },
        });
        newCount++;
      }
    }

    await prisma.source.update({
      where: { id: source.id },
      data: { lastSyncAt: new Date() },
    });

    return NextResponse.json({ success: true, newItems: newCount });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}