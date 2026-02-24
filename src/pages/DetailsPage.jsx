import React, { useRef, useState, useCallback } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Webcam from 'react-webcam';

const DetailsPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const employee = location.state?.employee || { id, employee_name: 'Unknown', employee_salary: '0', employee_age: '0', city: 'Unknown' };
  
  const webcamRef = useRef(null);
  const [showWebcam, setShowWebcam] = useState(false);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    navigate('/photo-result', { state: { employee, photo: imageSrc } });
  }, [webcamRef, navigate, employee]);

  return (
    <div className="container mx-auto p-4 max-w-2xl mt-10">
      <button onClick={() => navigate(-1)} className="mb-4 text-blue-500 hover:text-blue-700">&larr; Back to List</button>
      
      <div className="bg-white p-6 rounded shadow-md border mb-6">
        <h2 className="text-2xl font-bold mb-4 border-b pb-2 text-gray-800">Employee Details</h2>
        <div className="grid grid-cols-2 gap-4 text-lg">
          <p className="text-gray-600"><strong>Name:</strong></p>
          <p className="text-gray-800">{employee.employee_name}</p>
          <p className="text-gray-600"><strong>Salary:</strong></p>
          <p className="text-gray-800">${employee.employee_salary}</p>
          <p className="text-gray-600"><strong>Age:</strong></p>
          <p className="text-gray-800">{employee.employee_age}</p>
          <p className="text-gray-600"><strong>City:</strong></p>
          <p className="text-gray-800">{employee.city}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow-md border flex flex-col items-center">
        {!showWebcam ? (
          <button
            onClick={() => setShowWebcam(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 transition w-full max-w-xs font-semibold"
          >
            Capture Photo
          </button>
        ) : (
          <div className="w-full flex flex-col items-center gap-4">
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="rounded shadow border"
              width={400}
            />
            <div className="flex gap-4">
              <button onClick={capture} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">Take Snapshot</button>
              <button onClick={() => setShowWebcam(false)} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition">Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailsPage;
