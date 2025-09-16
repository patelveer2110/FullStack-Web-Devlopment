import { useEffect, useState } from 'react'
import './App.css'
import axios from "axios";

function App() {
  const [count, setCount] = useState(0);

  const loadCount = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/counter/');
      setCount(res.data.count);
    } catch (error) {
      console.error('Failed to load count', error);
    }
  };
  useEffect(() => {
    loadCount();
  }, []);

  const updateCount = async (newCount) => {
    setCount(newCount);
    try {
      await axios.post('http://localhost:3000/api/counter/update', { count: newCount });
    } catch (error) {
      console.error('Failed to update count', error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 font-sans">
      <div className="bg-white shadow-md rounded-xl w-full max-w-sm p-6 text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-2">Gym Rep Counter</h1>
        <p className="text-gray-500 mb-6">Track your reps with ease</p>

        <div className="text-6xl font-bold text-gray-800 my-6">
          {count}
        </div>

        <div className="flex justify-center items-center space-x-6 mb-6">
          <button
            onClick={() => updateCount(count - 1)}
            className="w-14 h-14 bg-red-500 hover:bg-red-600 text-white text-2xl rounded-full shadow transition"
          >
            –
          </button>

          <button
            onClick={() => updateCount(count + 1)}
            className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white text-2xl rounded-full shadow transition"
          >
            +
          </button>
        </div>

        <button
          onClick={() => updateCount(0)}
          className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded transition"
        >
          Reset
        </button>
      </div>

      <p className="text-xs text-gray-400 mt-6">
        Your count is saved automatically.
      </p>
    </div>
  );
}

export default App;
