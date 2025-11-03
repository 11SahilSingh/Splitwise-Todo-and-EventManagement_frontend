import React from "react";
import { Button } from "@mui/material";
import { useState,useEffect } from "react";
import axios from "axios";
import PracticeCard3 from "./PracticeCard3"

export default function PracticeToDo3 (){
    const[title,setTitle] = useState("");
    const[toDoData,setToDoData] = useState("");
    const[loading,setLoading] = useState(true);

    useEffect(() => {
      axios.get(`http://localhost:8080/toDoController/getToDoTable?toDoPkId=null`)
      .then((res)=>{
        setToDoData(res.data);
        setLoading(false);
    })
     }, [])

    function addData (){
        axios.post(`http://localhost:8080/toDoController/addToDoTable`,{
            toDoTitle:title,
            toDoDes:"Default Description",
            isCompleted:true,
            createdDateTime:"15-Aug-1947"
        }).then((res)=>{
            // setToDoData( (prev)=>[...prev ,res]); 
            setTitle("")
        })

    }

    return(
        <>
        <input type="text" onChange={(e)=>setTitle(e.target.value)}></input>
        <Button varient="outlined" onClick={addData}>ADD</Button>

        {
            !loading &&
            toDoData.map((user)=>{
              return  <PracticeCard3 key={user.toDoPkId} value={user}/>
            })    
        }
        </>
    )
}