import { CheckCircle2, AlertCircle, TrendingUp, UserCheck, Activity } from 'lucide-react';
import { useDashboard } from '../hooks/useDashboard';

export const AcademicIDCard = () => {
  const { student } = useDashboard();
  
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between h-full relative overflow-hidden group">
      <div className="relative z-10">
        <h3 className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-6">Student Identity</h3>
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-primary/5 text-primary rounded-2xl flex items-center justify-center">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-lg font-black text-gray-800 tracking-tight">{student?.id}</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{student?.major}</p>
          </div>
        </div>
      </div>
      <div className="relative z-10 flex items-center justify-between">
        {student?.verified ? (
          <div className="flex items-center text-success bg-green-50 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest">
            <CheckCircle2 className="w-3.5 h-3.5 mr-2" />
            Verified Profile
          </div>
        ) : (
          <div className="flex items-center text-danger bg-red-50 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest">
            <AlertCircle className="w-3.5 h-3.5 mr-2" />
            Pending Verification
          </div>
        )}
        <span className="text-[10px] font-bold text-gray-400">{student?.year}</span>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/[0.02] rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-primary/5 transition-all"></div>
    </div>
  );
};

export const AttendanceCard = () => {
  const { attendance } = useDashboard();
  
  const getStatusColor = (val) => {
    if (val >= 85) return 'bg-success';
    if (val >= 75) return 'bg-amber-400';
    return 'bg-danger';
  };

  const getTextColor = (val) => {
    if (val >= 85) return 'text-success';
    if (val >= 75) return 'text-amber-600';
    return 'text-danger';
  };
  
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm h-full relative overflow-hidden group">
      <div className="flex justify-between items-start mb-6 relative z-10">
        <h3 className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Global Attendance</h3>
        <div className="p-2 bg-gray-50 text-gray-400 rounded-xl">
          <Activity className="w-4 h-4" />
        </div>
      </div>
      
      <div className="relative z-10 mb-6">
        <div className="flex items-baseline space-x-2">
          <span className={`text-4xl font-black ${getTextColor(attendance?.overall)}`}>{attendance?.overall}%</span>
          <span className="text-xs font-bold text-gray-400">Total</span>
        </div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Required: {attendance?.threshold}%</p>
      </div>
      
      <div className="relative z-10 space-y-3">
        <div className="w-full bg-gray-50 rounded-full h-3 overflow-hidden border border-gray-100">
          <div 
            className={`${getStatusColor(attendance?.overall)} h-full rounded-full transition-all duration-1000 ease-out`}
            style={{ width: `${attendance?.overall}%` }}
          ></div>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
            <TrendingUp className={`w-3 h-3 mr-1 ${getTextColor(attendance?.overall)}`} />
            Above Average
          </div>
          <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline transition-all">
            Details
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-success/[0.02] rounded-full -ml-16 -mb-16 blur-2xl group-hover:bg-success/5 transition-all"></div>
    </div>
  );
};
