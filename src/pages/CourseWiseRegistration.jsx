import { useState } from 'react';
import Layout from '../components/Layout';
import { Search, Download, BarChart3, Users, Clock, ArrowUpRight, Filter, MoreHorizontal } from 'lucide-react';

const CourseWiseRegistration = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const mockCourses = [
    { code: 'CS101', name: 'Computer Science Fundamentals', faculty: 'Dr. Sarah Smith', capacity: 100, registered: 85, trend: '+12%' },
    { code: 'MAT202', name: 'Advanced Calculus', faculty: 'Prof. Michael Ross', capacity: 60, registered: 58, trend: '+5%' },
    { code: 'PHY105', name: 'Quantum Physics', faculty: 'Dr. Emily Carter', capacity: 40, registered: 32, trend: '-2%' },
    { code: 'ENG301', name: 'Shakespearean Literature', faculty: 'Ms. Jane Doe', capacity: 30, registered: 28, trend: '0%' },
    { code: 'ECO102', name: 'Macroeconomics', faculty: 'Prof. Maria Garcia', capacity: 120, registered: 110, trend: '+8%' },
    { code: 'BIO201', name: 'Molecular Biology', faculty: 'Dr. Alan Turing', capacity: 50, registered: 45, trend: '+15%' },
  ];

  const filteredCourses = mockCourses.filter(course => 
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Registration Analytics</h1>
            <p className="text-sm text-gray-500 font-medium">Real-time enrollment tracking and capacity metrics.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center px-5 py-2.5 bg-white border border-gray-100 rounded-2xl text-xs font-black text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
              <Download className="w-4 h-4 mr-2" />
              EXPORT CSV
            </button>
            <button className="flex items-center px-5 py-2.5 bg-primary text-white rounded-2xl text-xs font-black hover:shadow-lg hover:shadow-primary/20 transition-all">
              <BarChart3 className="w-4 h-4 mr-2" />
              VIEW INSIGHTS
            </button>
          </div>
        </div>

        {/* Dynamic Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Overall Enrollment', value: '92%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Popular Course', value: 'CS101', icon: ArrowUpRight, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Closing Soon', value: '14 Courses', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center space-x-6 hover:shadow-md transition-shadow">
              <div className={`p-4 ${stat.bg} ${stat.color} rounded-[1.5rem]`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-black text-gray-800">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-primary/20 outline-none transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-primary transition-colors">
                <Filter className="w-5 h-5" />
              </button>
              <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-primary transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">
                  <th className="px-8 py-5">Course Identification</th>
                  <th className="px-8 py-5">Faculty</th>
                  <th className="px-8 py-5">Enrollment Status</th>
                  <th className="px-8 py-5">Growth</th>
                  <th className="px-8 py-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredCourses.map((course) => (
                  <tr key={course.code} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-xs font-black text-gray-500">
                          {course.code.substring(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-black text-gray-800">{course.name}</p>
                          <p className="text-[10px] text-gray-400 font-bold">{course.code}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-xs font-bold text-gray-600">{course.faculty}</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-bold">
                          <span className="text-gray-400">{course.registered} / {course.capacity}</span>
                          <span className={course.registered / course.capacity > 0.9 ? 'text-red-500' : 'text-primary'}>
                            {Math.round((course.registered / course.capacity) * 100)}%
                          </span>
                        </div>
                        <div className="w-32 bg-gray-100 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${
                              (course.registered / course.capacity) > 0.9 ? 'bg-red-500' : 'bg-primary'
                            }`}
                            style={{ width: `${(course.registered / course.capacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`text-[10px] font-black px-2 py-1 rounded-md ${
                        course.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                      }`}>
                        {course.trend}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="text-[10px] font-black text-primary hover:underline underline-offset-4 tracking-widest">
                        DETAILS
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-8 bg-gray-50/50 border-t border-gray-50 flex justify-between items-center">
            <p className="text-xs font-bold text-gray-400 tracking-wide">Showing {filteredCourses.length} courses</p>
            <div className="flex space-x-1">
              {[1, 2, 3].map(n => (
                <button key={n} className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                  n === 1 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-gray-400 hover:bg-gray-100'
                }`}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CourseWiseRegistration;
