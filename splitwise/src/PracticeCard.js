import React from "react";
import { Button, Typography, Box, TextField, colors } from "@mui/material";
import axios from "axios";
import { useState } from "react";

export default function PracticeToDo({data}){
console.log("------------------")
console.log(data)

const[title,setTitle]=useState("");
const[isUpdate,setIsUpddate]=useState(false);

function onDelete(){
    axios.delete(`http://localhost:8080/toDoController/deleteToDoData?toDoPkId=${data.toDoPkId}`)
    .then(()=>{
        window.location.reload();
    })
    }

    function onSubmit(){

        axios.put(`http://localhost:8080/toDoController/updateToDoData`,{
            toDoPkId:data.toDoPkId,
            toDoTitle:title,
            toDoDes:"Default description",
            isCompleted:false,
            createdDateTime:"8-Aug-2025"
        }).then(()=>{
            window.location.reload();
        })
    }

       function onUpdate(){
        setIsUpddate(true)
       
    }

    return(
        <>
        <Box style={{width:800,padding:8,}}>
            <Typography>
                {isUpdate ? <input  type="text" placeholder="Input text"  onChange={(e)=>setTitle(e.target.value)}></input>:data.toDoTitle}
                <Button variant="outlined" color="error" size="small" onClick={onDelete} >Delete</Button>
               {
                isUpdate ? <Button variant="outlined" color="error" size="small" onClick={onSubmit}>Submit</Button>:<Button variant="outlined" color="error" size="small" onClick={onUpdate}>Update</Button>
               }
            </Typography>  
        </Box>
        </>
    )
}