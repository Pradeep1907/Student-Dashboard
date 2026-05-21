import { Clock, FileText, Globe, GraduationCap, MessageSquare, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const shortcuts = [
  { label: 'Timetable', icon: Clock, color: 'text-primary', bg: 'bg-primary/5', path: '/courses/timetable' },
  { label: 'Content', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50', path: '/courses/content' },
  { label: 'Moodle', icon: Globe, color: 'text-orange-600', bg: 'bg-orange-50', path: '/moodle' },
  { label: 'Grades', icon: GraduationCap, color: 'text-success', bg: 'bg-success/5', path: '/grades' },
  { label: 'Discuss', icon: MessageSquare, color: 'text-pink-600', bg: 'bg-pink-50', path: '/interaction' },
  { label: 'Register', icon: PlusCircle, color: 'text-blue-600', bg: 'bg-blue-50', path: '/registration/main' },
];

const ShortcutCard = () => {
  return (
    <div className="grid grid-cols-3 gap-4 w-full">
      {shortcuts.map((item) => (
        <Link
          key={item.label}
          to={item.path}
          className="p-4 rounded-2xl hover:bg-gray-50 transition-all group flex flex-col items-center justify-center text-center relative overflow-hidden"
        >
          <div className={`p-3 rounded-xl mb-2 ${item.bg} ${item.color} group-hover:scale-110 transition-transform relative z-10 shadow-sm`}>
            <item.icon className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-hover:text-primary transition-colors relative z-10">{item.label}</span>
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/[0.02] transition-colors"></div>
        </Link>
      ))}
    </div>
  );
};

export default ShortcutCard;
