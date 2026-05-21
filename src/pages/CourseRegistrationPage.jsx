import { useState } from 'react';
import Layout from '../components/Layout';
import { Search, Book, Clock, Users, Plus, Check, AlertTriangle, Filter } from 'lucide-react';

const CourseRegistrationPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [registeredCourses, setRegisteredCourses] = useState([]);

  const mockCourses = [
    { id: 1, code: 'CS401', name: 'Machine Learning', instructor: 'Dr. Sarah Smith', timing: 'Mon, Wed 10:00 - 11:30', slots: 60, filled: 45, credits: 4 },
    { id: 2, code: 'CS402', name: 'Cloud Computing', instructor: 'Prof. James Wilson', timing: 'Tue, Thu 14:00 - 15:30', slots: 50, filled: 48, credits: 4 },
    { id: 3, code: 'CS405', name: 'Cyber Security', instructor: 'Dr. Alan Turing', timing: 'Mon, Wed 12:00 - 13:30', slots: 40, filled: 12, credits: 3 },
    { id: 4, code: 'MAT301', name: 'Linear Algebra', instructor: 'Prof. Maria Garcia', timing: 'Fri 09:00 - 12:00', slots: 80, filled: 75, credits: 4 },
    { id: 5, code: 'ENG202', name: 'Technical Writing', instructor: 'Ms. Emily Brown', timing: 'Tue, Thu 10:00 - 11:30', slots: 30, filled: 28, credits: 2 },
  ];

  const handleRegister = (course) => {
    if (registeredCourses.find(c => c.id === course.id)) {
      setRegisteredCourses(registeredCourses.filter(c => c.id !== course.id));
    } else {
      setRegisteredCourses([...registeredCourses, course]);
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Academic Registration</h1>
            <p className="text-sm text-gray-500">Fall Semester 2023 • Enrollment Period Active</p>
          </div>
          <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
            <button className="px-6 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20">Active Search</button>
            <button className="px-6 py-2 text-gray-500 hover:text-gray-800 rounded-xl text-sm font-bold transition-colors">My Schedule</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text"
                  placeholder="Search by course name, code, or instructor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm"
                />
              </div>
              <button className="flex items-center px-6 py-3 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </button>
            </div>

            {/* Course Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockCourses.map((course) => {
                const isRegistered = registeredCourses.find(c => c.id === course.id);
                const isFull = course.filled >= course.slots;
                
                return (
                  <div key={course.id} className={`bg-white p-6 rounded-[2rem] border transition-all ${isRegistered ? 'border-primary ring-1 ring-primary/10' : 'border-gray-100'}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-gray-50 rounded-2xl">
                        <Book className="w-6 h-6 text-primary" />
                      </div>
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black ${isFull ? 'bg-red-50 text-red-600' : 'bg-green-50 text-success'}`}>
                        {isFull ? 'FULL' : `${course.slots - course.filled} SLOTS LEFT`}
                      </span>
                    </div>
                    
                    <div className="mb-6">
                      <h3 className="text-lg font-black text-gray-800 leading-tight mb-1">{course.name}</h3>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{course.code} • {course.credits} Credits</p>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-gray-500 text-xs">
                        <Users className="w-4 h-4 mr-2" />
                        {course.instructor}
                      </div>
                      <div className="flex items-center text-gray-500 text-xs">
                        <Clock className="w-4 h-4 mr-2" />
                        {course.timing}
                      </div>
                    </div>

                    <button 
                      onClick={() => handleRegister(course)}
                      disabled={isFull && !isRegistered}
                      className={`w-full py-3 rounded-2xl text-sm font-bold transition-all flex items-center justify-center ${
                        isRegistered 
                        ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                        : isFull 
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-primary text-white hover:shadow-lg hover:shadow-primary/20'
                      }`}
                    >
                      {isRegistered ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Registered
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 mr-2" />
                          Add Course
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            {/* Registration Summary */}
            <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-gray-200 sticky top-24">
              <h3 className="text-xl font-black mb-6">Current Selection</h3>
              
              <div className="space-y-6 mb-8">
                {registeredCourses.length > 0 ? (
                  registeredCourses.map(course => (
                    <div key={course.id} className="flex justify-between items-start border-b border-white/10 pb-4">
                      <div>
                        <p className="text-sm font-bold">{course.name}</p>
                        <p className="text-[10px] text-gray-400">{course.code}</p>
                      </div>
                      <p className="text-xs font-bold text-primary-light">{course.credits} Cr</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Plus className="w-6 h-6 text-gray-500" />
                    </div>
                    <p className="text-xs text-gray-500">No courses added yet.</p>
                  </div>
                )}
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <span>Total Credits</span>
                  <span className="text-white">{registeredCourses.reduce((a, b) => a + b.credits, 0)} / 20</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${(registeredCourses.reduce((a, b) => a + b.credits, 0) / 20) * 100}%` }}
                  />
                </div>
              </div>

              <button className="w-full py-4 bg-primary text-white rounded-2xl text-sm font-black hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                Finalize Registration
              </button>
              
              <div className="mt-6 flex items-start p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                <AlertTriangle className="w-4 h-4 text-amber-500 mr-3 flex-shrink-0" />
                <p className="text-[10px] text-amber-200/80 leading-relaxed">
                  Waitlisted courses will be processed after the registration period ends.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CourseRegistrationPage;
