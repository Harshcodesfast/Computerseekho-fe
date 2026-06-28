import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initialEnquiries, Enquiry } from '@/data/enquiries';

interface DataContextType {
  enquiries: Enquiry[];
  setEnquiries: React.Dispatch<React.SetStateAction<Enquiry[]>>;
  addEnquiry: (enq: Omit<Enquiry, 'id'>) => number; // returns the new id
  updateEnquiry: (id: number, updates: Partial<Enquiry>) => void;
}

const DataContext = createContext<DataContextType | null>(null);

const STORAGE_KEY = 'smvita_enquiries';

// Initialize enquiries from localStorage (if exists) OR use mock initial data.
// This bridges the public-facing enquiry forms and the admin back-office —
// enquiries created on the website show up in the admin Follow-up page.
function loadInitialEnquiries(): Enquiry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    // ignore corrupted storage
  }
  return initialEnquiries;
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(loadInitialEnquiries);

  // Persist every change to localStorage so public submissions are visible in admin
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries));
    } catch (err) {
      // ignore quota errors
    }
  }, [enquiries]);

  const addEnquiry = (enq: Omit<Enquiry, 'id'>): number => {
    const newId = Math.max(...enquiries.map(e => e.id), 1000) + 1;
    const record = { ...enq, id: newId } as Enquiry;
    setEnquiries(prev => [...prev, record]);
    return newId;
  };

  const updateEnquiry = (id: number, updates: Partial<Enquiry>) => {
    setEnquiries(prev => prev.map(e => (e.id === id ? { ...e, ...updates } : e)));
  };

  return (
    <DataContext.Provider value={{ enquiries, setEnquiries, addEnquiry, updateEnquiry }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
