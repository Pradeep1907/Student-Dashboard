import { useState, useMemo } from 'react';
import Layout from '../components/Layout';
import { 
  Calendar, 
  Search, 
  RotateCcw, 
  ArrowUp, 
  ArrowDown, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle,
  Clock,
  MapPin,
  User,
  GraduationCap,
  Save,
  Send,
  X,
  Plus
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

// --- Mock Initial Data ---
const DUMMY_COURSES = [
  { id: 101, code: 'CS101', name: 'Intro to Programming', faculty: 'Dr. Alan Turing', day: 'Monday', start: '09:00 AM', end: '10:30 AM', room: 'L-201', section: 'A', priority: 'High' },
  { id: 102, code: 'MAT202', name: 'Advanced Calculus', faculty: 'Prof. Gauss', day: 'Tuesday', start: '11:00 AM', end: '12:30 PM', room: 'M-105', section: 'B', priority: 'Medium' },
  { id: 103, code: 'BIO-1002', name: 'Microbiology Lab', faculty: 'Dr. Anita Rao', day: 'Wednesday', start: '02:00 PM', end: '04:00 PM', room: 'B-Lab-1', section: 'C', priority: 'High' },
  { id: 104, code: 'ECO-301', name: 'Macroeconomics', faculty: 'Dr. Adam Smith', day: 'Thursday', start: '10:00 AM', end: '11:30 AM', room: 'E-302', section: 'A', priority: 'Low' },
  { id: 105, code: 'PSY-101', name: 'Social Psychology', faculty: 'Dr. Freud', day: 'Friday', start: '01:00 PM', end: '02:30 PM', room: 'P-101', section: 'D', priority: 'Medium' },
];

const Timetable = () => {
  const { addToast } = useToast();
  
  // Filter States
  const [filters, setFilters] = useState({
    year: '2025-26',
    semester: 'Spring',
    programme: 'UG',
    batch: '2023',
    type: 'Core',
    section: 'All'
  });

  // Preference State
  const [preferences, setPreferences] = useState(DUMMY_COURSES.map((c, i) => ({ ...c, prefNo: i + 1 })));

  // --- Handlers ---
  const handleSearch = () => {
    addToast('Searching for available courses...', 'info');
  };

  const handleReset = () => {
    setFilters({
      year: '2025-26',
      semester: 'Spring',
      programme: 'UG',
      batch: '2023',
      type: 'Core',
      section: 'All'
    });
    addToast('Filters reset to default', 'info');
  };

  const movePreferenceUp = (index) => {
    if (index === 0) return;
    const newPrefs = [...preferences];
    [newPrefs[index], newPrefs[index - 1]] = [newPrefs[index - 1], newPrefs[index]];
    // Update Pref Numbers
    const updated = newPrefs.map((p, i) => ({ ...p, prefNo: i + 1 }));
    setPreferences(updated);
    addToast('Priority increased', 'success');
  };

  const movePreferenceDown = (index) => {
    if (index === preferences.length - 1) return;
    const newPrefs = [...preferences];
    [newPrefs[index], newPrefs[index + 1]] = [newPrefs[index + 1], newPrefs[index]];
    const updated = newPrefs.map((p, i) => ({ ...p, prefNo: i + 1 }));
    setPreferences(updated);
    addToast('Priority decreased', 'info');
  };

  const deletePreference = (id) => {
    if (window.confirm('Are you sure you want to remove this course from your preferences?')) {
      const filtered = preferences.filter(p => p.id !== id);
      const updated = filtered.map((p, i) => ({ ...p, prefNo: i + 1 }));
      setPreferences(updated);
      addToast('Course removed from list', 'warning');
    }
  };

  const savePreference = () => {
    addToast('Preferences saved as draft', 'success');
  };

  const submitPreference = () => {
    if (preferences.length === 0) {
      addToast('Cannot submit empty preference list!', 'error');
      return;
    }
    if (window.confirm('Finalize and submit your timetable preferences?')) {
      addToast('Timetable preferences submitted successfully!', 'success');
    }
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-700 pb-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b-2 border-primary/10">
          <div className="space-y-2">
            <div className="inline-flex items-center px-3 py-1 bg-primary/5 text-primary rounded-lg text-[10px] font-black uppercase tracking-widest border border-primary/10">
              <Calendar className="w-3.5 h-3.5 mr-2" />
              Academic Scheduling
            </div>
            <h1 className="text-4xl font-black text-gray-800 tracking-tight">Time Table Preference</h1>
            <p className="text-sm font-medium text-gray-500">
              Configure and prioritize your preferred course timings for the upcoming semester.
            </p>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/40 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Academic Year</label>
              <select 
                value={filters.year}
                onChange={(e) => setFilters({...filters, year: e.target.value})}
                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold text-gray-700 focus:bg-white focus:border-primary transition-all outline-none"
              >
                <option>2025-26</option>
                <option>2024-25</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Semester</label>
              <select 
                value={filters.semester}
                onChange={(e) => setFilters({...filters, semester: e.target.value})}
                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold text-gray-700 focus:bg-white focus:border-primary transition-all outline-none"
              >
                <option>Monsoon</option>
                <option>Spring</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Programme</label>
              <select 
                value={filters.programme}
                onChange={(e) => setFilters({...filters, programme: e.target.value})}
                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold text-gray-700 focus:bg-white focus:border-primary transition-all outline-none"
              >
                <option>UG</option>
                <option>PG</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Batch</label>
              <select className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold text-gray-700 focus:bg-white focus:border-primary transition-all outline-none">
                <option>2023</option>
                <option>2024</option>
                <option>2025</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Course Type</label>
              <select className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold text-gray-700 focus:bg-white focus:border-primary transition-all outline-none">
                <option>Core</option>
                <option>Elective</option>
                <option>Foundation</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Section</label>
              <select className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold text-gray-700 focus:bg-white focus:border-primary transition-all outline-none">
                <option>All</option>
                <option>A</option>
                <option>B</option>
                <option>C</option>
              </select>
            </div>
          </div>
          
          <div className="flex items-center justify-end space-x-4 border-t border-gray-50 pt-6">
            <button 
              onClick={handleReset}
              className="flex items-center px-6 py-3.5 bg-white border-2 border-gray-200 text-gray-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-danger hover:text-danger transition-all active:scale-95"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Filters
            </button>
            <button 
              onClick={handleSearch}
              className="flex items-center px-10 py-3.5 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:shadow-2xl hover:scale-[1.02] transition-all active:scale-95"
            >
              <Search className="w-4 h-4 mr-2" />
              Search Courses
            </button>
          </div>
        </div>

        {/* Main Data Table */}
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden">
          <div className="px-10 py-6 border-b border-gray-50 bg-gray-50/30 flex justify-between items-center">
            <h3 className="font-black text-gray-800 uppercase text-[10px] tracking-widest">Active Preferences</h3>
            <span className="px-3 py-1 bg-primary/5 text-primary rounded-lg text-[10px] font-black uppercase tracking-widest border border-primary/10">
              {preferences.length} Selected
            </span>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="bg-white sticky top-0 z-10">
                <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                  <th className="px-8 py-5">Pref No.</th>
                  <th className="px-8 py-5">Course Code</th>
                  <th className="px-8 py-5">Course Name</th>
                  <th className="px-8 py-5">Faculty</th>
                  <th className="px-8 py-5">Day & Time</th>
                  <th className="px-8 py-5">Room</th>
                  <th className="px-8 py-5 text-center">Section</th>
                  <th className="px-8 py-5 text-center">Priority</th>
                  <th className="px-8 py-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {preferences.length > 0 ? (
                  preferences.map((course, index) => (
                    <tr key={course.id} className="hover:bg-primary/[0.01] transition-colors group">
                      <td className="px-8 py-6">
                        <span className="w-8 h-8 flex items-center justify-center bg-gray-100 text-gray-400 rounded-lg text-xs font-black group-hover:bg-primary group-hover:text-white transition-all">
                          {course.prefNo}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-[11px] font-black text-primary bg-primary/5 px-2.5 py-1.5 rounded-lg border border-primary/10">
                          {course.code}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm font-black text-gray-800 group-hover:text-primary transition-colors line-clamp-1">{course.name}</p>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center text-xs font-bold text-gray-500">
                          <User className="w-3.5 h-3.5 mr-2 text-gray-300" />
                          {course.faculty}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="space-y-1">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-tight">{course.day}</p>
                          <div className="flex items-center text-[10px] font-bold text-gray-700">
                            <Clock className="w-3 h-3 mr-1.5 text-primary opacity-50" />
                            {course.start} - {course.end}
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center text-xs font-bold text-danger">
                          <MapPin className="w-3.5 h-3.5 mr-2 opacity-50" />
                          {course.room}
                        </div>
                      </td>
                      <td className="px-8 py-6 text-center text-xs font-black text-gray-400">{course.section}</td>
                      <td className="px-8 py-6 text-center">
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${
                          course.priority === 'High' ? 'bg-red-50 text-danger' : 
                          course.priority === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-gray-100 text-gray-400'
                        }`}>
                          {course.priority}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center justify-end space-x-2">
                          <div className="flex flex-col space-y-1">
                            <button onClick={() => movePreferenceUp(index)} className="p-1 text-gray-400 hover:text-primary transition-colors disabled:opacity-20" disabled={index === 0} title="Move Up"><ArrowUp className="w-3.5 h-3.5" /></button>
                            <button onClick={() => movePreferenceDown(index)} className="p-1 text-gray-400 hover:text-primary transition-colors disabled:opacity-20" disabled={index === preferences.length - 1} title="Move Down"><ArrowDown className="w-3.5 h-3.5" /></button>
                          </div>
                          <div className="w-px h-6 bg-gray-100 mx-1"></div>
                          <button className="p-2.5 text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm" title="Edit"><Edit3 className="w-4 h-4" /></button>
                          <button onClick={() => deletePreference(course.id)} className="p-2.5 text-danger bg-red-50 rounded-xl hover:bg-danger hover:text-white transition-all shadow-sm" title="Delete"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="px-8 py-20 text-center">
                       <div className="inline-flex p-6 bg-gray-50 rounded-full text-gray-200 mb-4 animate-pulse">
                         <Calendar className="w-12 h-12" />
                       </div>
                       <p className="text-sm font-bold text-gray-400">No course preferences selected yet.</p>
                       <button className="mt-4 text-xs font-black text-primary uppercase tracking-widest hover:underline flex items-center mx-auto">
                         <Plus className="w-4 h-4 mr-1" /> Browse Catalogue
                       </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Preferences Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/40">
              <h3 className="text-xl font-black text-gray-800 mb-8 flex items-center">
                <CheckCircle2 className="w-6 h-6 mr-3 text-success" />
                Selected Priorities
              </h3>
              <div className="space-y-4">
                 {preferences.map((p, i) => (
                   <div key={p.id} className="flex items-center p-4 bg-gray-50 rounded-2xl border border-gray-100 group">
                      <div className="w-8 h-8 bg-white border border-gray-100 text-primary font-black text-[10px] rounded-lg flex items-center justify-center mr-4 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-gray-700">{p.name}</p>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{p.code} • {p.faculty}</p>
                      </div>
                      <div className="flex items-center space-x-2 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-white px-3 py-1.5 rounded-lg border border-gray-100">
                        <Clock className="w-3 h-3 text-primary opacity-50" />
                        {p.day}, {p.start}
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-8">
              <div className="bg-primary p-10 rounded-[2.5rem] text-white shadow-2xl shadow-primary/20 relative overflow-hidden group">
                 <div className="relative z-10 space-y-6">
                    <div className="p-3 bg-white/20 rounded-2xl w-fit">
                       <Send className="w-6 h-6" />
                    </div>
                    <div>
                       <h4 className="text-xl font-black tracking-tight">Final Submission</h4>
                       <p className="text-xs text-white/60 mt-2 leading-relaxed">
                         Review your course priorities carefully. Once submitted, changes may require academic approval.
                       </p>
                    </div>
                    <div className="space-y-4 pt-4">
                       <button onClick={submitPreference} className="w-full py-4 bg-white text-primary rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] active:scale-95 transition-all">
                         Final Submit
                       </button>
                       <div className="flex gap-4">
                          <button onClick={savePreference} className="flex-1 py-3 bg-white/10 border border-white/20 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-white/20 transition-all flex items-center justify-center">
                            <Save className="w-3.5 h-3.5 mr-2" /> Save Draft
                          </button>
                          <button className="flex-1 py-3 bg-white/10 border border-white/20 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-red-500/20 transition-all flex items-center justify-center">
                            <X className="w-3.5 h-3.5 mr-2" /> Cancel
                          </button>
                       </div>
                    </div>
                 </div>
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/10 transition-all"></div>
              </div>

              <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100 space-y-4">
                 <div className="flex items-center text-amber-600 space-x-2">
                    <AlertTriangle className="w-5 h-5" />
                    <h5 className="text-[10px] font-black uppercase tracking-widest">Submission Notice</h5>
                 </div>
                 <p className="text-xs text-amber-800 leading-relaxed font-medium">
                    The registration window for Spring 2026 closes in <strong>4 days</strong>. Ensure all preferences are ranked correctly to maximize your enrollment chances.
                 </p>
              </div>
           </div>
        </div>
      </div>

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

export default Timetable;
