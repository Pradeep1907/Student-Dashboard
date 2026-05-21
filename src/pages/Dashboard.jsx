import { useState } from 'react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import { useDashboard } from '../hooks/useDashboard';
import { RefreshCw, LayoutDashboard } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import AMSDashboard from '../components/ERP/AMSDashboard';
import MyAshokaDashboard from '../components/ERP/MyAshokaDashboard';

const Dashboard = () => {
  const { refreshData, isLoading, selectedDashboard } = useDashboard();
  const { addToast } = useToast();

  const handleRefresh = async () => {
    await refreshData();
    addToast('Dashboard synchronization complete', 'success');
  };

  // 1. If in My Ashoka mode, render the specialized portal view directly
  if (selectedDashboard === "My Ashoka") {
    return <MyAshokaDashboard />;
  }

  // 2. Otherwise, render the standard AMS view within the main app Layout
  return (
    <Layout>
      <div className="space-y-10 animate-in fade-in duration-500">
        {/* Institutional Global Header for AMS */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-gray-100 pb-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20">
              <LayoutDashboard className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-gray-800 tracking-tight uppercase leading-none">Academic Portal</h1>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-2">Student Administration Management System</p>
            </div>
          </div>
          
          <button 
            onClick={handleRefresh}
            disabled={isLoading}
            className="flex items-center px-6 py-3 bg-white border border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-700 hover:text-primary hover:border-primary/20 shadow-sm transition-all group active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-500 ${isLoading ? 'animate-spin' : ''}`} />
            Sync Data
          </button>
        </div>

        {/* AMS Dashboard Content */}
        <AMSDashboard />

        <Footer />
      </div>
    </Layout>
  );
};

export default Dashboard;
