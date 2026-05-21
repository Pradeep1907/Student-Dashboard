import { useState, useMemo } from 'react';
import Layout from '../components/Layout';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  Info, 
  X, 
  ArrowUpDown, 
  ChevronLeft, 
  CheckCircle2, 
  BookOpen,
  GraduationCap
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

// --- Mock Course Data ---
const COURSE_LIST = [
  { id: 1, code: 'CS101', title: 'Introduction to Computer Science', prerequisites: [] },
  { id: 2, code: 'CS202', title: 'Data Structures and Algorithms', prerequisites: ['CS101', 'MAT101'] },
  { id: 3, code: 'MAT101', title: 'Calculus I', prerequisites: [] },
  { id: 4, code: 'CS301', title: 'Computer Networks', prerequisites: ['CS202'] },
  { id: 5, code: 'PHY101', title: 'General Physics I', prerequisites: [] },
  { id: 6, code: 'CS405', title: 'Artificial Intelligence', prerequisites: ['CS202', 'MAT202', 'CS303'] },
  { id: 7, code: 'MAT202', title: 'Linear Algebra', prerequisites: ['MAT101'] },
  { id: 8, code: 'ENG101', title: 'Academic Writing', prerequisites: [] },
  { id: 9, code: 'CS303', title: 'Operating Systems', prerequisites: ['CS202'] },
  { id: 10, code: 'HIS101', title: 'World History', prerequisites: [] },
  { id: 11, code: 'CS410', title: 'Cloud Computing', prerequisites: ['CS301', 'CS303'] },
];

