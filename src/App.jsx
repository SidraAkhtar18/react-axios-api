import React, { useState } from "react";
import axios from "axios";

const App = () => {
  const [data, setData] = useState([]);

  const getdata = async () => {
    try {
      const response = await axios.get("https://picsum.photos/v2/list?page=2&limit=24");
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 to-blue-200 px-4 py-10">
      {/* Header Button */}
      <div className="flex justify-center mb-10">
        <button
          onClick={getdata}
          className="backdrop-blur-md bg-white/10 border border-white/20 text-white text-lg md:text-xl font-semibold px-10 py-10 rounded-xl shadow-lg hover:bg-white/20 transition duration-300"
        >
          📦 Get Product Data from API
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="bg-white/10 border border-white/20 backdrop-blur-lg rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden text-white"
          >
            <img
              src={item.download_url}
              alt={item.author}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-center text-2xl font-medium truncate text-white">{item.author}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
