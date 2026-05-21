import { useState } from 'react';
import AMSDashboard from './AMSDashboard';
import MyAshokaDashboard from './MyAshokaDashboard';

export const DashboardToggle = ({ selected, onChange }) => {
  return (
    <div className="flex border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
      <button
        onClick={() => onChange("AMS")}
        className={`px-6 py-2.5 text-[10px] font-black uppercase tracking-widest transition-colors border-r border-gray-100 ${
          selected === "AMS"
            ? "bg-gray-100 text-primary"
            : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
        }`}
      >
        AMS
      </button>
      <button
        onClick={() => onChange("My Ashoka")}
        className={`px-6 py-2.5 text-[10px] font-black uppercase tracking-widest transition-colors ${
          selected === "My Ashoka"
            ? "bg-gray-100 text-primary"
            : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
        }`}
      >
        My Ashoka
      </button>
    </div>
  );
};

const DashboardSwitcher = () => {
  const [selectedDashboard, setSelectedDashboard] = useState("AMS");

  const renderDashboardContent = () => {
    switch (selectedDashboard) {
      case "AMS":
        return <AMSDashboard />;
      case "My Ashoka":
        return <MyAshokaDashboard />;
      default:
        return <AMSDashboard />;
    }
  };

  return (
    <div className="space-y-10">
      <div className="animate-in fade-in duration-500">
        {renderDashboardContent()}
      </div>
    </div>
  );
};

export default DashboardSwitcher;
