import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix for default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const cityCoordinates = {
  'New York': [40.7128, -74.0060],
  'London': [51.5074, -0.1278],
  'Delhi': [28.6139, 77.2090],
  'Edinburgh': [55.9533, -3.1883],
  'Tokyo': [35.6762, 139.6503]
};

const dummyData = [
  {
    id: 1,
    employee_name: "Tiger Nixon",
    employee_salary: "320800",
    employee_age: "61",
    city: "New York",
  },
  {
    id: 2,
    employee_name: "Garrett Winters",
    employee_salary: "170750",
    employee_age: "63",
    city: "London",
  },
  {
    id: 3,
    employee_name: "Aman Chandravanshi",
    employee_salary: "100000",
    employee_age: "21",
    city: "Delhi",
  },
  {
    id: 4,
    employee_name: "Cedric Kelly",
    employee_salary: "433060",
    employee_age: "22",
    city: "Edinburgh",
  },
  {
    id: 5,
    employee_name: "Airi Satou",
    employee_salary: "162700",
    employee_age: "33",
    city: "Tokyo",
  },
];

const MapPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);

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
          const transformedData = result.TABLE_DATA.data.map((item, index) => ({
            id: index + 1,
            employee_name: item[0],
            employee_salary: item[5].replace(/[^0-9.-]+/g,""),
            employee_age: 'Unknown',
            city: item[2]
          }));
          setData(transformedData);
        } else {
          setData(dummyData);
        }
      } catch (error) {
        setData(dummyData);
      }
    };
    fetchData();
  }, []);

  // Group by city so we don't place multiple markers on the exact same coordinate without clustering
  const cityData = data.reduce((acc, curr) => {
    const city = curr.city;
    if (city && cityCoordinates[city]) {
      if (!acc[city]) acc[city] = [];
      acc[city].push(curr.employee_name);
    }
    return acc;
  }, {});

  return (
    <div className="container mx-auto p-4 flex flex-col h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Employee Locations</h1>
        <button onClick={() => navigate('/list')} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition">Back to List</button>
      </div>

      <div className="flex-1 rounded overflow-hidden shadow-lg border">
        <MapContainer center={[20, 0]} zoom={2} style={{ height: '100%', width: '100%' }}>
          <TileLayer
             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
             attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
          />
          {Object.entries(cityData).map(([city, employees]) => (
            <Marker key={city} position={cityCoordinates[city]}>
              <Popup>
                <strong>{city}</strong>
                <ul className="pl-4 list-disc mt-2">
                  {employees.slice(0, 5).map((emp, idx) => (
                    <li key={idx} className="text-sm">{emp}</li>
                  ))}
                  {employees.length > 5 && <li className="text-sm italic">...and {employees.length - 5} more</li>}
                </ul>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default MapPage;
