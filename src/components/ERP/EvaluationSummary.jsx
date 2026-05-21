import React from 'react';

const EvaluationSummary = ({ students }) => {
  const total = students.length;
  const submitted = students.filter(s => s.status === 'Submitted').length;
  const pending = total - submitted;
  const average = total > 0 
    ? (students.reduce((acc, s) => acc + s.total, 0) / total).toFixed(2) 
    : 0;

  return (
    <div className="border border-gray-300 bg-gray-50 p-6">
      <h3 className="text-sm font-bold text-gray-800 border-b border-gray-200 pb-2 mb-4 uppercase tracking-wider text-center md:text-left">Evaluation Summary</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="text-center md:text-left">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Students</p>
          <p className="text-xl font-black text-gray-800">{total}</p>
        </div>
        <div className="text-center md:text-left">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Submitted Evaluations</p>
          <p className="text-xl font-black text-green-700">{submitted}</p>
        </div>
        <div className="text-center md:text-left">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Pending Evaluations</p>
          <p className="text-xl font-black text-amber-600">{pending}</p>
        </div>
        <div className="text-center md:text-left">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Average Marks</p>
          <p className="text-xl font-black text-blue-700">{average}</p>
        </div>
      </div>
    </div>
  );
};

export default EvaluationSummary;
