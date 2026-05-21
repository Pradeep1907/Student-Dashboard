import { useState, useMemo } from 'react';
import Layout from '../components/Layout';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  X, 
  ArrowUpDown, 
  ChevronLeft, 
  Download,
  Info,
  BookOpen,
  GraduationCap,
  Users,
  FileText,
  Clock,
  LayoutGrid,
  ChevronLast,
  ChevronFirst
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

// --- Mock Data ---
const COURSE_DATA = [
  {
    id: 1,
    category: 'Foundation',
    title: 'Exploring Life in the Neighborhood Lab',
    code: 'BIO-1002',
    credits: 2,
    faculty: 'Dr. Anita Rao',
    tf: 'Rahul S.',
    ugta: 'Sneha P.',
    overview: 'Hands-on exploration of local biodiversity and ecological systems within the urban campus environment.',
    outcomes: ['Identify local flora and fauna', 'Master basic field laboratory techniques', 'Analyze ecological data'],
    attendance: '90% mandatory attendance for lab sessions.',
    grading: [
      { component: 'Lab Reports', description: 'Weekly documentation of findings', weightage: '40%' },
      { component: 'Field Viva', description: 'Oral examination during field trips', weightage: '30%' },
      { component: 'Final Project', description: 'Local biodiversity mapping', weightage: '30%' }
    ],
    gradeScale: [
      { grade: 'A', points: 4.0, rubric: 'Exceptional mastery' },
      { grade: 'B', points: 3.0, rubric: 'Good understanding' },
      { grade: 'C', points: 2.0, rubric: 'Satisfactory' }
    ]
  },
  {
    id: 2,
    category: 'Major',
    title: 'Introduction to Biology I: Genetics and Evolution',
    code: 'BIO-1200',
    credits: 4,
    faculty: 'Prof. David Miller',
    tf: 'James K.',
    ugta: 'Maria G.',
    overview: 'Foundational concepts of heredity, molecular genetics, and the mechanisms of evolutionary change.',
    outcomes: ['Explain Mendelian genetics', 'Understand DNA replication', 'Analyze evolutionary trees'],
    attendance: 'Minimum 75% attendance required for exam eligibility.',
    grading: [
      { component: 'Midterm Exam', description: 'Covers units 1-3', weightage: '30%' },
      { component: 'Problem Sets', description: 'Bi-weekly assignments', weightage: '20%' },
      { component: 'Final Exam', description: 'Comprehensive', weightage: '50%' }
    ],
    gradeScale: [
      { grade: 'A', points: 4.0, rubric: 'Excellent' },
      { grade: 'A-', points: 3.7, rubric: 'Very Good' }
    ]
  },
  {
    id: 3,
    category: 'Major',
    title: 'Introduction to Biology 3: Molecular Genetics and Molecular Biology',
    code: 'BIO-2201',
    credits: 4,
    faculty: 'Dr. Sarah Chen',
    tf: 'Kevin L.',
    ugta: '-',
    overview: 'Advanced study of molecular mechanisms in cells, focused on gene expression and regulation.',
    outcomes: ['Understand RNA processing', 'Master CRISPR-Cas9 concepts', 'Analyze genomic sequences'],
    attendance: 'Participation in discussions is highly valued.',
    grading: [
      { component: 'Quizzes', description: 'Flash quizzes in class', weightage: '20%' },
      { component: 'Term Paper', description: 'Research on gene editing', weightage: '30%' },
      { component: 'Final Exam', description: 'Comprehensive', weightage: '50%' }
    ],
    gradeScale: [
      { grade: 'A', points: 4.0, rubric: 'Superior' },
      { grade: 'B', points: 3.0, rubric: 'Proficient' }
    ]
  },
  {
    id: 4,
    category: 'Co-Curricular',
    title: 'Cell Biology and Genetics Lab',
    code: 'BIO-2202',
    credits: 2,
    faculty: 'Dr. Mark Thompson',
    tf: '-',
    ugta: 'Arjun R.',
    overview: 'Laboratory techniques in microscopy, cell staining, and genetic cross-analysis.',
    outcomes: ['Proficiency in confocal microscopy', 'Perform PCR amplification', 'Analyze cell cycles'],
    attendance: 'Strict 100% lab attendance mandatory.',
    grading: [
      { component: 'Lab Performance', description: 'Daily technique assessment', weightage: '50%' },
      { component: 'Notebook', description: 'Accuracy and detail', weightage: '50%' }
    ],
    gradeScale: [
      { grade: 'S', points: 4.0, rubric: 'Satisfactory' },
      { grade: 'U', points: 0.0, rubric: 'Unsatisfactory' }
    ]
  },
  {
    id: 5,
    category: 'Critical Thinking',
    title: 'Physiology',
    code: 'BIO-3423',
    credits: 4,
    faculty: 'Prof. Elena Rodriguez',
    tf: 'Sam T.',
    ugta: '-',
    overview: 'Study of organ system functions and homeostatic mechanisms in the human body.',
    outcomes: ['Explain nervous system signals', 'Understand cardiovascular dynamics', 'Analyze metabolic pathways'],
    attendance: 'Active participation in seminars required.',
    grading: [
      { component: 'Case Studies', description: 'Clinical scenario analysis', weightage: '40%' },
      { component: 'Final Paper', description: 'Systemic physiology review', weightage: '60%' }
    ],
    gradeScale: [
      { grade: 'A', points: 4.0, rubric: 'Mastery' },
      { grade: 'C', points: 2.0, rubric: 'Average' }
    ]
  },
  {
    id: 6,
    category: 'Major',
    title: 'Disease Biology',
    code: 'BIO-3434',
    credits: 4,
    faculty: 'Dr. Robert Vance',
    tf: 'Emily W.',
    ugta: 'Chris J.',
    overview: 'Molecular and cellular basis of human infectious and non-communicable diseases.',
    outcomes: ['Identify pathogen mechanisms', 'Understand host-immune response', 'Analyze epidemiological data'],
    attendance: 'Lectures recorded, but live attendance encouraged.',
    grading: [
      { component: 'Poster Presentation', description: 'Pathology of a chosen disease', weightage: '30%' },
      { component: 'Midterm', description: 'Multiple choice', weightage: '30%' },
      { component: 'Final Exam', description: 'Essay-based', weightage: '40%' }
    ],
    gradeScale: [
      { grade: 'A', points: 4.0, rubric: 'Distinction' },
      { grade: 'D', points: 1.0, rubric: 'Poor' }
    ]
  }
];

