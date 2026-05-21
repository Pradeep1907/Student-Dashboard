import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = () => {
  const location = useLocation();
  const rawPathnames = location.pathname.split('/').filter((x) => x);
  const skipSegments = ['courses', 'requests', 'registration', 'grades'];
  
  // Filter for display
  const displayPathnames = rawPathnames.map((value, index) => ({
    label: value.replace(/-/g, ' '),
    path: `/${rawPathnames.slice(0, index + 1).join('/')}`,
    skip: skipSegments.includes(value)
  })).filter(item => !item.skip);

  if (location.pathname === '/dashboard') return null;

  return (
    <nav className="flex mb-6 text-gray-400" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        <li className="inline-flex items-center">
          <Link to="/dashboard" className="inline-flex items-center text-[10px] font-black uppercase tracking-widest hover:text-primary transition-colors">
            <Home className="w-3 h-3 mr-2" />
            Dashboard
          </Link>
        </li>
        {displayPathnames.map((item, index) => {
          const last = index === displayPathnames.length - 1;

          return (
            <li key={item.path}>
              <div className="flex items-center">
                <ChevronRight className="w-3 h-3 text-gray-300 mx-1" />
                {last ? (
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary truncate max-w-[100px] md:max-w-none">
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.path} className="text-[10px] font-black uppercase tracking-widest hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-secondary selection:bg-primary/10 selection:text-primary">
      <Navbar onMenuClick={toggleSidebar} />
      <Sidebar isOpen={isSidebarOpen} />
      
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-10 bg-gray-900/50 backdrop-blur-sm lg:hidden transition-all duration-300" 
          onClick={toggleSidebar}
        ></div>
      )}

      <main className="p-4 pt-24 lg:ml-64 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumbs />
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
