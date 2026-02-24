import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const dummyData = [
  { id: 1, employee_name: 'Tiger Nixon', employee_salary: '320800', employee_age: '61', city: 'New York' },
  { id: 2, employee_name: 'Garrett Winters', employee_salary: '170750', employee_age: '63', city: 'London' },
  { id: 3, employee_name: 'Aman Chandravanshi', employee_salary: '100000', employee_age: '21', city: 'Delhi' },
  { id: 4, employee_name: 'Cedric Kelly', employee_salary: '433060', employee_age: '22', city: 'Edinburgh' },
  { id: 5, employee_name: 'Airi Satou', employee_salary: '162700', employee_age: '33', city: 'Tokyo' },
];

const ListPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://backend.jotish.in/backend_dev/gettabledata.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: "test", password: "123456" })
        });
        
        const result = await response.json();
        
        if (result && result.TABLE_DATA && result.TABLE_DATA.data && result.TABLE_DATA.data.length > 0) {
          // Transform array of arrays into array of objects
          const transformedData = result.TABLE_DATA.data.map((item, index) => ({
            id: index + 1,
            employee_name: item[0],
            employee_salary: item[5].replace(/[^0-9.-]+/g,""), // Remove $ and commas
            employee_age: 'Unknown', // Age is not in the array
            city: item[2]
          }));
          setData(transformedData);
        } else {
          toast.error('The API has not provided any data. Showing dummy data.');
          setData(dummyData);
        }
      } catch (error) {
        toast.error('Failed to fetch from API. Showing dummy data.');
        setData(dummyData);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('auth');
    navigate('/login');
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">Employee List</h1>
        <div className="space-x-4">
          <button onClick={() => navigate('/charts')} className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 transition">Charts</button>
          <button onClick={() => navigate('/map')} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">Map</button>
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition">Logout</button>
        </div>
      </div>
      
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {data.map((item) => (
            <li
              key={item.id}
              onClick={() => navigate(`/details/${item.id}`, { state: { employee: item } })}
              className="p-4 hover:bg-gray-50 cursor-pointer transition flex justify-between items-center"
            >
              <div>
                <p className="text-lg font-semibold text-gray-800">{item.employee_name}</p>
                <p className="text-sm text-gray-500">City: {item.city || 'Unknown'}</p>
              </div>
              <div className="text-right">
                <p className="text-md font-medium text-gray-700">${item.employee_salary}</p>
                <p className="text-xs text-gray-400">Age: {item.employee_age}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ListPage;
