import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [answer, setAnswer] = useState(null);
  const [error, setError] = useState(null);

  const calculator = async (num1, num2, operation) => {
    try {
      const res = await axios.get(`http://localhost:3000/${operation}?num1=${num1}&num2=${num2}`);
      setAnswer(res.data.result);
      setError(null);
    } catch (err) {
      if (err.response && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Something went wrong! Please try again.");
      }
      setAnswer(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Simple Calculator
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const num1 = (e.target.num1.value);
            const num2 = (e.target.num2.value);
            console.log(num1,num2);
            
            // if (isNaN(num1) || isNaN(num2)) {
            //   setError("Please enter valid numbers!");
            //   setAnswer(null);
            //   return;
            // }
            const operation = e.target.operation.value;


            calculator(num1, num2, operation);
          }}
          className="space-y-4"
        >
          <input
            type="text"
            name="num1"
            placeholder="First Number"
            required
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            name="num2"
            placeholder="Second Number"
            required
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <select
            name="operation"
            required
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="add">Add</option>
            <option value="subtract">Subtract</option>
            <option value="multiply">Multiply</option>
            <option value="divide">Divide</option>
          </select>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            Calculate
          </button>
        </form>

        {/* Show result or error */}
        <div className="mt-6 text-center">
          {answer !== null && (
            <h2 className="text-lg font-semibold text-green-600">
              Result: {answer}
            </h2>
          )}
          {error && (
            <h2 className="text-lg font-semibold text-red-600">
              {error}
            </h2>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
