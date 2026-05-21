import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { 
  Plus, 
  Search, 
  Filter, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight, 
  Eye, 
  Edit2, 
  Trash2, 
  CheckCircle, 
  FileText, 
  X, 
  Download,
  Briefcase,
  AlertCircle,
  MoreVertical,
  UploadCloud,
  FileDown
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

// --- Mock Data ---
const INITIAL_INTERNSHIPS = [
  { id: 1, semester: 'Fall 2025', title: 'Software Engineering Intern', type: 'Corporate', duration: '3 Months', status: 'Approved', stipend: '$2,500', credits: 4, grade: 'A', remarks: '-', detail: 'Worked on React components.' },
  { id: 2, semester: 'Spring 2025', title: 'Data Analyst', type: 'Research', duration: '6 Months', status: 'Accepted', stipend: '$1,800', credits: 6, grade: 'A-', remarks: '-', detail: 'Analysed large datasets.' },
  { id: 3, semester: 'Fall 2024', title: 'UI/UX Design Intern', type: 'NGO', duration: '2 Months', status: 'Pending', stipend: 'Unpaid', credits: 2, grade: '-', remarks: '-', detail: 'Redesigned mobile app.' },
  { id: 4, semester: 'Summer 2024', title: 'Product Management', type: 'Corporate', duration: '3 Months', status: 'Not Accepted', stipend: '$3,000', credits: 3, grade: '-', remarks: 'Incomplete documentation', detail: 'Market research.' },
];

const StatusBadge = ({ status }) => {
  const styles = {
    Accepted: 'bg-green-50 text-green-600 border-green-100 shadow-sm shadow-green-100/50',
    Approved: 'bg-blue-50 text-blue-600 border-blue-100 shadow-sm shadow-blue-100/50',
    'Not Accepted': 'bg-red-50 text-danger border-red-100 shadow-sm shadow-red-100/50',
    Pending: 'bg-amber-50 text-amber-600 border-amber-100 shadow-sm shadow-amber-100/50',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${styles[status] || styles.Pending}`}>
      {status}
    </span>
  );
};

const ManageInternship = () => {
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [data, setData] = useState(INITIAL_INTERNSHIPS);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [searchTerms, setSearchRow] = useState({});
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // --- Logic ---
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const filteredData = useMemo(() => {
    return data.filter(item => {
      return Object.keys(searchTerms).every(key => {
        if (!searchTerms[key]) return true;
        return item[key].toString().toLowerCase().includes(searchTerms[key].toLowerCase());
      });
    });
  }, [data, searchTerms]);

  const sortedData = useMemo(() => {
    const sorted = [...filteredData];
    sorted.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [filteredData, sortConfig]);

  const paginatedData = sortedData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const handleExport = (type) => {
    addToast(`Exporting data as ${type.toUpperCase()}...`, 'success');
  };

  const handleWithdraw = (id) => {
    if (window.confirm('Are you sure you want to withdraw this application?')) {
      setData(prev => prev.filter(item => item.id !== id));
      addToast('Internship application withdrawn', 'info');
    }
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-700">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-gray-800 tracking-tight flex items-center">
              <Briefcase className="w-8 h-8 mr-3 text-primary" />
              Manage Internship
            </h1>
            <p className="text-sm font-bold text-danger flex items-center">
              <AlertCircle className="w-4 h-4 mr-1.5" />
              Please provide information about your internships other than Teaching Practicum and Independent Study Module.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-white border border-gray-100 rounded-2xl p-1 shadow-sm">
              <button 
                onClick={() => handleExport('excel')}
                className="p-2.5 text-gray-500 hover:text-primary transition-all hover:bg-gray-50 rounded-xl"
                title="Export to Excel"
              >
                <FileDown className="w-5 h-5" />
              </button>
              <button 
                onClick={() => handleExport('pdf')}
                className="p-2.5 text-gray-500 hover:text-primary transition-all hover:bg-gray-50 rounded-xl border-l border-gray-50"
                title="Export to PDF"
              >
                <Download className="w-5 h-5" />
              </button>
            </div>
            <button 
              onClick={() => navigate('/requests/internship/add')}
              className="flex items-center px-6 py-3.5 bg-primary text-white rounded-[1.25rem] text-sm font-black uppercase tracking-widest shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/40 transform hover:-translate-y-0.5 transition-all group active:scale-95"
            >
              <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
              Add New Internship
            </button>

          </div>
        </div>

        {/* Main Content Section - Table */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden relative">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[1200px]">
              <thead className="sticky top-0 z-10 bg-gray-50/80 backdrop-blur-md">
                <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                  <th className="px-6 py-5 cursor-pointer hover:text-primary transition-colors" onClick={() => handleSort('id')}>
                    <div className="flex items-center">S# <ArrowUpDown className="w-3 h-3 ml-1 opacity-50" /></div>
                  </th>
                  <th className="px-6 py-5 cursor-pointer hover:text-primary transition-colors" onClick={() => handleSort('semester')}>
                    <div className="flex items-center">Semester <ArrowUpDown className="w-3 h-3 ml-1 opacity-50" /></div>
                  </th>
                  <th className="px-6 py-5 cursor-pointer hover:text-primary transition-colors" onClick={() => handleSort('title')}>
                    <div className="flex items-center">Title <ArrowUpDown className="w-3 h-3 ml-1 opacity-50" /></div>
                  </th>
                  <th className="px-6 py-5">Type</th>
                  <th className="px-6 py-5">Duration</th>
                  <th className="px-6 py-5">Status</th>
                  <th className="px-6 py-5">Stipend</th>
                  <th className="px-6 py-5">Credits</th>
                  <th className="px-6 py-5">Grade</th>
                  <th className="px-6 py-5">Reject Remarks</th>
                  <th className="px-6 py-5">Internship Detail</th>
                  <th className="px-6 py-5 text-right">Action</th>
                </tr>
                {/* Filter Row */}
                <tr className="bg-white border-b border-gray-100">
                   <td className="px-4 py-3"><div className="w-8 h-8 bg-gray-50 rounded-lg"></div></td>
                   <td className="px-4 py-3">
                     <div className="relative group">
                       <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" />
                       <input 
                        type="text" 
                        placeholder="Search..." 
                        onChange={(e) => setSearchRow({...searchTerms, semester: e.target.value})}
                        className="w-full pl-8 pr-3 py-2 bg-gray-50 border-0 rounded-xl text-[10px] font-bold outline-none focus:ring-2 focus:ring-primary/5 transition-all"
                       />
                     </div>
                   </td>
                   <td className="px-4 py-3">
                     <div className="relative group">
                       <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" />
                       <input 
                        type="text" 
                        placeholder="Search..." 
                        onChange={(e) => setSearchRow({...searchTerms, title: e.target.value})}
                        className="w-full pl-8 pr-3 py-2 bg-gray-50 border-0 rounded-xl text-[10px] font-bold outline-none focus:ring-2 focus:ring-primary/5 transition-all"
                       />
                     </div>
                   </td>
                   <td className="px-4 py-3">
                     <select 
                      onChange={(e) => setSearchRow({...searchTerms, type: e.target.value})}
                      className="w-full px-3 py-2 bg-gray-50 border-0 rounded-xl text-[10px] font-bold outline-none cursor-pointer appearance-none"
                     >
                       <option value="">All</option>
                       <option value="Corporate">Corporate</option>
                       <option value="Research">Research</option>
                       <option value="NGO">NGO</option>
                     </select>
                   </td>
                   <td colSpan="8" className="px-4 py-3">
                     <div className="text-[10px] font-bold text-gray-300 italic">Advanced filters enabled for specific columns</div>
                   </td>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginatedData.map((item, index) => (
                  <tr key={item.id} className="hover:bg-primary/[0.01] transition-all group">
                    <td className="px-6 py-6 text-[11px] font-black text-gray-300">{(currentPage-1)*itemsPerPage + index + 1}</td>
                    <td className="px-6 py-6 text-xs font-bold text-gray-700">{item.semester}</td>
                    <td className="px-6 py-6">
                      <p className="text-sm font-black text-gray-800 group-hover:text-primary transition-colors">{item.title}</p>
                    </td>
                    <td className="px-6 py-6">
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-500 rounded-lg text-[10px] font-black uppercase tracking-tight">{item.type}</span>
                    </td>
                    <td className="px-6 py-6 text-xs font-medium text-gray-500">{item.duration}</td>
                    <td className="px-6 py-6">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-6 py-6 text-xs font-black text-primary">{item.stipend}</td>
                    <td className="px-6 py-6 text-xs font-bold text-gray-700">{item.credits}</td>
                    <td className="px-6 py-6">
                      <span className="text-sm font-black text-success">{item.grade}</span>
                    </td>
                    <td className="px-6 py-6 text-[11px] text-gray-400 font-medium italic">{item.remarks}</td>
                    <td className="px-6 py-6">
                      <button 
                        onClick={() => { setSelectedInternship(item); setIsDetailOpen(true); }}
                        className="px-4 py-2 border border-danger text-danger rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-danger hover:text-white transition-all shadow-sm active:scale-95"
                      >
                        View Detail
                      </button>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center justify-end space-x-2">
                        <button className="p-2 text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleWithdraw(item.id)}
                          className="p-2 text-danger bg-red-50 rounded-xl hover:bg-danger hover:text-white transition-all shadow-sm" 
                          title="Withdraw"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-success bg-green-50 rounded-xl hover:bg-success hover:text-white transition-all shadow-sm" title="Mark Completed">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-purple-600 bg-purple-50 rounded-xl hover:bg-purple-600 hover:text-white transition-all shadow-sm" title="View Certificate">
                          <FileText className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Component */}
          <div className="px-8 py-6 bg-gray-50/50 border-t border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
              Showing {paginatedData.length} of {sortedData.length} Internships
            </p>
            <div className="flex items-center space-x-2">
              <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
                className="p-2 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-primary hover:border-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-xl text-xs font-black transition-all ${
                    currentPage === i + 1 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white border border-gray-200 text-gray-500 hover:text-primary'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => prev + 1)}
                className="p-2 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-primary hover:border-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {sortedData.length === 0 && (
          <div className="bg-white rounded-[2.5rem] p-20 border-2 border-dashed border-gray-100 text-center space-y-6">
            <div className="inline-flex p-8 bg-gray-50 rounded-full text-gray-200 animate-pulse">
              <Briefcase className="w-16 h-16" />
            </div>
            <div>
              <h3 className="text-xl font-black text-gray-800">No Internships Found</h3>
              <p className="text-sm text-gray-400 max-w-xs mx-auto mt-2">Try adjusting your search filters or add a new internship application.</p>
            </div>
            <button 
              onClick={() => navigate('/requests/internship/add')}
              className="px-8 py-3 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-primary/20"
            >
              Add Your First Internship
            </button>
          </div>
        )}
      </div>

      {/* --- Detail Modal --- */}
      {isDetailOpen && selectedInternship && (
        <div className="fixed inset-0 z-[100] flex items-center justify-end">
          <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm animate-in fade-in duration-500" onClick={() => setIsDetailOpen(false)}></div>
          <div className="bg-white h-full w-full max-w-md shadow-2xl relative z-10 animate-in slide-in-from-right duration-500 overflow-hidden flex flex-col">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-black text-gray-800">Internship Details</h3>
              <button onClick={() => setIsDetailOpen(false)} className="p-2 hover:bg-gray-50 rounded-xl transition-all">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>
            <div className="p-8 flex-1 overflow-y-auto custom-scrollbar space-y-8">
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-primary text-white rounded-2xl shadow-lg">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-lg font-black text-gray-800">{selectedInternship.title}</p>
                  <StatusBadge status={selectedInternship.status} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Semester</p>
                  <p className="text-sm font-bold text-gray-700">{selectedInternship.semester}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Stipend</p>
                  <p className="text-sm font-bold text-primary">{selectedInternship.stipend}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Work Description</h4>
                <div className="p-6 bg-gray-50 rounded-[2rem] text-sm text-gray-600 leading-relaxed border border-gray-100 italic">
                  "{selectedInternship.detail}"
                </div>
              </div>

              <div className="space-y-4">
                 <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Documents</h4>
                 <div className="flex items-center p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 cursor-pointer transition-all">
                    <FileText className="w-6 h-6 text-primary mr-3" />
                    <div className="flex-1">
                      <p className="text-xs font-bold text-gray-800">internship_completion_cert.pdf</p>
                      <p className="text-[10px] text-gray-400">1.2 MB • PDF</p>
                    </div>
                    <Download className="w-4 h-4 text-gray-300" />
                 </div>
              </div>
            </div>
            <div className="p-8 bg-gray-50 border-t border-gray-100">
               <button className="w-full py-4 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20">
                 Download All Documents
               </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Styles --- */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 8px;
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f8fafc;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </Layout>
  );
};

export default ManageInternship;
