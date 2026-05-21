import Layout from '../components/Layout';
import { BookOpen, Search, Filter, MoreVertical } from 'lucide-react';

const ManageCourses = () => {
  const courses = [
    { code: 'HIS101', name: 'Indian Civilisations', faculty: 'Dr. Arnab Kumar', type: 'Core', credits: 4 },
    { code: 'MAT202', name: 'Advanced Mathematics', faculty: 'Prof. Sarah Miller', type: 'Core', credits: 4 },
    { code: 'CS301', name: 'Computer Networks', faculty: 'Dr. James Wilson', type: 'Elective', credits: 3 },
    { code: 'FA102', name: 'Art History', faculty: 'Dr. Elena Rossi', type: 'Elective', credits: 2 },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-800">Manage Courses</h1>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search courses..." 
                className="pl-10 pr-4 py-2 bg-white border border-gray-100 rounded-xl text-sm focus:ring-primary w-full md:w-64"
              />
            </div>
            <button className="p-2 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-primary transition-all">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div key={course.code} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-primary/5 text-primary rounded-2xl group-hover:bg-primary group-hover:text-white transition-colors">
                  <BookOpen className="w-6 h-6" />
                </div>
                <button className="text-gray-300 hover:text-gray-600"><MoreVertical className="w-5 h-5" /></button>
              </div>
              <div>
                <span className="text-[10px] font-bold text-primary bg-blue-50 px-2 py-0.5 rounded-md mb-2 inline-block">
                  {course.code}
                </span>
                <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-primary transition-colors">{course.name}</h3>
                <p className="text-sm text-gray-500 font-medium mb-4">{course.faculty}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{course.type}</span>
                  <span className="text-xs font-bold text-gray-800">{course.credits} Credits</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default ManageCourses;
