import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import HeaderTabs from '../components/AcademicReport/HeaderTabs';
import StudentSummary from '../components/AcademicReport/StudentSummary';
import DegreeStatusTable from '../components/AcademicReport/DegreeStatusTable';
import SemesterReportTable from '../components/AcademicReport/SemesterReportTable';
import AcademicSummary from '../components/AcademicReport/AcademicSummary';
import { useToast } from '../context/ToastContext';
import { Printer, Download, FileSpreadsheet, ArrowLeft, Info } from 'lucide-react';

const CourseReportDegreeStatus = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState('report');

  const studentData = {
    name: 'Alex Johnson',
    degree: 'Bachelor of Technology',
    programme: 'Computer Science & Engineering',
    majorCGPA: '3.85',
    totalCredits: '92.0'
  };

  const degreeStatus = [
    { category: 'CC (Core Courses)', programme: 'B.Tech CS', completed: 12, credits: 48.0 },
    { category: 'CT (Critical Thinking)', programme: 'Common Curriculum', completed: 4, credits: 12.0 },
    { category: 'Internship', programme: 'Professional Practice', completed: 1, credits: 4.0 },
    { category: 'Major', programme: 'Computer Science', completed: 10, credits: 40.0 },
    { category: 'Minor', programme: 'Economics', completed: 2, credits: 8.0 },
    { category: 'Degree/Diploma', programme: 'B.Tech', completed: '-', credits: 'Pending' },
  ];

  const semesterData = [
    {
      semester: 'Monsoon 2024',
      courses: [
        { code: 'CS-1400', title: 'Programming Fundamentals', registered: 4, grade: 'A', earned: 4, points: 16.0 },
        { code: 'EN-2100', title: 'Academic Writing', registered: 3, grade: 'B+', earned: 3, points: 9.0 },
      ],
      gpa: 3.57,
      credits: 7,
      cgpa: 3.57
    },
    {
      semester: 'Spring 2025',
      courses: [
        { code: 'IN-3001', title: 'Professional Internship', registered: 4, grade: 'A', earned: 4, points: 16.0 },
        { code: 'PS-2200', title: 'Psychology Basics', registered: 3, grade: 'A-', earned: 3, points: 11.1 },
      ],
      gpa: 3.87,
      credits: 7,
      cgpa: 3.72
    }
  ];

  const academicSummary = {
    totalCourses: 28,
    completedCourses: 24,
    pendingCourses: 4,
    totalCredits: 120,
    earnedCredits: 92,
    cgpa: 3.85
  };

  const handlePrint = () => {
    window.print();
    addToast('Preparing print document...', 'info');
  };

  const handleDownload = () => {
    addToast('Downloading PDF report...', 'success');
  };

  const handleExport = () => {
    addToast('Exporting to Excel...', 'success');
  };

  return (
    <Layout>
      <div className="space-y-4 pb-12 animate-in fade-in duration-300">
        {/* Academic Breadcrumb */}
        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter flex items-center space-x-2">
          <span>Home</span>
          <span className="text-gray-300">/</span>
          <span>Academic</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-800">Course Report and Degree Status</span>
        </div>

        <h1 className="text-2xl font-black text-gray-800 uppercase tracking-tighter border-b-4 border-gray-100 pb-2 mb-6">
          Course Report and Degree Status
        </h1>

        <HeaderTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === 'report' ? (
          <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-500">
            {/* Information Banner */}
            <div className="border border-blue-200 bg-blue-50 p-6 flex items-start space-x-4">
               <Info className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
               <div className="space-y-1">
                  <h4 className="text-[10px] font-black text-blue-800 uppercase tracking-widest">Registry Information</h4>
                  <p className="text-xs text-blue-700/80 leading-relaxed font-medium">
                    Course report for Spring 2026 has been updated. Degree audit processing for final year students is currently underway. 
                    Please confirm all credit transfers by the end of this week.
                  </p>
               </div>
            </div>

            <StudentSummary student={studentData} />
            
            <DegreeStatusTable statusData={degreeStatus} />

            <div className="space-y-4">
               <h3 className="text-sm font-black text-gray-800 uppercase tracking-[0.2em] ml-2">Semester-wise Records</h3>
               {semesterData.map((sem, i) => (
                 <SemesterReportTable key={i} {...sem} />
               ))}
            </div>

            <AcademicSummary summary={academicSummary} />

            {/* Global Actions */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-gray-200 pt-10">
               <button onClick={() => navigate(-1)} className="flex items-center text-xs font-black text-gray-400 uppercase tracking-widest hover:text-gray-800 transition-colors group">
                 <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                 Return to Academic Menu
               </button>
               <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                 <button onClick={handlePrint} className="flex-1 md:flex-none flex items-center justify-center px-6 py-3 border border-gray-300 bg-white text-gray-600 rounded text-[10px] font-black uppercase tracking-widest hover:bg-gray-50">
                    <Printer className="w-4 h-4 mr-2" /> Print Report
                 </button>
                 <button onClick={handleDownload} className="flex-1 md:flex-none flex items-center justify-center px-6 py-3 border border-gray-300 bg-white text-gray-600 rounded text-[10px] font-black uppercase tracking-widest hover:bg-gray-50">
                    <Download className="w-4 h-4 mr-2" /> Download PDF
                 </button>
                 <button onClick={handleExport} className="flex-1 md:flex-none flex items-center justify-center px-8 py-3 border border-blue-900 bg-blue-800 text-white rounded text-[10px] font-black uppercase tracking-widest hover:bg-blue-900 shadow-md">
                    <FileSpreadsheet className="w-4 h-4 mr-2" /> Export Excel
                 </button>
               </div>
            </div>
          </div>
        ) : (
          <div className="p-20 text-center border-2 border-dashed border-gray-200 bg-white animate-pulse">
            <GraduationCap className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Degree Requirement Audit View is being generated...</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CourseReportDegreeStatus;
