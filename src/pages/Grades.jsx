import { useState } from 'react';
import Layout from '../components/Layout';
import { GraduationCap, TrendingUp, Filter, Download, FileSpreadsheet, ChevronRight } from 'lucide-react';

const SemesterCard = ({ title, grades, calculateGPA }) => (
  <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
    <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-primary text-white rounded-xl">
          <GraduationCap className="w-4 h-4" />
        </div>
        <h3 className="font-bold text-gray-800">{title}</h3>
      </div>
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="text-[10px] font-bold text-gray-400 uppercase leading-none mb-1">Semester GPA</p>
          <p className="text-sm font-black text-primary">{calculateGPA(grades)}</p>
        </div>
        <button className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
          <Download className="w-4 h-4" />
        </button>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-gray-50/50 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
            <th className="px-6 py-3">Course Name</th>
            <th className="px-6 py-3 text-center">Code</th>
            <th className="px-6 py-3 text-center">Credits</th>
            <th className="px-6 py-3 text-center">Grade</th>
            <th className="px-6 py-3 text-center">Points</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {grades.map((g, i) => (
            <tr key={i} className="hover:bg-gray-50/80 transition-colors group">
              <td className="px-6 py-4 text-sm font-bold text-gray-800">{g.name}</td>
              <td className="px-6 py-4 text-xs font-medium text-gray-500 text-center">{g.code}</td>
              <td className="px-6 py-4 text-xs font-bold text-gray-800 text-center">{g.credits}</td>
              <td className="px-6 py-4 text-center">
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black inline-block min-w-[32px] ${
                  g.grade.startsWith('A') ? 'bg-green-50 text-success' : 'bg-blue-50 text-primary'
                }`}>
                  {g.grade}
                </span>
              </td>
              <td className="px-6 py-4 text-sm font-bold text-gray-800 text-center">{g.points.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="px-6 py-3 bg-gray-50/30 border-t border-gray-50 flex justify-end">
      <button className="text-[10px] font-bold text-primary flex items-center hover:underline">
        View Detailed Analysis <ChevronRight className="w-3 h-3 ml-1" />
      </button>
    </div>
  </div>
);

const Grades = () => {
  const [selectedSemester, setSelectedSemester] = useState('All');
  const [reportType, setReportType] = useState('All'); // 'All' or specific 'Sem X'
  const [hasSearched, setHasSearched] = useState(false);

  const mockSemesterData = {
    'Sem 1': [
      { name: 'Introduction to History', code: 'HIS101', credits: 4, grade: 'A', points: 4.0, semester: 'Sem 1' },
      { name: 'Calculus I', code: 'MAT101', credits: 4, grade: 'B+', points: 3.3, semester: 'Sem 1' },
      { name: 'Physics Basics', code: 'PHY101', credits: 3, grade: 'A-', points: 3.7, semester: 'Sem 1' },
    ],
    'Sem 2': [
      { name: 'Indian Civilisations', code: 'HIS102', credits: 4, grade: 'A', points: 4.0, semester: 'Sem 2' },
      { name: 'Advanced Mathematics', code: 'MAT202', credits: 4, grade: 'A-', points: 3.7, semester: 'Sem 2' },
      { name: 'Computer Fundamentals', code: 'CS101', credits: 3, grade: 'A', points: 4.0, semester: 'Sem 2' },
    ],
    'Sem 3': [
      { name: 'Computer Networks', code: 'CS301', credits: 3, grade: 'B+', points: 3.3, semester: 'Sem 3' },
      { name: 'Database Systems', code: 'CS302', credits: 4, grade: 'A', points: 4.0, semester: 'Sem 3' },
      { name: 'Business Ethics', code: 'HUM105', credits: 2, grade: 'A', points: 4.0, semester: 'Sem 3' },
    ]
  };

  const handleGetReport = () => {
    setReportType(selectedSemester);
    setHasSearched(true);
  };

  const calculateGPA = (grades) => {
    if (!grades || grades.length === 0) return '0.00';
    const totalPoints = grades.reduce((sum, g) => sum + (g.points * g.credits), 0);
    const totalCredits = grades.reduce((sum, g) => sum + g.credits, 0);
    return (totalPoints / totalCredits).toFixed(2);
  };

  const getAllGrades = () => Object.values(mockSemesterData).flat();

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Academic Records</h1>
          
          <div className="flex items-center space-x-3 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
            <div className="relative">
              <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select 
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="pl-10 pr-8 py-2 bg-gray-50 border-0 rounded-xl text-sm font-bold text-gray-700 focus:ring-2 focus:ring-primary/10 appearance-none cursor-pointer min-w-[160px]"
              >
                <option value="All">Consolidated (All)</option>
                <option value="Sem 1">Semester 1</option>
                <option value="Sem 2">Semester 2</option>
                <option value="Sem 3">Semester 3</option>
              </select>
            </div>
            <button 
              onClick={handleGetReport}
              className="px-6 py-2 bg-primary text-white text-sm font-bold rounded-xl hover:bg-opacity-90 transition-all shadow-lg shadow-primary/20"
            >
              Get Report
            </button>
          </div>
        </div>

        {hasSearched ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1 tracking-wider">Overall CGPA</p>
                <div className="flex items-center">
                  <p className="text-3xl font-black text-primary">
                    {calculateGPA(reportType === 'All' ? getAllGrades() : mockSemesterData[reportType])}
                  </p>
                  <span className="ml-3 text-[10px] font-bold text-success bg-green-50 px-2 py-1 rounded-lg uppercase">
                    Distinction
                  </span>
                </div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1 tracking-wider">Total Credits</p>
                <p className="text-3xl font-black text-gray-800">
                  {(reportType === 'All' ? getAllGrades() : mockSemesterData[reportType]).reduce((sum, g) => sum + g.credits, 0)}
                </p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1 tracking-wider">Rank Percentile</p>
                <p className="text-3xl font-black text-gray-800">Top 5%</p>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 gap-8">
              {reportType === 'All' ? (
                Object.keys(mockSemesterData).map((sem) => (
                  <SemesterCard 
                    key={sem} 
                    title={sem} 
                    grades={mockSemesterData[sem]} 
                    calculateGPA={calculateGPA} 
                  />
                ))
              ) : (
                <SemesterCard 
                  title={reportType} 
                  grades={mockSemesterData[reportType]} 
                  calculateGPA={calculateGPA} 
                />
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[2rem] border border-gray-100 border-dashed p-20 text-center space-y-4">
            <div className="inline-flex p-6 bg-blue-50 text-primary rounded-full animate-pulse">
              <FileSpreadsheet className="w-12 h-12" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Academic Report Viewer</h3>
              <p className="text-sm text-gray-400 max-w-sm mx-auto">
                Please select a semester or consolidated view to generate your professional academic transcript.
              </p>
            </div>
          </div>
        )}

        {/* Honors & Recognitions */}
        <div className="pt-8 border-t border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-6">Honors & Recognitions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-primary p-6 rounded-3xl text-white shadow-xl shadow-primary/20 relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <TrendingUp className="w-5 h-5 opacity-50" />
                </div>
                <p className="text-[10px] font-bold text-white/60 uppercase mb-1 tracking-widest">Dean's List</p>
                <p className="text-lg font-bold">Fall 2025 Recipient</p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-white/20 transition-all"></div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <p className="text-[10px] font-bold text-gray-400 uppercase mb-1 tracking-widest">Global Rank</p>
              <p className="text-xl font-bold text-gray-800">12th <span className="text-gray-400 text-sm font-medium">out of 450</span></p>
              <div className="mt-4 h-1.5 w-full bg-gray-50 rounded-full">
                <div className="h-full w-[95%] bg-success rounded-full"></div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase mb-1 tracking-widest">Degree Progress</p>
                <p className="text-xl font-bold text-gray-800">70% <span className="text-gray-400 text-sm font-medium">Completed</span></p>
              </div>
              <button className="text-[10px] font-bold text-primary text-left hover:underline flex items-center mt-4">
                View Requirements <ChevronRight className="w-3 h-3 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Grades;
