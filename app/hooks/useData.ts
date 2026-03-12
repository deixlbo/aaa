import { useState, useEffect } from 'react';

export interface Resident {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  civil: string;
  purok: string;
  contact: string;
  address: string;
  indigent: boolean;
  regDate: string;
}

export interface Document {
  id: number;
  orderId: string;
  docType: string;
  requestor: string;
  purpose: string;
  contact: string;
  date: string;
  status: string;
}

export interface BlotterReport {
  id: string;
  recipient: string;
  subject: string;
  type: string;
  date: string;
  time: string;
  location: string;
  persons: string;
  description: string;
  dateFiled: string;
  status: string;
}

export interface Program {
  id: number;
  name: string;
  type: string;
  beneficiaries: string;
  beneficiaryCount: number;
  budget: number;
  source: string;
  start: string;
  end: string;
  status: string;
  head: string;
  desc: string;
  activities: string;
  output: string;
}

export interface Project {
  id: number;
  name: string;
  budget: string;
  budgetSrc: string;
  start: string;
  end: string;
  timeline: string;
  status: string;
  contractor: string;
  location: string;
  coords: string;
  desc: string;
  scope: string;
  objectives: string;
  progress: number;
  documents: Record<string, boolean>;
  equipment: Array<{ item: string; brand: string; unit: string; qty: number; price: number }>;
}

export interface Official {
  id: number;
  name: string;
  position: string;
  committee: string;
  start: string;
  end: string;
  contact: string;
  email: string;
  status: string;
}

export interface Business {
  id: number;
  name: string;
  owner: string;
  type: string;
  permit: string;
  expiry: string;
  location: string;
  status: string;
}

export function useData<T>(key: string, initialData: T[]): [T[], (data: T[]) => void] {
  const [data, setData] = useState<T[]>(initialData);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        setData(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse stored data:', error);
      }
    }
  }, [key]);

  const updateData = (newData: T[]) => {
    setData(newData);
    if (isClient) {
      localStorage.setItem(key, JSON.stringify(newData));
    }
  };

  return [data, updateData];
}
