'use client';

import dynamic from 'next/dynamic';

const ResidentsPage = dynamic(() => import('../ResidentsPage'), { ssr: false });

export default function Residents() {
  return <ResidentsPage />;
}
