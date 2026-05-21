import { Link } from 'react-router-dom';
import WelcomeBanner from '../WelcomeBanner';
import { AcademicIDCard, AttendanceCard } from '../SummaryCard';
import CourseCard from '../CourseCard';
import ShortcutCard from '../ShortcutCard';
import PerformanceCard from '../PerformanceCard';
import Deadlines from '../Deadlines';
import { useDashboard } from '../../hooks/useDashboard';

const AMSDashboard = () => {
  const { courses } = useDashboard();

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <WelcomeBanner />

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AcademicIDCard />
        <AttendanceCard />
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm md:col-span-2 lg:col-span-1 relative overflow-hidden group">
          <h3 className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-6">Quick Shortcuts</h3>
          <ShortcutCard />
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/[0.02] rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-primary/5 transition-all"></div>
        </div>
      </div>

      {/* Main Grid: Courses & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Courses Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-black text-gray-800 tracking-tight">Active Courses</h2>
              <p className="text-sm text-gray-400 mt-1 uppercase font-bold tracking-tighter">{courses.length} courses this semester</p>
            </div>
            <Link to="/courses/timetable" className="px-5 py-2.5 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-primary hover:text-white transition-all">
              View Schedule
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>

        {/* Side Panels */}
        <div className="space-y-10">
          <PerformanceCard />
          <Deadlines />
        </div>
      </div>
    </div>
  );
};

export default AMSDashboard;
