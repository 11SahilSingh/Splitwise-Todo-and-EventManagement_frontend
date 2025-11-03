import React from "react";
import { Button, Typography } from "@mui/material";
import { useState,useEffect } from "react";
import axios from "axios";

export default function PracticeCard3({key,value}){

    const[isUpdate,setIsUpdate]=useState(false);
    const[newInput,setNewInput]=useState("");

    function deleteData(){
        axios.delete(`http://localhost:8080/toDoController/deleteToDoData?toDoPkId=${value.toDoPkId}`)
        .then(()=>(
            window.location.reload()
        ))
    }
    console.log(key);

    function updateData(){
    axios.put(`http://localhost:8080/toDoController/updateToDoData`,{
        toDoPkId:value.toDoPkId,
        toDoTitle:newInput,
        toDoDes:"Default",
        isCompleted:false,
        createdDateTime:"26-jan-1950"
    })
    }


console.log(value);
    return(
        <>
        <Typography>
           { isUpdate ? <input type="text" placeholder="insert data" onChange={(e)=>setNewInput(e.target.value)}></input>:value.toDoTitle   }
            <Button  onClick={deleteData}>Delete</Button>
            {!isUpdate ? <Button onClick={()=>setIsUpdate(true)}>Update</Button> : <Button onClick={(updateData)}>Submit</Button>}
        </Typography>
        </>
        
)
}