'use client';

import dynamic from 'next/dynamic';

const ResidentLoginPage = dynamic(() => import('../ResidentLoginPage'), { ssr: false });

export default function LoginPage() {
  return <ResidentLoginPage />;
}
