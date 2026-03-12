'use client';

import dynamic from 'next/dynamic';

const ProgramsPage = dynamic(() => import('../ProgramsPage'), { ssr: false });

export default function Programs() {
  return <ProgramsPage />;
}
