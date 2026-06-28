import React, { useState } from 'react';
import { Search, Plus, Pencil, Trash2, X, Save } from 'lucide-react';
import Toast from '@/components/Toast';

// Mock table data for different entities
const tableConfigs: Record<string, { columns: string[]; data: Record<string, string>[] }> = {
  Placement: {
    columns: ['ID', 'Batch Name', 'Course Type', 'Placement %'],
    data: [
      { ID: '1', 'Batch Name': 'e-DAC May 2021', 'Course Type': 'PG-DAC', 'Placement %': '100' },
      { ID: '2', 'Batch Name': 'e-DAC Nov 2020', 'Course Type': 'PG-DAC', 'Placement %': '98' },
      { ID: '3', 'Batch Name': 'DBDA May 2021', 'Course Type': 'PG-DBDA', 'Placement %': '100' },
    ],
  },
  Recruiter: {
    columns: ['ID', 'Company Name', 'Industry'],
    data: [
      { ID: '1', 'Company Name': 'Capgemini', Industry: 'IT Services' },
      { ID: '2', 'Company Name': 'BNP Paribas', Industry: 'Banking' },
      { ID: '3', 'Company Name': 'Atos Worldline', Industry: 'Fintech' },
      { ID: '4', 'Company Name': 'Tata Power', Industry: 'Energy' },
    ],
  },
  Course: {
    columns: ['ID', 'Course Name', 'Age Group', 'Duration', 'Category'],
    data: [
      { ID: '1', 'Course Name': 'PG-DAC', 'Age Group': 'College Students', Duration: '6 Months', Category: 'PG Diploma' },
      { ID: '2', 'Course Name': 'Kiddy Keys', 'Age Group': 'Kids (3-6)', Duration: '3 Months', Category: 'Certificate' },
      { ID: '3', 'Course Name': 'MSCIT', 'Age Group': 'College Students', Duration: '3 Months', Category: 'Certificate' },
    ],
  },
  Faculty: {
    columns: ['ID', 'Name', 'Designation', 'Specialization', 'Active'],
    data: [
      { ID: '1', Name: 'Prof. Rajesh Kulkarni', Designation: 'Senior Faculty', Specialization: 'Java, Spring Boot', Active: 'Yes' },
      { ID: '2', Name: 'Prof. Anita Deshmukh', Designation: 'Faculty', Specialization: 'Data Science, Python', Active: 'Yes' },
    ],
  },
  Announcement: {
    columns: ['ID', 'Text', 'Expiry Date', 'Active'],
    data: [
      { ID: '1', Text: '100% Placements for e-DAC May 2021!', 'Expiry Date': '2025-12-31', Active: 'Yes' },
      { ID: '2', Text: 'New PG-DAC batch starting August 2025', 'Expiry Date': '2025-08-01', Active: 'Yes' },
    ],
  },
  'Campus Life Photo': {
    columns: ['ID', 'Caption', 'Category'],
    data: [
      { ID: '1', Caption: 'Annual Day 2024', Category: 'Celebrations' },
      { ID: '2', Caption: 'Java Lab Session', Category: 'Lab Sessions' },
    ],
  },
  'Kids Project': {
    columns: ['ID', 'Title', 'Student', 'Age', 'Category'],
    data: [
      { ID: '1', Title: 'My Solar System', Student: 'Aarav Sharma', Age: '8', Category: 'Science' },
      { ID: '2', Title: 'Rainbow Butterfly', Student: 'Riya Patil', Age: '5', Category: 'Drawing' },
    ],
  },
  'Age Group': {
    columns: ['ID', 'Name', 'Min Age', 'Max Age'],
    data: [
      { ID: '1', Name: 'Kids (3-6)', 'Min Age': '3', 'Max Age': '6' },
      { ID: '2', Name: 'School Students (7-10)', 'Min Age': '7', 'Max Age': '10' },
      { ID: '3', Name: 'College Students', 'Min Age': '17', 'Max Age': '30' },
    ],
  },
};

const tableNames = Object.keys(tableConfigs);

