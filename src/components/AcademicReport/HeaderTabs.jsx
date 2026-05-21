import React from 'react';

const HeaderTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'report', label: 'Course Report' },
    { id: 'requirements', label: 'View Degree Credential Requirements' }
  ];

  return (
    <div className="flex border-b border-gray-300 mb-4 bg-gray-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-8 py-3 text-xs font-black uppercase tracking-widest transition-all ${
            activeTab === tab.id
              ? 'bg-white border-t border-x border-gray-300 -mb-[1px] text-gray-800'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default HeaderTabs;
