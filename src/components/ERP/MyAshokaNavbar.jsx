import React, { useState } from 'react';
import { 
  Home, 
  LifeBuoy, 
  ChevronDown, 
  Search,
  Bell,
  GraduationCap,
  Sparkles,
  Command,
  Layout,
  Globe,
  User,
  Settings,
  LogOut
} from 'lucide-react';
import { useDashboard } from '../../hooks/useDashboard';

const NavDropdown = ({ label, items }) => (
  <div className="relative group h-full flex items-center">
    <button className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-gray-500 hover:text-primary hover:bg-primary/5 transition-all duration-300">
      <span className="text-[11px] font-black uppercase tracking-widest">{label}</span>
      <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
    </button>
    
    <div className="absolute top-[calc(100%+8px)] left-0 w-80 bg-white border border-gray-100 shadow-2xl rounded-[1.5rem] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 p-2 translate-y-2 group-hover:translate-y-0">
      <div className="max-h-[70vh] overflow-y-auto custom-scrollbar space-y-1">
        {items.map((item, i) => (
          <React.Fragment key={i}>
            {item.divider && <div className="h-px bg-gray-50 my-2 mx-4" />}
            <a 
              href="#" 
              className="flex items-center px-4 py-3 rounded-xl text-[11px] font-bold text-gray-500 hover:bg-primary hover:text-white transition-all group/item"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3 group-hover/item:bg-white transition-colors" />
              {item.label}
            </a>
          </React.Fragment>
        ))}
      </div>
    </div>
  </div>
);

const MyAshokaNavbar = () => {
  const { student, notifications, setSelectedDashboard } = useDashboard();
  const unreadCount = notifications.filter(n => !n.read).length;

  const myAshokaItems = [
    { label: 'Campus' },
    { label: 'Update Profile' },
    { label: 'Place Order' },
    { label: 'Date Wise Space Booking Report' },
    { label: 'Upload Originals' },
    { label: 'Space Wise Booking Report' },
    { label: 'Roommate Preference Form' },
    { label: 'Information and Documents' },
    { label: 'Manage Subscription to Events', divider: true },
    { label: 'In/Out Exit Clearance Request' },
    { label: 'Anti Ragging Committee Elections' },
    { label: 'CDO Clearance and Alumni Registration Form' },
    { label: 'Sports Result Submission' },
    { label: 'My Teams & Tournaments' },
    { label: 'Request Locker' }
  ];

  const financeItems = [
    { label: 'Payment' },
    { label: 'Loan Options' },
    { label: 'My Dining Transactions' }
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 h-20">
      <div className="max-w-[1600px] mx-auto px-8 h-full flex items-center justify-between">
        
        {/* University Branding */}
        <div className="flex items-center space-x-10">
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => setSelectedDashboard("AMS")}
          >
            <div className="bg-primary p-2.5 rounded-[1rem] shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
               <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-black text-gray-800 tracking-tighter uppercase leading-none">Ashoka</h1>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.3em] mt-1">University</p>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="hidden lg:flex items-center space-x-2 h-full">
            {['Calendar', 'Admission', 'SIS'].map((item) => (
              <button key={item} className="px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-primary hover:bg-primary/5 transition-all">
                {item}
              </button>
            ))}
            <button onClick={() => setSelectedDashboard("AMS")} className="px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-primary hover:bg-primary/5 transition-all">
               AMS
            </button>
            <div className="h-6 w-px bg-gray-100 mx-2" />
            <NavDropdown label="My Ashoka" items={myAshokaItems} />
            <NavDropdown label="Finance" items={financeItems} />
            <button className="px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-primary hover:bg-primary/5 transition-all">
               Student Govt.
            </button>
            <button className="px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-primary hover:bg-primary/5 transition-all">
               eLibrary
            </button>
          </div>
        </div>

        {/* Action Center */}
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center relative group">
            <Search className="w-4 h-4 absolute left-4 text-gray-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Portal Search..."
              className="bg-gray-50 border-0 rounded-2xl py-3 pl-12 pr-4 text-xs font-bold focus:ring-4 focus:ring-primary/5 focus:bg-white transition-all w-48 xl:w-64 outline-none"
            />
          </div>

          <div className="flex items-center space-x-2">
            <button className="p-3 bg-gray-50 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-2xl transition-all relative group">
              <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {unreadCount > 0 && (
                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-primary rounded-full ring-2 ring-white animate-pulse" />
              )}
            </button>
            
            <button className="hidden sm:flex items-center space-x-2 p-3 bg-gray-50 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-2xl transition-all group">
              <LifeBuoy className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-widest">Support</span>
            </button>
          </div>

          {/* Student Dossier */}
          <div className="flex items-center pl-6 border-l border-gray-100">
            <div className="text-right mr-4 hidden xl:block">
              <p className="text-sm font-black text-gray-800 uppercase tracking-tighter leading-none">{student?.name}</p>
              <p className="text-[9px] font-black text-primary uppercase tracking-widest mt-1 opacity-70">{student?.id}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl border-2 border-gray-100 p-0.5 group-hover:border-primary transition-all duration-500 overflow-hidden shadow-sm">
                <img src={student?.avatar} className="w-full h-full rounded-[0.9rem] object-cover" alt="Profile" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default MyAshokaNavbar;
