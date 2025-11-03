import React, { useEffect, useState } from "react";
import { Button} from '@mui/material';

function ClickCounter () {
    const[count,setCount]=useState(0);
    const[action,setAction]=useState();


    useEffect(()=>{
        alert("Hey Welcome to my page");
    },[])

    
    useEffect(()=>{
        if(action==="inc"){
            alert("Count is increased");
        }else if(action==="dec"){
            alert("Count is decreased");
        }
        },[count])

        

    



    return(
        <div style={{textAlign:"center",marginTop:"50px"}}>
            <h1>count: {count}</h1>
            <Button variant="contained" onClick={ () => {setCount(count+1); setAction("inc")}} style={{ margin: "5px" }} >Increase</Button>
            <Button variant="contained" onClick={ () => {setCount(count-1); setAction("dec")}} style={{ margin: "5px"  }}>Decrease</Button>
            <Button variant="contained" onClick={ () => setCount(0)} style={{ margin: "5px" }}>Reset</Button>

        </div>
    )
}
export default ClickCounter;