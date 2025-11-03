import React, { useEffect,useState } from "react";
import axios from "axios";
import { Button } from "@mui/material";
import PracticeCard from './PracticeCard'


export default function PracticeToDo(){
    const[inputx,setInputx]=useState("");
    const[bodyData,setBodyData]=useState([]);
    const[loading,setLoading]=useState(true);

    function AddApi(){
        
        axios.post(`http://localhost:8080/toDoController/addToDoTable`,{
            toDoTitle:inputx,
            toDoDes:"Default description",
            isCompleted:false,
            createdDateTime:"8-Aug-2025"
        })
        
    .then((res)=>{
       setBodyData((prev) => [...prev, res]);

    })
        .catch((err)=>{
            alert("Not added");
        }
        );
    }

    useEffect(() => {
        axios.get(`http://localhost:8080/toDoController/getToDoTable?toDoPkId=null`)
        .then((res)=>{             
            setBodyData(res.data);
           setLoading(false);
        })
    }, [])
    

    return(
        <>
            <input  type="text" placeholder="Input text"  onChange={(e)=>setInputx(e.target.value)}></input>
            <Button variant="contained" onClick={AddApi}>ADD</Button>

       {
        !loading && 
        bodyData?.map( (user)=>{
            return  <PracticeCard   key={user.toDoPkId} data={user}/>
          })
        }
        </>
    )
    
}