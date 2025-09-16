import { useEffect } from "react";
import { useState } from "react";

const Counter = () => {
    const [count,setCount] = useState(0);
    function increment(value) {
        return (setCount(count + value));
    }
    function decrement(value) {
        return (setCount(count - value));
    }
    function reset(){
        return (setCount(0));
    }
    useEffect(() =>{

    },[count])
    return (
        <div className="App">
            <h1>Counter : {count}</h1>
            
            <div className="buttons">

            <button onClick={()=>reset()}>Reset</button>
            <button onClick={()=>increment(1)}>Increment</button>
            <button onClick={()=>decrement(1)}>Decrement</button>
            <button onClick={()=>increment(5)}>Increment By 5</button>
            <button onClick={()=>decrement(5)}>Decrement by 5</button>
            </div>
        </div>
    );
}
export default Counter;