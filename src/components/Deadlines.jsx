import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDashboard } from '../hooks/useDashboard';

const Deadlines = () => {
  const { deadlines } = useDashboard();

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-gray-800 font-bold">Upcoming Deadlines</h3>
        <Link to="/calendar" className="text-xs text-primary font-bold hover:underline">View all</Link>
      </div>

      <div className="space-y-4">
        {deadlines.map((item) => (
          <div key={item.id} className="flex items-center group cursor-pointer">
            <div className="flex flex-col items-center justify-center min-w-[50px] py-2 bg-gray-50 rounded-xl mr-4 group-hover:bg-primary/5 transition-colors">
              <span className="text-[10px] font-bold text-gray-400 uppercase">{item.date.split(' ')[0]}</span>
              <span className="text-lg font-bold text-gray-800">{item.date.split(' ')[1].replace(',', '')}</span>
            </div>
            
            <div className="flex-1">
              <h4 className="text-sm font-bold text-gray-800 group-hover:text-primary transition-colors">{item.title}</h4>
              <p className="text-xs text-gray-500">{item.course}</p>
            </div>
            
            <div className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
              item.priority === 'Urgent' ? 'bg-red-50 text-danger' : 'bg-orange-50 text-orange-600'
            }`}>
              {item.priority}
            </div>
            
            <ChevronRight className="w-4 h-4 ml-2 text-gray-300 group-hover:text-primary transition-colors" />
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-primary/5 rounded-2xl border border-primary/10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-primary">eLibrary Access</p>
            <p className="text-[10px] text-gray-500">Access journals, articles & books</p>
          </div>
          <button className="px-3 py-1.5 bg-primary text-white text-[10px] font-bold rounded-lg hover:bg-opacity-90 transition-all">
            Open Library
          </button>
        </div>
      </div>
    </div>
  );
};

export default Deadlines;
