import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';

export async function GET() {
  try {
    const news = await prisma.newsItem.findMany({
      include: { analysis: true },
      orderBy: { publishedAt: 'desc' },
      take: 50,
    });
    return NextResponse.json({ success: true, data: news });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch news' }, { status: 500 });
  }
}