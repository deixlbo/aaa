'use client';

import dynamic from 'next/dynamic';

const ProfilePage = dynamic(() => import('../ProfilePage'), { ssr: false });

export default function Profile() {
  return <ProfilePage />;
}
