import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const dummyData = [
  { id: 1, employee_name: 'Tiger Nixon', employee_salary: '320800', employee_age: '61', city: 'New York' },
  { id: 2, employee_name: 'Garrett Winters', employee_salary: '170750', employee_age: '63', city: 'London' },
  { id: 3, employee_name: 'Ashton Cox', employee_salary: '86000', employee_age: '66', city: 'San Francisco' },
  { id: 4, employee_name: 'Cedric Kelly', employee_salary: '433060', employee_age: '22', city: 'Edinburgh' },
  { id: 5, employee_name: 'Airi Satou', employee_salary: '162700', employee_age: '33', city: 'Tokyo' },
  { id: 6, employee_name: 'Brielle Williamson', employee_salary: '372000', employee_age: '61', city: 'New York' },
  { id: 7, employee_name: 'Herrod Chandler', employee_salary: '137500', employee_age: '59', city: 'San Francisco' },
  { id: 8, employee_name: 'Rhona Davidson', employee_salary: '327900', employee_age: '55', city: 'Tokyo' },
  { id: 9, employee_name: 'Colleen Hurst', employee_salary: '205500', employee_age: '39', city: 'San Francisco' },
  { id: 10, employee_name: 'Sonya Frost', employee_salary: '103600', employee_age: '23', city: 'Edinburgh' },
];

const ChartsPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  useEffect(() => {
    // We try to fetch or default to dummy for first 10
    const fetchData = async () => {
      try {
        const response = await fetch('https://backend.jotish.in/backend_dev/gettabledata.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: "test", password: "123456" })
        });
        const result = await response.json();
        let top10 = dummyData.slice(0, 10);
        
        if (result && result.TABLE_DATA && result.TABLE_DATA.data && result.TABLE_DATA.data.length > 0) {
           const transformedData = result.TABLE_DATA.data.map((item, index) => ({
            id: index + 1,
            employee_name: item[0],
            employee_salary: item[5].replace(/[^0-9.-]+/g,""),
            employee_age: 'Unknown',
            city: item[2]
          }));
          top10 = transformedData.slice(0, 10);
        }
        
        // Convert string salaries to numbers for charting
        const chartData = top10.map(emp => ({
          name: emp.employee_name.split(' ')[0], // just first name to fit on axis
          salary: parseInt(emp.employee_salary, 10)
        }));
        setData(chartData);
      } catch (error) {
        const chartData = dummyData.slice(0, 10).map(emp => ({
          name: emp.employee_name.split(' ')[0],
          salary: parseInt(emp.employee_salary, 10)
        }));
        setData(chartData);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="container mx-auto p-4 h-screen flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Top 10 Employees Salary</h1>
        <button onClick={() => navigate('/list')} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition">Back to List</button>
      </div>
      
      <div className="flex-1 bg-white p-6 rounded shadow border">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="salary" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartsPage;
