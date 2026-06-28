import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useData } from '@/context/DataContext';
import { courses } from '@/data/courses';
import { staff } from '@/data/staff';
import { Save, RotateCcw } from 'lucide-react';
import Toast from '@/components/Toast';

const modesOfEnquiry = ['Telephonic', 'Walk-in', 'eMail', 'Online', 'Fax'];
const ageGroupOptions = ['Kids (3-6)', 'School Students (7-10)', 'College Students', 'Working Professionals', 'Senior Citizens'];

export default function AddEnquiry() {
  const location = useLocation();
  const editData = (location.state as any)?.enquiry;
  const isEdit = !!editData;

  const { addEnquiry, updateEnquiry } = useData();
  const [toast, setToast] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const followUpDefault = (() => {
    const d = new Date(); d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  })();

  const [form, setForm] = useState({
    enquirerName: editData?.enquirerName || '',
    studentName: editData?.studentName || '',
    phone: editData?.phone || '',
    alternatePhone: editData?.alternatePhone || '',
    email: editData?.email || '',
    ageGroup: editData?.ageGroup || '',
    course: editData?.course || '',
    modeOfEnquiry: editData?.modeOfEnquiry || 'Walk-in',
    enquiryDate: editData?.enquiryDate || today,
    assignedStaff: editData?.assignedStaff || staff[0].name,
    followUpDate: editData?.followUpDate || followUpDefault,
    remarks: editData?.remarks || '',
  });

  const set = (field: string, val: string) => setForm(prev => ({ ...prev, [field]: val }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEdit && editData?.id) {
      // In production, this would call PUT /api/enquiries/:id
      updateEnquiry(editData.id, { ...form });
    } else {
      // In production, this would call POST /api/enquiries
      addEnquiry({ ...form, status: 'open' } as any);
    }
    setToast(true);
    if (!isEdit) {
      setForm({
        enquirerName: '', studentName: '', phone: '', alternatePhone: '', email: '',
        ageGroup: '', course: '', modeOfEnquiry: 'Walk-in', enquiryDate: today,
        assignedStaff: staff[0].name, followUpDate: followUpDefault, remarks: '',
      });
    }
  };

  const resetForm = () => {
    setForm({
      enquirerName: '', studentName: '', phone: '', alternatePhone: '', email: '',
      ageGroup: '', course: '', modeOfEnquiry: 'Walk-in', enquiryDate: today,
      assignedStaff: staff[0].name, followUpDate: followUpDefault, remarks: '',
    });
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit' : 'Add'} Enquiry</h1>
        <p className="text-sm text-gray-500">Fill in the enquiry details</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Enquirer Name *</label>
              <input type="text" required value={form.enquirerName} onChange={e => set('enquirerName', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student Name *</label>
              <input type="text" required value={form.studentName} onChange={e => set('studentName', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
              <input type="tel" required value={form.phone} onChange={e => set('phone', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Alternate Phone</label>
              <input type="tel" value={form.alternatePhone} onChange={e => set('alternatePhone', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input type="email" required value={form.email} onChange={e => set('email', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Age Group *</label>
              <select value={form.ageGroup} onChange={e => set('ageGroup', e.target.value)} required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm bg-white">
                <option value="">Select...</option>
                {ageGroupOptions.map(ag => <option key={ag} value={ag}>{ag}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course *</label>
              <select value={form.course} onChange={e => set('course', e.target.value)} required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm bg-white">
                <option value="">Select...</option>
                {courses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mode of Enquiry</label>
              <select value={form.modeOfEnquiry} onChange={e => set('modeOfEnquiry', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm bg-white">
                {modesOfEnquiry.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Enquiry Date</label>
              <input type="date" value={form.enquiryDate} onChange={e => set('enquiryDate', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Staff *</label>
              <select value={form.assignedStaff} onChange={e => set('assignedStaff', e.target.value)} required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm bg-white">
                {staff.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Follow-up Date</label>
              <input type="date" value={form.followUpDate} onChange={e => set('followUpDate', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
            <textarea rows={3} value={form.remarks} onChange={e => set('remarks', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm resize-none" />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="flex items-center gap-2 bg-vita-red hover:bg-vita-red-dark text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
              <Save size={16} /> {isEdit ? 'Update' : 'Submit'} Enquiry
            </button>
            {!isEdit && (
              <button type="button" onClick={resetForm} className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-6 py-2.5 rounded-lg transition-colors">
                <RotateCcw size={16} /> Reset
              </button>
            )}
          </div>
        </form>
      </div>

      <Toast message={`Enquiry ${isEdit ? 'updated' : 'added'} successfully!`} show={toast} onClose={() => setToast(false)} />
    </div>
  );
}
