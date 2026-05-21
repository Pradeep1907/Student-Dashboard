import { useState } from 'react';
import { Bell, Search, User, Settings, LogOut, Menu, Check, Trash2 } from 'lucide-react';
import { useDashboard } from '../hooks/useDashboard';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const Navbar = ({ onMenuClick }) => {
  const { student, notifications, markNotificationAsRead, clearNotifications } = useDashboard();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem('isAuthenticated');
    addToast('Logged out successfully. See you soon!', 'info');
    navigate('/login');
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="bg-white border-b border-gray-200 fixed w-full z-30 top-0">
      <div className="px-4 py-3 lg:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-start">
            <button
              onClick={onMenuClick}
              className="p-2 text-gray-600 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center ml-2 md:mr-24">
              <div className="bg-primary p-1.5 rounded-lg mr-3">
                <div className="w-6 h-6 border-2 border-white rounded-full flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">U</span>
                </div>
              </div>
              <span className="self-center text-xl font-bold sm:text-2xl whitespace-nowrap text-primary">
                UniDash
              </span>
            </div>
            
            <div className="hidden lg:flex items-center ml-10 space-x-8">
              <a href="#" className="text-primary font-semibold border-b-2 border-primary pb-1">Dashboard</a>
              <a href="#" className="text-gray-500 hover:text-primary transition-colors">IT Support</a>
            </div>
          </div>

          <div className="flex items-center space-x-3 lg:space-x-6">
            <div className="hidden md:block relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-64 pl-10 p-2"
                placeholder="Search courses, faculty..."
              />
            </div>

            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 relative group transition-all"
              >
                <Bell className="w-6 h-6 group-hover:scale-110 transition-transform" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] text-white font-black animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-[22rem] bg-white border border-gray-100 rounded-[2rem] shadow-2xl py-2 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                  <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                    <span className="font-black text-gray-800 uppercase text-[10px] tracking-widest">Notifications</span>
                    <div className="flex items-center space-x-4">
                      <button 
                        onClick={() => {
                          notifications.forEach(n => markNotificationAsRead(n.id));
                          addToast('All notifications marked as read', 'success');
                        }}
                        className="text-[10px] text-primary font-black uppercase hover:underline flex items-center"
                      >
                        <Check className="w-3 h-3 mr-1" /> Mark all
                      </button>
                      <button 
                        onClick={() => {
                          clearNotifications();
                          addToast('Notifications cleared', 'info');
                        }}
                        className="text-[10px] text-danger font-black uppercase hover:underline flex items-center"
                      >
                        <Trash2 className="w-3 h-3 mr-1" /> Clear
                      </button>
                    </div>
                  </div>
                  <div className="max-h-[28rem] overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((n) => (
                        <div 
                          key={n.id} 
                          onClick={() => markNotificationAsRead(n.id)}
                          className={`px-6 py-4 hover:bg-gray-50 border-b border-gray-50 last:border-0 cursor-pointer transition-colors relative group ${!n.read ? 'bg-primary/[0.02]' : ''}`}
                        >
                          {!n.read && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-full"></div>}
                          <p className={`text-sm ${!n.read ? 'font-bold text-gray-800' : 'text-gray-500'}`}>{n.message}</p>
                          <div className="flex items-center mt-2 space-x-3">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{n.time}</span>
                            <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${
                              n.type === 'warning' ? 'bg-amber-50 text-amber-500' : 
                              n.type === 'success' ? 'bg-green-50 text-green-500' : 'bg-blue-50 text-primary'
                            }`}>
                              {n.type}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="px-6 py-12 text-center">
                        <div className="inline-flex p-4 bg-gray-50 rounded-full text-gray-300 mb-4">
                          <Bell className="w-8 h-8" />
                        </div>
                        <p className="text-sm font-bold text-gray-400">All caught up!</p>
                        <p className="text-xs text-gray-300">No new notifications for now.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center space-x-3 focus:outline-none"
              >
                <div className="hidden lg:block text-right">
                  <p className="text-sm font-bold text-gray-800">{student.name}</p>
                  <p className="text-xs text-gray-500">{student.id}</p>
                </div>
                <img
                  className="w-10 h-10 rounded-full border-2 border-gray-100"
                  src={student.avatar}
                  alt="user photo"
                />
              </button>

              {showProfile && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50">
                  <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    <User className="w-4 h-4 mr-3" /> Profile
                  </a>
                  <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    <Settings className="w-4 h-4 mr-3" /> Settings
                  </a>
                  <hr className="my-1 border-gray-100" />
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center px-4 py-2 text-sm text-danger hover:bg-gray-50"
                  >
                    <LogOut className="w-4 h-4 mr-3" /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
