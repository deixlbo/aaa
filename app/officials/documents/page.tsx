'use client';

import dynamic from 'next/dynamic';

const DocumentsPage = dynamic(() => import('../DocumentsPage'), { ssr: false });

export default function Documents() {
  return <DocumentsPage />;
}
