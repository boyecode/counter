
import React, {useState} from "react"

const Invisible = () => {
    const [display, setDisplay] =useState(true)

  return (
    <div>
        {display &&<h1>My name is useState</h1>}
        <button onClick={() => setDisplay(!display)}>Click me</button>
    </div>
  )
}

export default Invisible