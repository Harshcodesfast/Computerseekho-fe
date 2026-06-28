import React, { useState } from 'react';
import { useData } from '@/context/DataContext';
import { staff } from '@/data/staff';
import { PhoneCall, X, Eye, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Save, XCircle } from 'lucide-react';
import Toast from '@/components/Toast';

export default function FollowUp() {
  const { enquiries, updateEnquiry } = useData();
  const [viewAll, setViewAll] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [remarks, setRemarks] = useState('');
  const [specialInstr, setSpecialInstr] = useState('');
  const [closureReason, setClosureReason] = useState('');
  const [nextFollowUp, setNextFollowUp] = useState('');
  const [toast, setToast] = useState({ show: false, message: '' });

  const perPage = 5;
  const today = new Date().toISOString().split('T')[0];

  // Filter enquiries
  const filtered = enquiries.filter(e => {
    if (e.status === 'closed') return false;
    if (!viewAll) {
      return e.assignedStaff === 'Neeta Pawar'; // default staff
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const openDrawer = (id: number) => {
    const enq = enquiries.find(e => e.id === id);
    if (enq) {
      setSelectedId(id);
      setRemarks(enq.remarks);
      setSpecialInstr('');
      setClosureReason('');
      // Default next follow-up: today + 3 days
      const d = new Date();
      d.setDate(d.getDate() + 3);
      setNextFollowUp(d.toISOString().split('T')[0]);
    }
  };

  const saveFollowUp = () => {
    if (selectedId) {
      updateEnquiry(selectedId, { remarks, followUpDate: nextFollowUp });
      setToast({ show: true, message: 'Follow-up saved successfully!' });
      setSelectedId(null);
    }
  };

  const closeEnquiry = () => {
    if (selectedId) {
      updateEnquiry(selectedId, { status: 'closed', remarks: remarks + (closureReason ? ` | Closed: ${closureReason}` : '') });
      setToast({ show: true, message: 'Enquiry closed.' });
      setSelectedId(null);
    }
  };

  const selectedEnq = enquiries.find(e => e.id === selectedId);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Follow-up</h1>
          <p className="text-sm text-gray-500">Manage your daily follow-ups</p>
        </div>
        <button
          onClick={() => { setViewAll(!viewAll); setPage(1); }}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            viewAll ? 'bg-vita-red text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Eye size={16} />
          {viewAll ? 'My Follow-ups' : 'View All'}
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-vita-gray border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Enq. Id</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Enquirer Name</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Student Name</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Phone</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Course</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Follow-up Date</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Staff Name</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(enq => (
                <tr key={enq.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{enq.id}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{enq.enquirerName}</td>
                  <td className="px-4 py-3 text-gray-600">{enq.studentName}</td>
                  <td className="px-4 py-3 text-gray-600">{enq.phone}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-vita-red/10 text-vita-red text-xs font-semibold rounded-full">{enq.course}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{enq.followUpDate}</td>
                  <td className="px-4 py-3 text-gray-600">{enq.assignedStaff}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {enq.modeOfEnquiry === 'Online' && (
                        <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-semibold rounded uppercase" title="Submitted from website">
                          Web
                        </span>
                      )}
                      <button
                        onClick={() => openDrawer(enq.id)}
                        className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                      >
                        <PhoneCall size={14} /> Call
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-gray-400">No follow-ups found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <span className="text-xs text-gray-500">Page {page} of {totalPages} ({filtered.length} records)</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(1)} disabled={page === 1} className="p-1.5 rounded hover:bg-gray-100 disabled:opacity-30"><ChevronsLeft size={16} /></button>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded hover:bg-gray-100 disabled:opacity-30"><ChevronLeft size={16} /></button>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded hover:bg-gray-100 disabled:opacity-30"><ChevronRight size={16} /></button>
            <button onClick={() => setPage(totalPages)} disabled={page === totalPages} className="p-1.5 rounded hover:bg-gray-100 disabled:opacity-30"><ChevronsRight size={16} /></button>
          </div>
        </div>
      </div>

      {/* Side Drawer / Modal */}
      {selectedEnq && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={() => setSelectedId(null)}>
          <div className="bg-white w-full max-w-md h-full overflow-y-auto animate-fade-in shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
              <h3 className="text-lg font-bold text-gray-800">Enquiry #{selectedEnq.id}</h3>
              <button onClick={() => setSelectedId(null)} className="p-1 hover:bg-gray-100 rounded-full"><X size={20} /></button>
            </div>

            <div className="p-6 space-y-6">
              {/* Read-only details */}
              <div className="bg-vita-gray rounded-lg p-4 space-y-2 text-sm">
                <div className="grid grid-cols-2 gap-2">
                  <div><span className="text-gray-400">Enquirer:</span><br /><strong>{selectedEnq.enquirerName}</strong></div>
                  <div><span className="text-gray-400">Student:</span><br /><strong>{selectedEnq.studentName}</strong></div>
                  <div><span className="text-gray-400">Phone:</span><br /><strong>{selectedEnq.phone}</strong></div>
                  <div><span className="text-gray-400">Email:</span><br /><strong>{selectedEnq.email}</strong></div>
                  <div><span className="text-gray-400">Course:</span><br /><strong className="text-vita-red">{selectedEnq.course}</strong></div>
                  <div><span className="text-gray-400">Mode:</span><br /><strong>{selectedEnq.modeOfEnquiry}</strong></div>
                  <div><span className="text-gray-400">Enquiry Date:</span><br /><strong>{selectedEnq.enquiryDate}</strong></div>
                  <div><span className="text-gray-400">Status:</span><br /><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${selectedEnq.status === 'open' ? 'bg-green-100 text-green-700' : selectedEnq.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'}`}>{selectedEnq.status}</span></div>
                </div>
              </div>

              {/* Editable fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                  <textarea
                    rows={3}
                    value={remarks}
                    onChange={e => setRemarks(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Special Instructions</label>
                  <textarea
                    rows={2}
                    value={specialInstr}
                    onChange={e => setSpecialInstr(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Closure</label>
                  <input
                    type="text"
                    value={closureReason}
                    onChange={e => setClosureReason(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm"
                    placeholder="Only if closing enquiry"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Next Follow-up Date</label>
                  <input
                    type="date"
                    value={nextFollowUp}
                    onChange={e => setNextFollowUp(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm"
                  />
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <button onClick={saveFollowUp} className="flex-1 flex items-center justify-center gap-2 bg-vita-red hover:bg-vita-red-dark text-white font-semibold py-2.5 rounded-lg transition-colors">
                  <Save size={16} /> Save Follow-up
                </button>
                <button onClick={closeEnquiry} className="flex-1 flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2.5 rounded-lg transition-colors">
                  <XCircle size={16} /> Close Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ show: false, message: '' })} />
    </div>
  );
}
