import React from 'react';

const CourseInfo = ({ info }) => {
  if (!info) return null;

  return (
    <div className="border border-gray-300 bg-white p-4 mb-6">
      <h3 className="text-sm font-bold text-gray-800 border-b border-gray-200 pb-2 mb-4 uppercase tracking-wider">Course Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-8">
        <div className="flex items-center">
          <span className="text-xs font-bold text-gray-500 w-32 shrink-0">Course Code:</span>
          <span className="text-xs font-black text-gray-800 uppercase">{info.code}</span>
        </div>
        <div className="flex items-center">
          <span className="text-xs font-bold text-gray-500 w-32 shrink-0">Course Name:</span>
          <span className="text-xs font-black text-gray-800 uppercase">{info.name}</span>
        </div>
        <div className="flex items-center">
          <span className="text-xs font-bold text-gray-500 w-32 shrink-0">Faculty Name:</span>
          <span className="text-xs font-black text-gray-800 uppercase">{info.faculty}</span>
        </div>
        <div className="flex items-center">
          <span className="text-xs font-bold text-gray-500 w-32 shrink-0">Programme:</span>
          <span className="text-xs font-black text-gray-800 uppercase">{info.programme}</span>
        </div>
        <div className="flex items-center">
          <span className="text-xs font-bold text-gray-500 w-32 shrink-0">Semester:</span>
          <span className="text-xs font-black text-gray-800 uppercase">{info.semester}</span>
        </div>
        <div className="flex items-center">
          <span className="text-xs font-bold text-gray-500 w-32 shrink-0">Credits:</span>
          <span className="text-xs font-black text-gray-800 uppercase">{info.credits}</span>
        </div>
        <div className="flex items-center lg:col-span-2">
          <span className="text-xs font-bold text-gray-500 w-32 shrink-0">Evaluation Status:</span>
          <span className="text-xs font-black text-blue-700 uppercase px-2 py-0.5 bg-blue-50 border border-blue-100">{info.status}</span>
        </div>
      </div>
    </div>
  );
};

export default CourseInfo;