export default function TableMaintenance() {
  const [selectedTable, setSelectedTable] = useState(tableNames[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [localData, setLocalData] = useState<Record<string, Record<string, string>[]>>(
    Object.fromEntries(tableNames.map(t => [t, [...tableConfigs[t].data]]))
  );
  const [editModal, setEditModal] = useState<{ open: boolean; row: Record<string, string> | null; isNew: boolean }>({ open: false, row: null, isNew: false });
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [toast, setToast] = useState({ show: false, message: '' });

  const config = tableConfigs[selectedTable];
  const data = localData[selectedTable] || [];
  const filteredData = data.filter(row =>
    Object.values(row).some(v => v.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const openAdd = () => {
    const newRow: Record<string, string> = {};
    config.columns.forEach(c => { newRow[c] = ''; });
    newRow.ID = String(data.length + 1);
    setEditModal({ open: true, row: { ...newRow }, isNew: true });
  };

  const openEdit = (row: Record<string, string>) => {
    setEditModal({ open: true, row: { ...row }, isNew: false });
  };

  const saveEdit = () => {
    if (!editModal.row) return;
    setLocalData(prev => {
      const updated = { ...prev };
      if (editModal.isNew) {
        updated[selectedTable] = [...(updated[selectedTable] || []), editModal.row!];
      } else {
        updated[selectedTable] = (updated[selectedTable] || []).map(r =>
          r.ID === editModal.row!.ID ? editModal.row! : r
        );
      }
      return updated;
    });
    setToast({ show: true, message: editModal.isNew ? 'Record added!' : 'Record updated!' });
    setEditModal({ open: false, row: null, isNew: false });
  };

  const confirmDelete = (idx: number) => {
    setLocalData(prev => {
      const updated = { ...prev };
      updated[selectedTable] = (updated[selectedTable] || []).filter((_, i) => i !== idx);
      return updated;
    });
    setDeleteConfirm(null);
    setToast({ show: true, message: 'Record deleted.' });
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Table Maintenance</h1>
        <p className="text-sm text-gray-500">Manage master data tables</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Select Table</label>
            <select
              value={selectedTable}
              onChange={e => { setSelectedTable(e.target.value); setSearchQuery(''); }}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm bg-white min-w-48"
            >
              {tableNames.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-48">
            <label className="block text-xs font-medium text-gray-500 mb-1">Search</label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm"
                placeholder="Search records..."
              />
            </div>
          </div>
          <button onClick={openAdd} className="flex items-center gap-2 bg-vita-red hover:bg-vita-red-dark text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
            <Plus size={16} /> Add Record
          </button>
        </div>
      </div>

      {/* Data Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-vita-gray border-b border-gray-200">
                {config.columns.map(col => (
                  <th key={col} className="text-left px-4 py-3 font-semibold text-gray-600">{col}</th>
                ))}
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  {config.columns.map(col => (
                    <td key={col} className="px-4 py-3 text-gray-700">{row[col]}</td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(row)} className="p-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors" title="Edit">
                        <Pencil size={14} />
                      </button>
                      {deleteConfirm === i ? (
                        <div className="flex items-center gap-1">
                          <button onClick={() => confirmDelete(i)} className="px-2 py-1 bg-red-600 text-white text-xs rounded font-semibold">Confirm</button>
                          <button onClick={() => setDeleteConfirm(null)} className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded font-semibold">Cancel</button>
                        </div>
                      ) : (
                        <button onClick={() => setDeleteConfirm(i)} className="p-1.5 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors" title="Delete">
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr><td colSpan={config.columns.length + 1} className="px-4 py-8 text-center text-gray-400">No records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit / Add Modal */}
      {editModal.open && editModal.row && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between p-5 border-b border-gray-200">
              <h3 className="font-bold text-gray-800">{editModal.isNew ? 'Add' : 'Edit'} {selectedTable}</h3>
              <button onClick={() => setEditModal({ open: false, row: null, isNew: false })} className="p-1 hover:bg-gray-100 rounded-full"><X size={18} /></button>
            </div>
            <div className="p-5 space-y-3">
              {config.columns.map(col => (
                <div key={col}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{col}</label>
                  <input
                    type="text"
                    value={editModal.row![col] || ''}
                    onChange={e => setEditModal(prev => ({ ...prev, row: { ...prev.row!, [col]: e.target.value } }))}
                    disabled={col === 'ID' && !editModal.isNew}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm disabled:bg-gray-100"
                  />
                </div>
              ))}
            </div>
            <div className="p-5 border-t border-gray-200 flex justify-end gap-2">
              <button onClick={() => setEditModal({ open: false, row: null, isNew: false })} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg text-sm transition-colors">Cancel</button>
              <button onClick={saveEdit} className="flex items-center gap-2 px-4 py-2 bg-vita-red hover:bg-vita-red-dark text-white font-semibold rounded-lg text-sm transition-colors">
                <Save size={14} /> Save
              </button>
            </div>
          </div>
        </div>
      )}

      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ show: false, message: '' })} />
    </div>
  );
}
