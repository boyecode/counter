import React, {useState,useEffect} from "react";

const SetChange = () => {
    const [count, setCount] = useState(0);
    useEffect(() =>{
        alert("loaded", count)
      }),[count]

  return (
    <div>
        <h1>Counter {count}</h1>
        <button onClick={() => setCount(count + 100000)}>Increase</button>
        <button onClick={() => setCount(count - 120000)}>Decrease</button>
    </div>
  )
}

export default SetChange;