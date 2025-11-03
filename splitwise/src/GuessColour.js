import { Button } from "@mui/material";
import React, { useState } from "react";

export default function GuessColour (){
    let arr=["Red","Blue","Green","Yellow","Grey","Black","White","Brown","Orange",""];

    const[colour,setColour]=useState("");

    function checkAndgenerate(){
        let i=Math.round(Math.random()*9);
        let currentColor=arr[i];
        //  console.log(colour)
        if(colour===currentColor){
            alert("Colour matched");
              console.log(currentColor)
        }else{
            alert("Colour not matched");
              console.log(currentColor)
        }
        
        
    }

    return(
        <div>
            <input type="text" onChange={(e)=>{setColour(e.target.value)}}></input>
            <Button varient="outlined" onClick={checkAndgenerate}>Get colour</Button>
        </div>
    );
}