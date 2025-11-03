import React, { useState } from "react";
import { Button } from "@mui/material";



function Welcome(){

    function MessageEvent(){
 alert("Welcome "+text);
}

    const[text,setText]=useState("");

    return(
        <div>
        <input type="text" onChange={(event)=>{ setText(event.target.value)}} ></input>
        <Button variant="outlined" onClick={MessageEvent} >Click me</Button>
        
        </div>
        
    );
}

export default Welcome;