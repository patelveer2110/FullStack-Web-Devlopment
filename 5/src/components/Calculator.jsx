import { useState } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");

  const buttons1 = [7, 8, 9, "/", 4, 5, 6, "*",1, 2, 3, "-", 0, ".", "=", "+"];


  const handleClick = (value) => {
    if (value === "=") {
      try {

        const result = eval(input);
        setInput(String(result));
      } catch (e) {
        setInput("Error in Expression");

      }
    } else {
      if (input=='Error in Expression'||input=='undefined') {
        setInput('');
      }
      setInput((prev) => prev + value);
    }
  };
 const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  }

  return (
    <div>
      <h1>Calculator</h1>
      <div className="calculator">
        <input type="text" placeholder="0" value={input} readOnly />
        <div className="buttons">
            <button className="wide-button"  onClick={() => setInput('')}>
              AC
            </button>
            <button className="wide-button" onClick={() => handleDelete()}>
              DEL
            </button>
          {buttons1.map((item) => (
            <button key={item} onClick={() => handleClick(item)}>
              {item}
            </button>
          ))}
         
        </div>
      </div>
    </div>
  );
};

export default Calculator;
