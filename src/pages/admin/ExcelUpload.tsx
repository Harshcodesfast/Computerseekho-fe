import React, { useState } from 'react';
import { Upload, Download, FileSpreadsheet, CheckCircle } from 'lucide-react';
import Toast from '@/components/Toast';

const targetTables = [
  'Placement', 'Recruiter', 'Course', 'Faculty',
  'Announcement', 'Campus Life Photo', 'Kids Project', 'Age Group',
];

export default function ExcelUpload() {
  const [selectedTable, setSelectedTable] = useState(targetTables[0]);
  const [file, setFile] = useState<File | null>(null);
  const [uploaded, setUploaded] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '' });

  const handleUpload = () => {
    if (!file) {
      setToast({ show: true, message: 'Please select a file first.' });
      return;
    }
    // In production, this would POST the file to the backend API
    setUploaded(true);
    setToast({ show: true, message: `File "${file.name}" uploaded successfully for ${selectedTable}!` });
  };

  const handleDownloadTemplate = () => {
    // In production, this would download an actual template file
    alert(`Template downloaded for "${selectedTable}"`);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Excel Data Upload</h1>
        <p className="text-sm text-gray-500">Bulk import data from Excel/CSV files</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="max-w-lg mx-auto space-y-6">
          {/* Target Table */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Target Table</label>
            <select
              value={selectedTable}
              onChange={e => { setSelectedTable(e.target.value); setUploaded(false); setFile(null); }}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none text-sm bg-white"
            >
              {targetTables.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {/* File Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Select File</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-vita-red transition-colors cursor-pointer">
              <input
                type="file"
                accept=".xlsx,.csv,.xls"
                onChange={e => { setFile(e.target.files?.[0] || null); setUploaded(false); }}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <FileSpreadsheet size={48} className="mx-auto mb-3 text-gray-300" />
                {file ? (
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{file.name}</p>
                    <p className="text-xs text-gray-400 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Click to select file</p>
                    <p className="text-xs text-gray-400 mt-1">Accepts .xlsx, .csv files</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Upload result */}
          {uploaded && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3 animate-fade-in">
              <CheckCircle size={20} className="text-green-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-green-800">Upload Successful!</p>
                <p className="text-xs text-green-600">File: {file?.name} · Target: {selectedTable} · Estimated rows: {Math.floor(Math.random() * 50) + 10}</p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleUpload}
              className="flex-1 flex items-center justify-center gap-2 bg-vita-red hover:bg-vita-red-dark text-white font-semibold py-2.5 rounded-lg transition-colors"
            >
              <Upload size={16} /> Upload
            </button>
            <button
              onClick={handleDownloadTemplate}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-lg transition-colors"
            >
              <Download size={16} /> Download Template
            </button>
          </div>
        </div>
      </div>

      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ show: false, message: '' })} />
    </div>
  );
}
