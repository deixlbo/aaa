'use client';

import dynamic from 'next/dynamic';

const NewsPage = dynamic(() => import('../NewsPage'), { ssr: false });

export default function News() {
  return <NewsPage />;
}
