import React from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';

const PhotoResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { employee, photo } = location.state || {};

  if (!employee || !photo) {
    return <Navigate to="/list" replace />;
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl mt-10">
      <button onClick={() => navigate('/list')} className="mb-4 text-blue-500 hover:text-blue-700">&larr; Back to List</button>

      <div className="bg-white p-6 rounded shadow-lg border text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Photo Capture Result</h2>
        
        <div className="mb-6 flex justify-center">
          <img src={photo} alt="Captured Profile" className="rounded-full shadow-md w-48 h-48 object-cover border-4 border-indigo-100" />
        </div>

        <div className="bg-gray-50 p-4 rounded text-left grid grid-cols-2 gap-2 max-w-sm mx-auto shadow-inner text-gray-700">
          <p className="font-semibold text-right pr-4">Name:</p><p>{employee.employee_name}</p>
          <p className="font-semibold text-right pr-4">Salary:</p><p>${employee.employee_salary}</p>
          <p className="font-semibold text-right pr-4">Age:</p><p>{employee.employee_age}</p>
          <p className="font-semibold text-right pr-4">City:</p><p>{employee.city}</p>
        </div>
      </div>
    </div>
  );
};

export default PhotoResultPage;
