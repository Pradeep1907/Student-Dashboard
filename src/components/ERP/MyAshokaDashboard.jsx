import React from 'react';
import MyAshokaNavbar from './MyAshokaNavbar';
import MyAshokaSidebar from './MyAshokaSidebar';
import MyAshokaContent from './MyAshokaContent';
import MyAshokaRightSidebar from './MyAshokaRightSidebar';

const MyAshokaDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* 1. Top Header/Navbar */}
      <MyAshokaNavbar />

      {/* 2. Dashboard Main Layout (3-column) */}
      <div className="max-w-[1600px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* Left Sidebar – Quick Links */}
          <aside className="xl:col-span-3 order-2 xl:order-1">
             <MyAshokaSidebar />
          </aside>

          {/* Center Content Area – Announcements & Events */}
          <main className="xl:col-span-6 order-1 xl:order-2">
             <MyAshokaContent />
          </main>

          {/* Right Sidebar – Student Profile Panel */}
          <aside className="xl:col-span-3 order-3">
             <MyAshokaRightSidebar />
          </aside>

        </div>
      </div>
      
      {/* Portal Footer */}
      <footer className="bg-white border-t border-gray-100 py-10 mt-10">
         <div className="max-w-[1600px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">© 2026 Ashoka University</p>
               <p className="text-[9px] text-gray-300 uppercase font-bold mt-1">Institutional IT Services • Registry Office</p>
            </div>
            <div className="flex items-center space-x-8">
               {['Privacy Policy', 'Terms of Use', 'Security'].map(l => (
                 <a key={l} href="#" className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-[#c8102e] transition-colors">{l}</a>
               ))}
            </div>
         </div>
      </footer>

      {/* Global Portal Styles */}
      <style>{`
        body { background-color: #fcfcfc !important; }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default MyAshokaDashboard;
