'use client';

import dynamic from 'next/dynamic';

const BusinessesPage = dynamic(() => import('../BusinessesPage'), { ssr: false });

export default function Businesses() {
  return <BusinessesPage />;
}
