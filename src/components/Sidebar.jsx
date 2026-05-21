import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  FileText, 
  LifeBuoy, 
  BookOpen, 
  PlusCircle,
  ChevronRight,
  ChevronDown,
  ClipboardList,
  CheckCircle,
  Layers,
  BarChart3,
  FileCheck,
  MinusCircle,
  FileSignature,
  FilePlus,
  UserPlus,
  Plane,
  Megaphone,
  Briefcase,
  Library,
  LineChart,
  MessageSquare,
  Sparkles,
  ScrollText,
  ShieldCheck,
  Award
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useDashboard } from '../hooks/useDashboard';
import { DashboardToggle } from './ERP/DashboardSwitcher';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const SidebarItem = ({ icon: Icon, label, path, subItems = [] }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const hasSubItems = subItems.length > 0;
  const active = location.pathname === path || subItems.some(sub => location.pathname === sub.path);

  const handleClick = (e) => {
    if (hasSubItems) {
      e.preventDefault();
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="space-y-1">
      <Link
        to={hasSubItems ? '#' : path}
        onClick={handleClick}
        className={cn(
          "flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group",
          active 
            ? "bg-primary text-white shadow-md shadow-primary/20" 
            : "text-gray-600 hover:bg-gray-100 hover:text-primary"
        )}
      >
        <div className="flex items-center">
          <Icon className={cn("w-5 h-5 mr-3", active ? "text-white" : "text-gray-400 group-hover:text-primary")} />
          <span>{label}</span>
        </div>
        {hasSubItems ? (
          isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
        ) : (
          active && <ChevronRight className="w-4 h-4" />
        )}
      </Link>
      
      {hasSubItems && isOpen && (
        <div className="ml-9 space-y-1">
          {subItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={cn(
                "flex items-center px-4 py-2 text-[10px] font-bold rounded-lg transition-all group",
                location.pathname === item.path 
                  ? "bg-primary/10 text-primary" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-primary"
              )}
            >
              {item.icon && <item.icon className={cn("w-3 h-3 mr-2", location.pathname === item.path ? "text-primary" : "text-gray-400 group-hover:text-primary")} />}
              <span className="truncate">{item.label}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const Sidebar = ({ isOpen }) => {
  const { selectedDashboard, setSelectedDashboard } = useDashboard();

  const registrationSubItems = [
    { label: "Course Preregistration", icon: ClipboardList, path: "/registration/prereg" },
    { label: "Course Registration", icon: CheckCircle, path: "/registration/main" },
    { label: "DS Registration", icon: Layers, path: "/registration/ds" },
    { label: "Course wise Registration Report", icon: BarChart3, path: "/registration/report" },
    { label: "TP Registration", icon: FileCheck, path: "/registration/tp" },
    { label: "Drop Course request", icon: MinusCircle, path: "/registration/drop" },
    { label: "Audit Registration Form", icon: FileSignature, path: "/registration/audit" },
    { label: "Create ISM", icon: FilePlus, path: "/registration/create-ism" },
    { label: "Join ISM", icon: UserPlus, path: "/registration/join-ism" },
    { label: "Application for Semester/ Summer Abroad", icon: Plane, path: "/registration/abroad" },
  ];

  const requestSubItems = [
    { label: "Announcement", icon: Megaphone, path: "/requests/announcement" },
    { label: "Manage Internship", icon: Briefcase, path: "/requests/internship" },
  ];

  const courseSubItems = [
    { label: "Course Content", icon: FileText, path: "/courses/content" },
    { label: "View Course Prerequisites", icon: ClipboardList, path: "/courses/prerequisites" },
    { label: "View Course Catalogue", icon: Library, path: "/courses/catalogue" },
    { label: "View Semester Timetable", icon: Calendar, path: "/courses/timetable" },
  ];

  const gradesSubItems = [
    { label: "Academic Tracking View", icon: LineChart, path: "/grades/tracking" },
    { label: "Course Feedback Entry", icon: MessageSquare, path: "/grades/feedback" },
    { label: "Mid Semester Feedback", icon: Sparkles, path: "/grades/mid-sem" },
    { label: "My Course Report and Degree/Diploma Status", icon: ScrollText, path: "/grades/report" },
    { label: "Apply for Pass/ Fail Policy", icon: ShieldCheck, path: "/grades/pass-fail" },
  ];

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 z-20 flex flex-col flex-shrink-0 w-64 h-full pt-20 transition-transform duration-300 bg-white border-r border-gray-200 lg:translate-x-0",
        !isOpen && "-translate-x-full"
      )}
    >
      <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
        <div className="flex-1 px-4 space-y-2 py-4">
          <div className="px-4 mb-8">
             <DashboardToggle selected={selectedDashboard} onChange={setSelectedDashboard} />
          </div>

          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Main Menu</p>
          <SidebarItem icon={LayoutDashboard} label="Dashboard" path="/dashboard" />
          <SidebarItem icon={Calendar} label="Academic Calendar" path="/calendar" />
          <SidebarItem icon={Users} label="Student Interaction" path="/interaction" />
          <SidebarItem 
            icon={FileText} 
            label="Manage Requests" 
            subItems={requestSubItems}
          />
          
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mt-8 mb-4">Academic</p>
          <SidebarItem 
            icon={BookOpen} 
            label="Manage Courses" 
            subItems={courseSubItems}
          />
          <SidebarItem 
            icon={Award} 
            label="Grades and Evaluations" 
            path="/grades" 
            subItems={gradesSubItems}
          />
          <SidebarItem 
            icon={PlusCircle} 
            label="Course Registration" 
            subItems={registrationSubItems}
          />
          <SidebarItem icon={LifeBuoy} label="Student Support Hub" path="/support" />
        </div>
        
        <div className="p-4 mt-auto">
          <Link to="/support" className="block bg-blue-50 rounded-2xl p-4 border border-blue-100 hover:bg-blue-100 transition-colors">
            <p className="text-xs font-bold text-primary mb-1">Need help?</p>
            <p className="text-[10px] text-blue-600 mb-3">Contact IT Support for any technical issues.</p>
            <div className="w-full py-2 bg-primary text-white text-xs text-center font-bold rounded-lg hover:bg-opacity-90 transition-all">
              Get Support
            </div>
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