const CategoryBadge = ({ category }) => {
  const styles = {
    'Major': 'bg-blue-50 text-blue-600 border-blue-100',
    'Foundation': 'bg-purple-50 text-purple-600 border-purple-100',
    'Critical Thinking': 'bg-amber-50 text-amber-600 border-amber-100',
    'Co-Curricular': 'bg-green-50 text-green-600 border-green-100',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${styles[category] || 'bg-gray-50 text-gray-500'}`}>
      {category}
    </span>
  );
};

const CourseCatalogue = () => {
  const { addToast } = useToast();
  const [semester, setSemester] = useState('Spring 2026');
  const [programme, setProgramme] = useState('BIO');
  const [activeQuickFilter, setActiveQuickFilter] = useState('All Courses');
  
  const [filters, setFilters] = useState({});
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'asc' });
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- Logic ---
  const filteredData = useMemo(() => {
    let result = COURSE_DATA;
    
    // Quick Filters
    if (activeQuickFilter !== 'All Courses') {
      result = result.filter(item => item.category === activeQuickFilter);
    }

    // Column Filters
    result = result.filter(item => {
      return Object.keys(filters).every(key => {
        if (!filters[key]) return true;
        return item[key]?.toString().toLowerCase().includes(filters[key].toLowerCase());
      });
    });

    return result;
  }, [activeQuickFilter, filters]);

  const sortedData = useMemo(() => {
    const sorted = [...filteredData];
    if (sortConfig.key) {
      sorted.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sorted;
  }, [filteredData, sortConfig]);

  const totalRecords = sortedData.length;
  const totalPages = Math.ceil(totalRecords / (pageSize === 'All' ? totalRecords : pageSize));
  const paginatedData = useMemo(() => {
    if (pageSize === 'All') return sortedData;
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const handleGet = () => {
    if (!semester) {
      addToast('Please select a Semester', 'error');
      return;
    }
    addToast(`Loading catalogue for ${semester} - ${programme}...`, 'success');
  };

  const openDetails = (course) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-700 pb-12">
        {/* Main Card */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-200/40 overflow-hidden">
          {/* Card Header */}
          <div className="px-10 py-8 border-b border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-gray-50/30">
            <div>
              <h1 className="text-3xl font-black text-gray-800 tracking-tight flex items-center">
                <BookOpen className="w-8 h-8 mr-3 text-[#185FA5]" />
                View Course Catalogue
              </h1>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mt-2">Institutional Academic Repository</p>
            </div>
            
            {/* Quick Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {['Foundation', 'Critical Thinking', 'Co-Curricular', 'All Courses'].map(f => (
                <button
                  key={f}
                  onClick={() => setActiveQuickFilter(f)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeQuickFilter === f 
                      ? 'bg-[#185FA5] text-white shadow-lg shadow-blue-200' 
                      : 'bg-white border border-gray-200 text-gray-400 hover:border-[#185FA5] hover:text-[#185FA5]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="px-10 py-6 border-b border-gray-100 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 items-end">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                Semester/Term <span className="text-red-500">*</span>
              </label>
              <select 
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold text-gray-700 focus:bg-white focus:border-[#185FA5] transition-all outline-none"
              >
                <option>Spring 2026</option>
                <option>Monsoon 2026</option>
                <option>Summer 2026</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Academic Programme</label>
              <select 
                value={programme}
                onChange={(e) => setProgramme(e.target.value)}
                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold text-gray-700 focus:bg-white focus:border-[#185FA5] transition-all outline-none"
              >
                <option>BIO</option>
                <option>CS</option>
                <option>ECO</option>
                <option>ENG</option>
                <option>MAT</option>
                <option>PHY</option>
                <option>PSY</option>
              </select>
            </div>
            <button 
              onClick={handleGet}
              className="px-10 py-4 bg-[#185FA5] text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-100 hover:shadow-2xl hover:scale-[1.02] transition-all active:scale-95"
            >
              Get Catalogue
            </button>
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50/80 backdrop-blur-md sticky top-0 z-10">
                <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                  {['#', 'category', 'title', 'code', 'credits', 'faculty', 'tf', 'ugta'].map((h, i) => (
                    <th key={h} className="px-6 py-5 cursor-pointer hover:text-[#185FA5] transition-colors" onClick={() => i > 0 && handleSort(h)}>
                      <div className="flex items-center">
                        {h === '#' ? '#' : h === 'code' ? 'LS Code' : h === 'tf' ? 'TF' : h === 'ugta' ? 'UGTA/GA' : h.replace(/([A-Z])/g, ' $1')}
                        {i > 0 && <ArrowUpDown className="w-3 h-3 ml-1.5 opacity-50" />}
                      </div>
                    </th>
                  ))}
                  <th className="px-6 py-5 text-right">Action</th>
                </tr>
                {/* Column Search Row */}
                <tr className="bg-white border-b border-gray-100">
                  <td className="px-4 py-2"><div className="w-8 h-8"></div></td>
                  {['category', 'title', 'code', 'credits', 'faculty', 'tf', 'ugta'].map(col => (
                    <td key={`search-${col}`} className="px-4 py-3">
                      <div className="relative group">
                        <Search className="w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#185FA5] transition-colors" />
                        <input 
                          type="text" 
                          placeholder="Search..." 
                          onChange={(e) => { setFilters({...filters, [col]: e.target.value}); setCurrentPage(1); }}
                          className="w-full pl-8 pr-3 py-2 bg-gray-50 border-0 rounded-xl text-[10px] font-bold outline-none focus:ring-2 focus:ring-blue-50 transition-all"
                        />
                      </div>
                    </td>
                  ))}
                  <td className="px-4 py-2"></td>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginatedData.map((course, idx) => (
                  <tr key={course.id} className={`hover:bg-[#185FA5]/[0.01] transition-all group ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/20'}`}>
                    <td className="px-6 py-6 text-[10px] font-black text-gray-300">
                      {pageSize === 'All' ? idx + 1 : (currentPage - 1) * pageSize + idx + 1}
                    </td>
                    <td className="px-6 py-6"><CategoryBadge category={course.category} /></td>
                    <td className="px-6 py-6">
                      <p className="text-sm font-black text-gray-800 group-hover:text-[#185FA5] transition-colors max-w-xs leading-tight">
                        {course.title}
                      </p>
                    </td>
                    <td className="px-6 py-6">
                      <span className="text-[11px] font-black text-[#185FA5] bg-blue-50 px-2 py-1 rounded-lg">
                        {course.code}
                      </span>
                    </td>
                    <td className="px-6 py-6 text-xs font-black text-gray-600">{course.credits}</td>
                    <td className="px-6 py-6">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3 border border-white shadow-sm">
                          <Users className="w-3.5 h-3.5 text-gray-400" />
                        </div>
                        <span className="text-xs font-bold text-gray-700">{course.faculty}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-xs font-medium text-gray-500">{course.tf}</td>
                    <td className="px-6 py-6 text-xs font-medium text-gray-500">{course.ugta}</td>
                    <td className="px-6 py-6 text-right">
                      <button 
                        onClick={() => openDetails(course)}
                        className="px-6 py-2 bg-white border-2 border-gray-100 text-[#185FA5] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#185FA5] hover:text-white hover:border-[#185FA5] transition-all shadow-sm active:scale-95"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="px-10 py-6 bg-gray-50/50 border-t border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="flex items-center space-x-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Page Size</label>
                <select 
                  value={pageSize}
                  onChange={(e) => { setPageSize(e.target.value === 'All' ? 'All' : parseInt(e.target.value)); setCurrentPage(1); }}
                  className="bg-white border border-gray-200 rounded-lg px-3 py-1 text-[10px] font-black text-gray-600 outline-none cursor-pointer"
                >
                  {[10, 20, 30, 50, 'All'].map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                {pageSize === 'All' ? `1 - ${totalRecords}` : `${(currentPage - 1) * pageSize + 1} - ${Math.min(currentPage * pageSize, totalRecords)}`} / {totalRecords} Records
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button 
                disabled={currentPage === 1} onClick={() => setCurrentPage(1)}
                className="p-2 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-[#185FA5] disabled:opacity-50 transition-all shadow-sm"
              >
                <ChevronFirst className="w-5 h-5" />
              </button>
              <button 
                disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}
                className="p-2 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-[#185FA5] disabled:opacity-50 transition-all shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="px-6 py-2 bg-[#185FA5] text-white rounded-xl text-xs font-black shadow-lg shadow-blue-100">
                {currentPage}
              </div>
              <button 
                disabled={currentPage === totalPages || pageSize === 'All'} onClick={() => setCurrentPage(prev => prev + 1)}
                className="p-2 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-[#185FA5] disabled:opacity-50 transition-all shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button 
                disabled={currentPage === totalPages || pageSize === 'All'} onClick={() => setCurrentPage(totalPages)}
                className="p-2 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-[#185FA5] disabled:opacity-50 transition-all shadow-sm"
              >
                <ChevronLast className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- Course Detail Modal --- */}
      {isModalOpen && selectedCourse && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col">
            {/* Modal Header */}
            <div className="px-10 py-8 bg-[#A32D2D] text-white flex justify-between items-center shrink-0">
              <div>
                <h2 className="text-2xl font-black tracking-tight uppercase">Course Details</h2>
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em] mt-1">Spring 2026 Academic Record</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-10 overflow-y-auto custom-scrollbar space-y-12">
              {/* Title & Info */}
              <div className="border-b-4 border-[#A32D2D]/10 pb-8">
                <div className="flex items-center space-x-3 mb-4">
                   <CategoryBadge category={selectedCourse.category} />
                   <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{selectedCourse.code} • {selectedCourse.credits} Credits</span>
                </div>
                <h3 className="text-4xl font-black text-gray-800 leading-tight">{selectedCourse.title}</h3>
                <div className="mt-8 flex flex-wrap gap-10">
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-[#A32D2D] uppercase tracking-widest">Faculty Lead</p>
                      <p className="text-sm font-bold text-gray-700">{selectedCourse.faculty}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Teaching Fellow</p>
                      <p className="text-sm font-bold text-gray-700">{selectedCourse.tf}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Academic Assistant</p>
                      <p className="text-sm font-bold text-gray-700">{selectedCourse.ugta}</p>
                   </div>
                </div>
              </div>

              {/* Overview & Outcomes */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <h4 className="text-xs font-black text-gray-800 uppercase tracking-widest flex items-center">
                    <FileText className="w-4 h-4 mr-2 text-[#A32D2D]" /> Course Overview
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium bg-gray-50 p-6 rounded-2xl italic border-l-4 border-[#A32D2D]">
                    {selectedCourse.overview}
                  </p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-xs font-black text-gray-800 uppercase tracking-widest flex items-center">
                    <GraduationCap className="w-4 h-4 mr-2 text-[#A32D2D]" /> Learning Outcomes
                  </h4>
                  <ul className="space-y-3">
                    {selectedCourse.outcomes.map((out, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-600 font-medium">
                        <div className="w-5 h-5 bg-[#A32D2D]/10 text-[#A32D2D] rounded-full flex items-center justify-center text-[10px] font-black mr-3 shrink-0 mt-0.5">{i+1}</div>
                        {out}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Attendance & Grading */}
              <div className="space-y-8">
                 <div className="p-6 bg-red-50 rounded-2xl border border-red-100 flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-[#A32D2D] mt-0.5" />
                    <div>
                      <h4 className="text-xs font-black text-[#A32D2D] uppercase tracking-widest mb-1">Attendance Policy</h4>
                      <p className="text-xs font-bold text-red-700/80">{selectedCourse.attendance}</p>
                    </div>
                 </div>

                 {/* Grading Breakdown Table */}
                 <div className="space-y-4">
                   <h4 className="text-xs font-black text-gray-800 uppercase tracking-widest">Grading Breakdown</h4>
                   <div className="overflow-hidden border border-gray-100 rounded-2xl shadow-sm">
                      <table className="w-full text-left">
                        <thead className="bg-gray-50">
                          <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                            <th className="px-6 py-4">Component</th>
                            <th className="px-6 py-4">Description</th>
                            <th className="px-6 py-4 text-right">Weightage</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 text-sm">
                          {selectedCourse.grading.map((g, i) => (
                            <tr key={i}>
                              <td className="px-6 py-4 font-bold text-gray-700">{g.component}</td>
                              <td className="px-6 py-4 text-gray-500">{g.description}</td>
                              <td className="px-6 py-4 text-right font-black text-[#185FA5]">{g.weightage}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                   </div>
                 </div>

                 {/* Grade Scale Table */}
                 <div className="space-y-4">
                   <h4 className="text-xs font-black text-gray-800 uppercase tracking-widest">Grade Scale & Rubric</h4>
                   <div className="overflow-hidden border border-gray-100 rounded-2xl shadow-sm">
                      <table className="w-full text-left">
                        <thead className="bg-gray-50">
                          <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                            <th className="px-6 py-4">Letter Grade</th>
                            <th className="px-6 py-4">Quality Points</th>
                            <th className="px-6 py-4">Faculty Rubric</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 text-sm">
                          {selectedCourse.gradeScale.map((s, i) => (
                            <tr key={i}>
                              <td className="px-6 py-4 font-black text-[#A32D2D]">{s.grade}</td>
                              <td className="px-6 py-4 font-bold text-gray-700">{s.points.toFixed(1)}</td>
                              <td className="px-6 py-4 text-gray-500 font-medium italic">"{s.rubric}"</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                   </div>
                 </div>
              </div>

              {/* Attachments */}
              <div className="space-y-4">
                 <h4 className="text-xs font-black text-gray-800 uppercase tracking-widest">Course Attachments</h4>
                 <div className="flex flex-wrap gap-4">
                   <button className="flex items-center px-6 py-3 bg-gray-100 text-gray-600 rounded-xl text-xs font-bold hover:bg-gray-200 transition-all">
                     <FileText className="w-4 h-4 mr-2" /> Syllabus_2026.pdf
                   </button>
                   <button className="flex items-center px-6 py-3 bg-gray-100 text-gray-600 rounded-xl text-xs font-bold hover:bg-gray-200 transition-all">
                     <Download className="w-4 h-4 mr-2" /> Lecture_Plan.docx
                   </button>
                 </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-10 bg-gray-50 border-t border-gray-100 flex items-center justify-end space-x-4 shrink-0">
               <button 
                onClick={() => setIsModalOpen(false)}
                className="px-10 py-4 bg-white border border-gray-200 text-gray-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 transition-all"
               >
                 Close Detail
               </button>
               <button className="px-12 py-4 bg-[#185FA5] text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-100 hover:shadow-2xl hover:scale-105 transition-all active:scale-95 flex items-center">
                 <Download className="w-4 h-4 mr-2" /> Download Syllabus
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

export default CourseCatalogue;
