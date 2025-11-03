import React, { useState } from "react";
import { Button,Box } from "@mui/material";
import "./RandomColourChanger.css"


export default function RandomColourChanger (){

    const [reqColour,setReqColour]=useState('white')

    function generateColour(){
        let r1=Math.round(Math.random()*200);
         let r2=Math.round(Math.random()*200);
          let r3=Math.round(Math.random()*200);
        let finalColour=`rgb(${r1},${r2},${r3})`;
        console.log(finalColour)
        setReqColour(finalColour)    
    }
    
    return(
        <div>
            <Box height={50} width={200} border={1} borderColor={'green'}display={"flex"} color={'red'} backgroundColor={`${reqColour}`} ></Box>
            <Button variant="outlined" onClick={generateColour}>click me</Button>
        </div>
    );
}