import { Book, History, Sigma, Network, MapPin, Clock, Calendar, ChevronRight } from 'lucide-react';

const iconMap = {
  History: History,
  Sigma: Sigma,
  Network: Network,
};

const CourseCard = ({ course }) => {
  const Icon = iconMap[course.icon] || Book;

  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group cursor-pointer flex flex-col relative overflow-hidden">
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="p-4 bg-primary/5 text-primary rounded-2xl group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-primary/20">
          <Icon className="w-6 h-6" />
        </div>
        <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
          course.attendance >= 85 ? 'bg-green-50 text-success' : 'bg-amber-50 text-amber-600'
        }`}>
          {course.attendance}% Presence
        </div>
      </div>

      <div className="mb-8 flex-1 relative z-10">
        <h4 className="text-xl font-black text-gray-800 mb-2 group-hover:text-primary transition-colors line-clamp-1">
          {course.courseName}
        </h4>
        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{course.faculty}</p>
        
        <div className="mt-6 space-y-3">
          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
            <span>Course Progress</span>
            <span className="text-primary">{course.progress || 0}%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-1000 group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-blue-400" 
              style={{ width: `${course.progress || 0}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-gray-50 grid grid-cols-2 gap-4 relative z-10">
        <div className="space-y-1">
          <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Next Session</p>
          <div className="flex items-center text-[10px] font-bold text-gray-600">
            <Clock className="w-3 h-3 mr-1.5 text-primary" />
            {course.nextClass.split(',')[1]}
          </div>
        </div>
        <div className="space-y-1 text-right">
          <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Location</p>
          <div className="flex items-center justify-end text-[10px] font-bold text-gray-600">
            <MapPin className="w-3 h-3 mr-1.5 text-danger opacity-50" />
            {course.venue}
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
        <ChevronRight className="w-5 h-5 text-primary" />
      </div>
      
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/[0.01] rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-primary/[0.03] transition-all"></div>
    </div>
  );
};

export default CourseCard;