const CoursePrerequisites = () => {
  const { addToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // --- Filter & Search Logic ---
  const filteredCourses = useMemo(() => {
    return COURSE_LIST.filter(course => 
      course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.prerequisites.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm]);

  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);

  const handleViewPrerequisites = (course) => {
    if (course.prerequisites.length === 0) {
      addToast(`${course.code} has no prerequisites.`, 'info');
      return;
    }
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-700">
        {/* Institutional Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b-2 border-primary/10">
          <div className="space-y-2">
            <div className="inline-flex items-center px-3 py-1 bg-primary/5 text-primary rounded-lg text-[10px] font-black uppercase tracking-widest border border-primary/10">
              <GraduationCap className="w-3.5 h-3.5 mr-2" />
              Academic Registry
            </div>
            <h1 className="text-4xl font-black text-gray-800 tracking-tight">Course Prerequisites</h1>
            <p className="text-sm font-medium text-gray-500 max-w-2xl">
              Official catalog of course requirements and academic dependencies. Students are advised to review these prerequisites before semester registration.
            </p>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative group">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search by course code, title, or prerequisite..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-[1.25rem] text-sm font-bold text-gray-700 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-sm"
            />
          </div>
          <button className="flex items-center px-6 py-4 bg-gray-50 text-gray-600 rounded-[1.25rem] text-sm font-black uppercase tracking-widest hover:bg-gray-100 transition-all border border-gray-200 shadow-sm">
            <Filter className="w-4 h-4 mr-2" />
            Advanced Filter
          </button>
        </div>

        {/* Professional Data Table */}
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead className="bg-primary text-white sticky top-0 z-10">
                <tr className="text-[10px] font-black uppercase tracking-[0.15em]">
                  <th className="px-8 py-5 border-r border-white/10 w-24 text-center">Serial No.</th>
                  <th className="px-8 py-5 border-r border-white/10 w-40">
                    <div className="flex items-center">
                      Course Code <ArrowUpDown className="w-3 h-3 ml-2 opacity-50" />
                    </div>
                  </th>
                  <th className="px-8 py-5 border-r border-white/10">
                    <div className="flex items-center">
                      Course Title <ArrowUpDown className="w-3 h-3 ml-2 opacity-50" />
                    </div>
                  </th>
                  <th className="px-8 py-5 text-center">Prerequisites / View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {paginatedCourses.length > 0 ? (
                  paginatedCourses.map((course, index) => (
                    <tr key={course.id} className="hover:bg-primary/[0.02] transition-colors group">
                      <td className="px-8 py-6 text-xs font-black text-gray-400 text-center">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-xs font-black text-primary bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10">
                          {course.code}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm font-black text-gray-700 group-hover:text-primary transition-colors">
                          {course.title}
                        </p>
                      </td>
                      <td className="px-8 py-6 text-center">
                        {course.prerequisites.length > 0 ? (
                          <button 
                            onClick={() => handleViewPrerequisites(course)}
                            className="inline-flex items-center px-5 py-2 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:shadow-xl hover:scale-105 transition-all active:scale-95 group/btn"
                          >
                            View Prerequisites
                            <ChevronRight className="w-3.5 h-3.5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                          </button>
                        ) : (
                          <span className="inline-flex items-center text-[10px] font-bold text-gray-300 uppercase tracking-widest italic">
                            No Prerequisites
                            <CheckCircle2 className="w-3.5 h-3.5 ml-2 text-success/30" />
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-8 py-20 text-center">
                      <div className="inline-flex p-6 bg-gray-50 rounded-full text-gray-200 mb-4">
                        <BookOpen className="w-12 h-12" />
                      </div>
                      <p className="text-sm font-bold text-gray-400">No courses matching your search criteria.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-10 py-6 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex items-center space-x-2">
                <button 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="p-2.5 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-primary hover:border-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 rounded-xl text-xs font-black transition-all ${
                      currentPage === i + 1 
                        ? 'bg-primary text-white shadow-lg shadow-primary/25 scale-110' 
                        : 'bg-white border border-gray-200 text-gray-500 hover:text-primary'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button 
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="p-2.5 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-primary hover:border-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Accessibility & Disclaimer Footer */}
        <div className="bg-amber-50/50 p-6 rounded-[1.5rem] border border-amber-100 flex items-start gap-4">
          <Info className="w-5 h-5 text-amber-600 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs font-black text-amber-800 uppercase tracking-wider">Academic Policy Notice</h4>
            <p className="text-xs text-amber-700/80 leading-relaxed font-medium">
              Enrollment in courses without meeting the mandatory prerequisites may lead to automatic de-registration. 
              If you have equivalent background or transfer credits, please submit a formal waiver request to the Office of Academics.
            </p>
          </div>
        </div>
      </div>

      {/* --- Prerequisite Details Modal --- */}
      {isModalOpen && selectedCourse && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300" 
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <h2 className="text-xl font-black text-gray-800 tracking-tight">Prerequisite Breakdown</h2>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="p-2 hover:bg-red-50 text-gray-400 hover:text-danger rounded-xl transition-all border border-transparent"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-10 space-y-8">
              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Main Course</p>
                <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl">
                  <p className="text-sm font-black text-primary">{selectedCourse.code}: {selectedCourse.title}</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Required Preparatory Courses</p>
                <div className="grid grid-cols-1 gap-3">
                  {selectedCourse.prerequisites.map((pre, i) => (
                    <div key={i} className="flex items-center p-4 bg-gray-50 rounded-2xl border border-gray-100 group hover:border-primary/20 transition-all">
                      <div className="w-8 h-8 bg-white text-primary rounded-lg flex items-center justify-center text-[10px] font-black border border-gray-100 mr-3 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                        {i + 1}
                      </div>
                      <span className="text-sm font-bold text-gray-700">{pre}</span>
                      <div className="ml-auto px-2 py-1 bg-green-50 text-success rounded text-[9px] font-black uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                        Check Status
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-8 bg-gray-50/50 border-t border-gray-100">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-full py-4 bg-primary text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:shadow-2xl hover:scale-[1.02] transition-all"
              >
                Close Catalogue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Page Styles --- */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { height: 6px; width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </Layout>
  );
};

export default CoursePrerequisites;
