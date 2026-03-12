'use client';

import dynamic from 'next/dynamic';

const IndexPage = dynamic(() => import('./IndexPage'), { ssr: false });

export default function OfficialsPage() {
  return <IndexPage />;
}
