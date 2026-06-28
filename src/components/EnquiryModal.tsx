import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { useData } from '@/context/DataContext';
import { staff } from '@/data/staff';
import Toast from './Toast';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledCourse?: string;
}

// Generates a date N days from today in YYYY-MM-DD format
const futureDate = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

export default function EnquiryModal({ isOpen, onClose, prefilledCourse = '' }: EnquiryModalProps) {
  const { addEnquiry } = useData();
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: prefilledCourse });
  const [toast, setToast] = useState({ show: false, message: '' });

  // Keep prefilledCourse in sync when the modal re-opens with a different course
  React.useEffect(() => {
    if (isOpen) setForm(prev => ({ ...prev, course: prev.course || prefilledCourse }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would POST to the backend API which then writes to the enquiries table.
    // Here we directly append to the shared DataContext so the admin Follow-up page sees it.
    const newId = addEnquiry({
      enquirerName: form.name,
      studentName: form.name,
      phone: form.phone,
      alternatePhone: '',
      email: form.email,
      ageGroup: 'College Students', // default — user can refine in admin
      course: form.course || 'Not specified',
      modeOfEnquiry: 'Online',     // marks as coming from the website
      enquiryDate: new Date().toISOString().split('T')[0],
      assignedStaff: staff[0].name, // round-robin / pick first counsellor
      followUpDate: futureDate(3),
      remarks: 'Submitted via website Enquiry form.',
      status: 'open',
    });

    setToast({ show: true, message: `Enquiry #${newId} submitted! Our team will contact you soon.` });
    setForm({ name: '', phone: '', email: '', course: '' });
    setTimeout(() => onClose(), 1800);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-fade-in">
          <div className="flex items-center justify-between p-5 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">Enquire Now</h3>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none"
                placeholder="Enter phone number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none"
                placeholder="Enter email address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course Interested In</label>
              <input
                type="text"
                value={form.course}
                onChange={e => setForm({ ...form, course: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none"
                placeholder="Select course"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-vita-red hover:bg-vita-red-dark text-white font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <Send size={18} />
              Submit Enquiry
            </button>
            <p className="text-xs text-gray-400 text-center">
              Your enquiry will be sent to our counsellor team.
            </p>
          </form>
        </div>
      </div>
      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ show: false, message: '' })} />
    </>
  );
}
