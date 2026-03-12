'use client';

import dynamic from 'next/dynamic';

const BlotterPage = dynamic(() => import('../BlotterPage'), { ssr: false });

export default function Blotter() {
  return <BlotterPage />;
}
