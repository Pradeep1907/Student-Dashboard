import { useState, useMemo } from 'react';
import Layout from '../components/Layout';
import { 
  ChevronDown, 
  Search, 
  ArrowUpDown, 
  X, 
  Download, 
  FileText, 
  Bold, 
  Italic, 
  Underline, 
  List, 
  Type, 
  AlignCenter, 
  AlignLeft, 
  AlignRight, 
  Link2, 
  ImageIcon, 
  Table as TableIcon,
  Clock,
  ArrowLeft
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

// --- Mock Data ---
const INITIAL_DATA = [
  {
    "code": "LP-1607-1",
    "title": "Test",
    "topic": "Assignment & Tests",
    "sharedBy": "Test Faculty 1",
    "graded": "No",
    "publishedOn": "2025-09-08 15:09",
    "dueOn": "2025-09-09 19:55",
    "updatedOn": "2025-09-08 15:11",
    "status": ""
  },
  {
    "code": "LP-1100-1",
    "title": "Test 17",
    "topic": "Assignment & Tests",
    "sharedBy": "Test Faculty 1",
    "graded": "No",
    "publishedOn": "2025-04-14 11:00",
    "dueOn": "2025-04-14 23:55",
    "updatedOn": "2025-04-14 11:21",
    "status": "Submitted"
  }
];

const Content = () => {
  const { addToast } = useToast();
  const [data, setData] = useState(INITIAL_DATA);
  const [selectedSemester, setSelectedSemester] = useState('Fall 2025');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [filters, setFilters] = useState({});
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // --- Table Logic ---
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const filteredData = useMemo(() => {
    return data.filter(item => {
      return Object.keys(filters).every(key => {
        if (!filters[key]) return true;
        return item[key].toString().toLowerCase().includes(filters[key].toLowerCase());
      });
    });
  }, [data, filters]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    return [...filteredData].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  const openAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    setIsDrawerOpen(true);
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">Course Content</h1>
            <p className="text-sm font-medium text-gray-400 mt-1 uppercase tracking-widest">University LMS Portal</p>
          </div>
          <div className="relative group">
            <select 
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="pl-6 pr-12 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm font-black text-gray-700 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all appearance-none cursor-pointer shadow-sm"
            >
              <option>Spring 2025</option>
              <option>Fall 2025</option>
              <option>Summer 2025</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none transition-transform group-hover:translate-y-[-40%]" />
          </div>
        </div>

        {/* Data Table Section */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[1200px]">
              <thead className="sticky top-0 z-10 bg-gray-50/90 backdrop-blur-md">
                <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                  {['code', 'title', 'topic', 'sharedBy', 'graded', 'publishedOn', 'dueOn', 'updatedOn', 'status'].map((col) => (
                    <th key={col} className="px-6 py-5 cursor-pointer hover:text-primary transition-colors" onClick={() => handleSort(col)}>
                      <div className="flex items-center">
                        {col === 'code' ? 'LS/DS Code' : col === 'topic' ? 'Topic / Type' : col.replace(/([A-Z])/g, ' $1')}
                        <ArrowUpDown className="w-3 h-3 ml-1.5 opacity-50" />
                      </div>
                    </th>
                  ))}
                </tr>
                {/* Filter Row */}
                <tr className="bg-white border-b border-gray-100">
                  {['code', 'title', 'topic', 'sharedBy', 'graded', 'publishedOn', 'dueOn', 'updatedOn', 'status'].map((col) => (
                    <td key={`filter-${col}`} className="px-4 py-3">
                      <div className="relative group">
                        <Search className="w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" />
                        <input 
                          type="text" 
                          placeholder="Filter..." 
                          onChange={(e) => setFilters({...filters, [col]: e.target.value})}
                          className="w-full pl-8 pr-3 py-2 bg-gray-50 border-0 rounded-xl text-[10px] font-bold outline-none focus:ring-2 focus:ring-primary/5 transition-all"
                        />
                      </div>
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {sortedData.map((item, idx) => (
                  <tr key={idx} className={`hover:bg-primary/[0.01] transition-all group ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                    <td className="px-6 py-6 text-[11px] font-black text-primary bg-primary/[0.02] border-r border-gray-50/50">{item.code}</td>
                    <td className="px-6 py-6">
                      <button 
                        onClick={() => openAssignment(item)}
                        className="text-sm font-black text-gray-800 hover:text-primary transition-colors text-left"
                      >
                        {item.title}
                      </button>
                    </td>
                    <td className="px-6 py-6 text-xs font-bold text-gray-500">{item.topic}</td>
                    <td className="px-6 py-6 text-xs font-medium text-gray-600">{item.sharedBy}</td>
                    <td className="px-6 py-6 text-xs font-black text-gray-400">{item.graded}</td>
                    <td className="px-6 py-6 text-[10px] font-bold text-gray-400">{item.publishedOn}</td>
                    <td className="px-6 py-6 text-[10px] font-bold text-danger">{item.dueOn}</td>
                    <td className="px-6 py-6 text-[10px] font-bold text-gray-400">{item.updatedOn}</td>
                    <td className="px-6 py-6">
                      {item.status && (
                        <span className="px-3 py-1 bg-green-50 text-success border border-green-100 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm shadow-green-100/50">
                          {item.status}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-8 py-6 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Showing {sortedData.length} records</p>
             <div className="flex items-center space-x-2">
                <button className="px-4 py-2 bg-white border border-gray-200 text-gray-400 rounded-xl text-xs font-black uppercase disabled:opacity-50">Previous</button>
                <button className="px-6 py-2 bg-primary text-white rounded-xl text-xs font-black uppercase shadow-lg shadow-primary/20">1</button>
                <button className="px-4 py-2 bg-white border border-gray-200 text-gray-400 rounded-xl text-xs font-black uppercase">Next</button>
             </div>
          </div>
        </div>
      </div>

      {/* --- Assignment Details Drawer --- */}
      {isDrawerOpen && selectedAssignment && (
        <div className="fixed inset-0 z-[100] flex items-center justify-end">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-500" onClick={() => setIsDrawerOpen(false)}></div>
          <div className="bg-white h-full w-full max-w-2xl shadow-2xl relative z-10 animate-in slide-in-from-right duration-500 overflow-hidden flex flex-col">
            {/* Drawer Header */}
            <div className="p-10 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-20">
              <div>
                <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center">
                  {selectedAssignment.title}
                  <span className="ml-3 px-3 py-1 bg-gray-50 text-gray-400 border border-gray-100 rounded-xl text-[10px] uppercase tracking-widest font-black">
                    {selectedAssignment.topic}
                  </span>
                </h2>
                <div className="mt-4 space-y-1">
                  <p className="text-xs font-bold text-gray-500">Course: <span className="text-primary">LP Course [ {selectedAssignment.code} ]</span></p>
                  <p className="text-xs font-bold text-gray-500">By: <span className="text-gray-800">{selectedAssignment.sharedBy}</span></p>
                  <p className="text-xs font-black text-danger flex items-center mt-2 uppercase tracking-tighter">
                    <Clock className="w-3.5 h-3.5 mr-1.5" />
                    Submission Due: {selectedAssignment.dueOn}
                  </p>
                </div>
              </div>
              <button onClick={() => setIsDrawerOpen(false)} className="p-3 hover:bg-red-50 text-gray-300 hover:text-danger rounded-[1.25rem] transition-all border border-transparent hover:border-danger/10">
                <X className="w-8 h-8" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-10 bg-gray-50/30">
              {/* Description Section */}
              <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-4">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                  <FileText className="w-4 h-4 mr-2 text-primary" /> Description
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-medium italic">
                  "{selectedAssignment.title} details and instructions will be displayed here as provided by the faculty."
                </p>
              </div>

              {/* Attachment Section */}
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Study Materials</h3>
                <button className="flex items-center px-6 py-4 bg-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all active:scale-95 group">
                  <FileText className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                  📄 Embedding Spaces Research (2003–2025).pdf
                  <Download className="w-4 h-4 ml-4 opacity-50 group-hover:opacity-100" />
                </button>
              </div>

              {/* Rich Text Editor Section */}
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Your Submission</h3>
                <div className="bg-white rounded-[2rem] border-2 border-gray-100 overflow-hidden shadow-sm focus-within:border-primary transition-all">
                  <div className="bg-gray-50 border-b border-gray-100 p-2 flex flex-wrap items-center gap-1">
                    {[Bold, Italic, Underline].map((Icon, i) => (
                      <button key={i} className="p-2 hover:bg-white hover:shadow-sm rounded-xl text-gray-500 transition-all"><Icon className="w-4 h-4" /></button>
                    ))}
                    <div className="w-px h-4 bg-gray-200 mx-1"></div>
                    <button className="p-2 hover:bg-white hover:shadow-sm rounded-xl text-gray-500 transition-all font-black text-[10px]">T</button>
                    <button className="p-2 hover:bg-white hover:shadow-sm rounded-xl text-gray-500 transition-all"><List className="w-4 h-4" /></button>
                    <div className="w-px h-4 bg-gray-200 mx-1"></div>
                    {[AlignLeft, AlignCenter, AlignRight].map((Icon, i) => (
                      <button key={i} className="p-2 hover:bg-white hover:shadow-sm rounded-xl text-gray-500 transition-all"><Icon className="w-4 h-4" /></button>
                    ))}
                    <div className="w-px h-4 bg-gray-200 mx-1"></div>
                    <button className="p-2 hover:bg-white hover:shadow-sm rounded-xl text-gray-500 transition-all"><Link2 className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-white hover:shadow-sm rounded-xl text-gray-500 transition-all"><ImageIcon className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-white hover:shadow-sm rounded-xl text-gray-500 transition-all"><TableIcon className="w-4 h-4" /></button>
                  </div>
                  <textarea 
                    className="w-full p-8 min-h-[200px] outline-none text-sm text-gray-700 font-medium resize-none placeholder:text-gray-300"
                    placeholder="Type your submission content here..."
                    onChange={(e) => {
                      const text = e.target.value;
                      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
                      const chars = text.length;
                      // Update counts (using local DOM for performance since it's just display)
                      document.getElementById('word-count').innerText = `Words: ${words}, Characters: ${chars}`;
                    }}
                  ></textarea>
                  <div className="px-6 py-3 border-t border-gray-50 text-right">
                    <span id="word-count" className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Words: 0, Characters: 0</span>
                  </div>
                </div>
              </div>

              {/* File Upload Section */}
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Attachments</h3>
                <div className="border-4 border-dashed border-gray-200 rounded-[2.5rem] p-10 text-center hover:bg-primary/[0.01] hover:border-primary/20 transition-all cursor-pointer group">
                  <div className="inline-flex p-4 bg-primary/5 text-primary rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                    <Download className="w-8 h-8 rotate-180" />
                  </div>
                  <p className="text-sm font-black text-gray-600 uppercase tracking-widest">Select File</p>
                  <p className="text-[10px] font-bold text-gray-400 mt-2">Maximum file size allowed is 25 MB each.</p>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-10 bg-white border-t border-gray-100 flex items-center justify-end space-x-4 sticky bottom-0 z-20">
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="px-6 py-4 bg-gray-50 text-gray-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 transition-all flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </button>
              <button 
                onClick={() => { setIsDrawerOpen(false); addToast('Draft saved successfully', 'info'); }}
                className="px-6 py-4 bg-white border border-gray-200 text-gray-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition-all"
              >
                Save as Draft
              </button>
              <button 
                onClick={() => { setIsDrawerOpen(false); addToast('Assignment submitted successfully!', 'success'); }}
                className="px-10 py-4 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:shadow-2xl transition-all"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Styles --- */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { height: 8px; width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f8fafc; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </Layout>
  );
};

export default Content;
