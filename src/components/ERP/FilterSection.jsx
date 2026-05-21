import React from 'react';

const FilterSection = ({ filters, setFilters, onSearch, onReset }) => {
  return (
    <div className="border border-gray-300 p-4 bg-gray-50 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="flex flex-col">
          <label className="text-xs font-bold text-gray-700 mb-1">Academic Year</label>
          <select 
            value={filters.year}
            onChange={(e) => setFilters({...filters, year: e.target.value})}
            className="border border-gray-400 p-1 text-sm outline-none focus:border-blue-500"
          >
            <option value="2025-26">2025-26</option>
            <option value="2024-25">2024-25</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-xs font-bold text-gray-700 mb-1">Semester</label>
          <select 
            value={filters.semester}
            onChange={(e) => setFilters({...filters, semester: e.target.value})}
            className="border border-gray-400 p-1 text-sm outline-none focus:border-blue-500"
          >
            <option value="Monsoon">Monsoon</option>
            <option value="Spring">Spring</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-xs font-bold text-gray-700 mb-1">Programme</label>
          <select 
            value={filters.programme}
            onChange={(e) => setFilters({...filters, programme: e.target.value})}
            className="border border-gray-400 p-1 text-sm outline-none focus:border-blue-500"
          >
            <option value="UG">UG</option>
            <option value="PG">PG</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-xs font-bold text-gray-700 mb-1">Batch</label>
          <select className="border border-gray-400 p-1 text-sm outline-none focus:border-blue-500">
            <option>2023</option>
            <option>2024</option>
            <option>2025</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-xs font-bold text-gray-700 mb-1">Course</label>
          <select className="border border-gray-400 p-1 text-sm outline-none focus:border-blue-500">
            <option>CS301 - Networks</option>
            <option>MAT202 - Calculus</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-xs font-bold text-gray-700 mb-1">Faculty</label>
          <select className="border border-gray-400 p-1 text-sm outline-none focus:border-blue-500">
            <option>Dr. Arnab Kumar</option>
            <option>Prof. Sarah Miller</option>
          </select>
        </div>
      </div>
      <div className="mt-4 flex justify-end space-x-2">
        <button 
          onClick={onReset}
          className="border border-gray-400 px-4 py-1 text-sm bg-white hover:bg-gray-100"
        >
          Reset
        </button>
        <button 
          onClick={onSearch}
          className="border border-blue-800 px-4 py-1 text-sm bg-blue-700 text-white hover:bg-blue-800"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default FilterSection;
