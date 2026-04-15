import React, {useEffect} from "react";

const LoadingEffect = () => {
  useEffect(() =>{
    console.log("loaded")
  },[]);
  return (
    <div>
      <h1>hello class!</h1>
    </div>
  )
}


export default LoadingEffect