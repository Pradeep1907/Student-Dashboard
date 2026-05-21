import Layout from '../components/Layout';
import { ClipboardCheck, Sparkles, LayoutGrid, ListTodo, ChevronRight, AlertCircle } from 'lucide-react';

const MidSemesterFeedback = () => {
  const midSemCourses = [
    { name: 'Computer Networks', code: 'CS301', status: 'Pending', deadline: 'May 20, 2026' },
    { name: 'Advanced Mathematics', code: 'MAT202', status: 'Completed', deadline: 'May 20, 2026' },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight flex items-center">
              <Sparkles className="w-8 h-8 mr-3 text-amber-500" />
              Mid Semester Feedback
            </h1>
            <p className="text-sm text-gray-500">Provide early feedback to help adjust the course delivery.</p>
          </div>
          <div className="px-6 py-2 bg-amber-50 text-amber-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-amber-100">
            Current Window: May 15 - May 25
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
              <div className="w-16 h-16 bg-primary/5 text-primary rounded-[2rem] flex items-center justify-center">
                <LayoutGrid className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Quick Survey</h3>
                <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                  Participate in the general academic survey regarding campus facilities and overall semester experience.
                </p>
              </div>
              <button className="px-8 py-3 bg-primary text-white rounded-2xl text-xs font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
                Start Survey
              </button>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-primary/10 transition-all"></div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
              <div className="w-16 h-16 bg-success/5 text-success rounded-[2rem] flex items-center justify-center">
                <ListTodo className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Learning Goals</h3>
                <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                  Reflect on your personal learning goals for this semester and share progress with your mentors.
                </p>
              </div>
              <button className="px-8 py-3 bg-success text-white rounded-2xl text-xs font-bold shadow-lg shadow-success/20 hover:scale-105 transition-all">
                Update Goals
              </button>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-success/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-success/10 transition-all"></div>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
            <h3 className="font-bold text-gray-800">Course-wise Mid-Sem Feedback</h3>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{midSemCourses.length} Courses Total</span>
          </div>
          <div className="p-4 space-y-3">
            {midSemCourses.map((course, i) => (
              <div key={i} className="flex items-center justify-between p-6 hover:bg-gray-50 rounded-[2rem] transition-all group">
                <div className="flex items-center space-x-6">
                  <div className={`p-4 rounded-2xl ${course.status === 'Completed' ? 'bg-green-50 text-success' : 'bg-amber-50 text-amber-500'} group-hover:scale-110 transition-transform`}>
                    <ClipboardCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{course.name}</h4>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">{course.code} • Deadline: {course.deadline}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                    course.status === 'Completed' ? 'bg-green-50 text-success' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {course.status}
                  </span>
                  {course.status !== 'Completed' && (
                    <button className="text-xs font-black text-primary hover:underline flex items-center">
                      Give Feedback <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-danger/5 p-8 rounded-[2.5rem] border border-danger/10 flex items-start space-x-6">
          <div className="p-3 bg-danger text-white rounded-2xl shadow-lg shadow-danger/20">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-black text-danger text-sm uppercase tracking-widest mb-1">Missed Feedbacks</h4>
            <p className="text-xs text-danger/70 leading-relaxed">
              Failing to provide mid-semester feedback may restrict your access to certain digital resources and the library management system. Please complete the pending tasks before the deadline.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MidSemesterFeedback;
