import React, { useState } from 'react';
import { useData } from '@/context/DataContext';
import { Search, User, Printer, Save } from 'lucide-react';
import Toast from '@/components/Toast';

export default function Registration() {
  const { enquiries, updateEnquiry } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<typeof enquiries>([]);
  const [selectedEnqId, setSelectedEnqId] = useState<number | null>(null);
  const [toast, setToast] = useState({ show: false, message: '' });

  // Enrollment form state
  const [enrollment, setEnrollment] = useState({
    photo: '', name: '', dob: '', gender: 'Male',
    residentialAddress: '', officeAddress: '',
    phoneR: '', phoneO: '', mobile: '', email: '',
    educationalQualification: '',
    courseEnrolled: '', startDate: '', startTime: '09:30',
    feeAmount: '', paymentMode: 'Cash', chequeNo: '', bank: '', paymentDate: '',
  });

  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    // In production, this would call GET /api/enquiries?search=...
    const results = enquiries.filter(e =>
      e.status !== 'closed' &&
      (e.phone.includes(searchTerm) ||
       e.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
       e.enquirerName.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setSearchResults(results);
  };

  const selectEnquiry = (id: number) => {
    const enq = enquiries.find(e => e.id === id);
    if (enq) {
      setSelectedEnqId(id);
      setEnrollment(prev => ({
        ...prev,
        name: enq.studentName,
        mobile: enq.phone,
        email: enq.email,
        courseEnrolled: enq.course,
      }));
    }
  };

  const set = (field: string, val: string) => setEnrollment(prev => ({ ...prev, [field]: val }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedEnqId) {
      // In production, POST to backend + update enquiry status
      updateEnquiry(selectedEnqId, { status: 'closed' });
      setToast({ show: true, message: 'Student registered successfully! Enquiry closed.' });
      setSelectedEnqId(null);
      setSearchResults([]);
      setSearchTerm('');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Student Registration</h1>
        <p className="text-sm text-gray-500">Search and enroll students from existing enquiries</p>
      </div>

      {/* Step 1: Search */}
      {!selectedEnqId && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Step 1: Search Enquiry</h2>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm"
                placeholder="Search by phone number or name..."
              />
            </div>
            <button onClick={handleSearch} className="bg-vita-red hover:bg-vita-red-dark text-white font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm">
              Search
            </button>
          </div>

          {searchResults.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-sm text-gray-500">{searchResults.length} matching enquiries found:</p>
              {searchResults.map(enq => (
                <div
                  key={enq.id}
                  onClick={() => selectEnquiry(enq.id)}
                  className="flex items-center justify-between p-3 bg-vita-gray rounded-lg hover:bg-gray-200 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-vita-red/10 rounded-full flex items-center justify-center">
                      <User size={18} className="text-vita-red" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 text-sm">{enq.studentName}</div>
                      <div className="text-xs text-gray-500">{enq.phone} · {enq.course} · {enq.enquiryDate}</div>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${enq.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {enq.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {searchResults.length === 0 && searchTerm && (
            <p className="mt-4 text-sm text-gray-400">No matching enquiries found. Try a different search term.</p>
          )}
        </div>
      )}

      {/* Step 2: Enrollment Form */}
      {selectedEnqId && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6" id="enrollment-form">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-800">Step 2: Enrollment Form</h2>
              <p className="text-xs text-gray-400">Enquiry #{selectedEnqId}</p>
            </div>
            <div className="flex gap-2 no-print">
              <button onClick={handlePrint} className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
                <Printer size={16} /> Print
              </button>
              <button onClick={() => setSelectedEnqId(null)} className="text-sm text-gray-500 hover:text-vita-red transition-colors">
                ← Back to Search
              </button>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            {/* Photo Upload */}
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 bg-vita-gray rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                <User size={32} className="text-gray-300" />
              </div>
              <div className="no-print">
                <label className="block text-sm font-medium text-gray-700 mb-1">Photo</label>
                <input type="file" accept="image/*" className="text-sm text-gray-500" />
              </div>
            </div>

            {/* Personal Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input type="text" required value={enrollment.name} onChange={e => set('name', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                <input type="date" required value={enrollment.dob} onChange={e => set('dob', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                <select value={enrollment.gender} onChange={e => set('gender', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm bg-white">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            {/* Address */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Residential Address</label>
                <textarea rows={2} value={enrollment.residentialAddress} onChange={e => set('residentialAddress', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Office Address</label>
                <textarea rows={2} value={enrollment.officeAddress} onChange={e => set('officeAddress', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm resize-none" />
              </div>
            </div>

            {/* Contact */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone (R)</label>
                <input type="tel" value={enrollment.phoneR} onChange={e => set('phoneR', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone (O)</label>
                <input type="tel" value={enrollment.phoneO} onChange={e => set('phoneO', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile *</label>
                <input type="tel" required value={enrollment.mobile} onChange={e => set('mobile', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" value={enrollment.email} onChange={e => set('email', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
              </div>
            </div>

            {/* Education */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Educational Qualification</label>
              <input type="text" value={enrollment.educationalQualification} onChange={e => set('educationalQualification', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" placeholder="e.g. B.E. Computer Science" />
            </div>

            {/* Course */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course Enrolled *</label>
                <input type="text" required value={enrollment.courseEnrolled} onChange={e => set('courseEnrolled', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                <input type="date" value={enrollment.startDate} onChange={e => set('startDate', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                <input type="time" value={enrollment.startTime} onChange={e => set('startTime', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
              </div>
            </div>

            {/* Payment */}
            <div className="bg-vita-gray rounded-lg p-4">
              <h3 className="font-bold text-gray-800 mb-3 text-sm">Payment Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fee Amount (₹)</label>
                  <input type="number" value={enrollment.feeAmount} onChange={e => set('feeAmount', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Payment Mode</label>
                  <select value={enrollment.paymentMode} onChange={e => set('paymentMode', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm bg-white">
                    <option>Cash</option>
                    <option>Cheque</option>
                    <option>DD</option>
                    <option>Online</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Payment Date</label>
                  <input type="date" value={enrollment.paymentDate} onChange={e => set('paymentDate', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
                </div>
                {(enrollment.paymentMode === 'Cheque' || enrollment.paymentMode === 'DD') && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cheque/DD No.</label>
                      <input type="text" value={enrollment.chequeNo} onChange={e => set('chequeNo', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bank</label>
                      <input type="text" value={enrollment.bank} onChange={e => set('bank', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm" />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 no-print">
              <button type="submit" className="flex items-center gap-2 bg-vita-red hover:bg-vita-red-dark text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
                <Save size={16} /> Save & Register
              </button>
              <button type="button" onClick={handlePrint} className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-6 py-2.5 rounded-lg transition-colors">
                <Printer size={16} /> Print Form
              </button>
            </div>
          </form>
        </div>
      )}

      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ show: false, message: '' })} />
    </div>
  );
}
