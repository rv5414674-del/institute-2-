import React from 'react';
import { StoredEnquiry } from '../types';
import { X, Phone, MessageCircle, Trash2, CheckCircle2, User, Clock, Download, Inbox } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';

interface AdminEnquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  enquiries: StoredEnquiry[];
  onUpdateStatus: (id: string, status: 'New' | 'Contacted' | 'Enrolled') => void;
  onClearEnquiries: () => void;
}

export const AdminEnquiryDrawer: React.FC<AdminEnquiryDrawerProps> = ({
  isOpen,
  onClose,
  enquiries,
  onUpdateStatus,
  onClearEnquiries
}) => {
  if (!isOpen) return null;

  const exportCSV = () => {
    if (enquiries.length === 0) return;
    const headers = ['Ref ID', 'Date', 'Student Name', 'Parent Name', 'Phone Number', 'Course', 'Status', 'Message'];
    const rows = enquiries.map((e) => [
      e.id,
      e.createdAt,
      `"${e.studentName}"`,
      `"${e.parentName || ''}"`,
      e.phoneNumber,
      `"${e.classCourse}"`,
      e.status,
      `"${(e.message || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Apex_Kanpur_Enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-200">
        
        {/* Drawer Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Inbox className="w-5 h-5 text-blue-400" />
            <div>
              <h3 className="text-base font-bold">Admission Leads Portal</h3>
              <p className="text-xs text-slate-400">Total Enquiries Received: {enquiries.length}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Enquiries List */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {enquiries.length === 0 ? (
            <div className="text-center py-16 text-slate-500 space-y-2">
              <Inbox className="w-12 h-12 mx-auto text-slate-300" />
              <p className="text-sm font-semibold text-slate-700">No Admission Enquiries Submitted Yet</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                When prospective students or parents submit the enquiry form on the website, their details will appear here.
              </p>
            </div>
          ) : (
            enquiries.map((item) => (
              <div
                key={item.id}
                className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-200 px-2 py-0.5 rounded">
                      Ref: {item.id}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-1">
                      {item.studentName}
                    </h4>
                    {item.parentName && (
                      <p className="text-xs text-slate-600 font-medium">
                        Parent: {item.parentName}
                      </p>
                    )}
                  </div>

                  <select
                    value={item.status}
                    onChange={(e) => onUpdateStatus(item.id, e.target.value as any)}
                    className={`text-[11px] font-bold px-2 py-1 rounded-md border ${
                      item.status === 'New'
                        ? 'bg-blue-100 text-blue-900 border-blue-300'
                        : item.status === 'Contacted'
                        ? 'bg-amber-100 text-amber-900 border-amber-300'
                        : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                    }`}
                  >
                    <option value="New">New Lead</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Enrolled">Enrolled</option>
                  </select>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-xs space-y-1">
                  <p className="text-slate-800 font-bold">
                    Course: <span className="text-blue-900">{item.classCourse}</span>
                  </p>
                  <p className="text-slate-800 font-bold">
                    Phone: <span className="text-slate-900">{item.phoneNumber}</span>
                  </p>
                  {item.message && (
                    <p className="text-slate-600 italic pt-1 border-t border-slate-100">
                      "{item.message}"
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" /> {item.createdAt}
                  </span>

                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${item.phoneNumber}`}
                      className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded font-bold flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3 text-blue-700" /> Call
                    </a>
                    <a
                      href={`https://wa.me/91${item.phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
                        `Hello ${item.studentName}, regarding your admission enquiry at Apex Coaching Institute Kanpur.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded font-bold flex items-center gap-1"
                    >
                      <MessageCircle className="w-3 h-3 text-emerald-700" /> WhatsApp
                    </a>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>

        {/* Drawer Footer Actions */}
        {enquiries.length > 0 && (
          <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              onClick={exportCSV}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Export to CSV
            </button>
            <button
              onClick={onClearEnquiries}
              className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold rounded-lg flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
