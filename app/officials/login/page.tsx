'use client';

import dynamic from 'next/dynamic';

const OfficialLoginPage = dynamic(() => import('../OfficialLoginPage'), { ssr: false });

export default function LoginPage() {
  return <OfficialLoginPage />;
}
