import { useDashboard } from '../hooks/useDashboard';
import { Calendar, Sparkles } from 'lucide-react';

const WelcomeBanner = () => {
  const { student, deadlines, courses } = useDashboard();
  const urgentDeadlines = deadlines.filter(d => d.priority === 'Urgent').length;
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="relative overflow-hidden bg-primary rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl shadow-primary/20 group mb-8">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24 blur-2xl group-hover:bg-white/10 transition-all duration-700"></div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center px-4 py-1.5 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-sm border border-white/10">
            <Sparkles className="w-3 h-3 mr-2 text-amber-300" />
            University of Excellence • {student?.semester || 'Fall 2026'}
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">{student?.name.split(' ')[0]}!</span>
          </h1>
          <div className="space-y-1 text-white/70 text-lg font-medium leading-relaxed">
            <p>
              You have <span className="text-white font-bold">{urgentDeadlines} assignments</span> due this week.
            </p>
            <p>
              Your next class <span className="text-white font-bold">"{courses[0]?.courseName}"</span> starts soon.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="hidden lg:block text-right">
            <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">Current Date</p>
            <p className="text-sm font-bold flex items-center justify-end">
              <Calendar className="w-4 h-4 mr-2 opacity-50" />
              {today}
            </p>
          </div>
          <div className="w-px h-12 bg-white/10 hidden lg:block"></div>
          <div className="flex flex-col items-center justify-center p-6 bg-white/10 rounded-3xl backdrop-blur-md border border-white/10 shadow-inner group-hover:scale-105 transition-transform duration-500">
            <p className="text-3xl font-black">92%</p>
            <p className="text-[10px] font-black text-white/50 uppercase tracking-widest mt-1">Attendance</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;
