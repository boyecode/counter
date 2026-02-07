import React, {useState} from "react"

const Counter = () => {
    const [count, setCount] = useState(0);

  return (
    <div>
        <h1>Counter {count}</h1>
        <button onClick={() => setCount(count + 100000)}>Increase</button>
        <button onClick={() => setCount(count - 120000)}>Decrease</button>
    </div>
  )
}

export default Counter