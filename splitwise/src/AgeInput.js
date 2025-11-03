import React, { useState } from "react";
import Eligible from "./Eligible";

function AgeInput() {
    
    const [age, setAge] = useState();
  return (
    <>
            <p>Enter your age : </p>
            <input type="number"  value={age} onChange={(event)=>{ setAge(event.target.value)}} ></input>
    
      
        <Eligible age={age}></Eligible>
        
    </>
  );
}
export default AgeInput;