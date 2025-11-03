import React, { useState,useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import axios from "axios";
import { TextField } from "@mui/material";
import SplitwiseGroupPage from "./SplitwiseGroupPage";
import { useNavigate } from "react-router-dom";


 export default function SplitWiseCard({index,value,refresh}){
    const navigate = useNavigate();
    const[edit,setEdit]=useState(false);
    const [name,setName] = useState(value?.groupName);
    const [desc,setDesc] = useState(value?.groupDesc);


    function deleteGroup(){
        axios.delete(`http://localhost:8080/splitWiseController/deleteGroupData?GROUP_PK_ID=${index}`)
        .then(()=>{
            refresh()
        })
    }
    function putNewData(){
        axios.put(`http://localhost:8080/splitWiseController/updateGroupData`,{ 
                groupPkId:index,
                groupName:name,
                groupDesc:desc
        }).then(()=>{
            refresh()
        })
    }

    function handleClick(){
    navigate('/SplitwiseGroupPage',{ state: { groupData: value } }); 
};
    
    return(
        <>    
        <Box sx={{ border: "0.5px black solid", width: 500, borderRadius: 0.8, marginTop: 10 }} >

            {edit ? <TextField
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter Group Name"
            fullWidth
            margin="normal"
        /> :
            <Typography sx={{backgroundColor:'#1976d2',color:'white',padding:1}}>{value?.groupName}</Typography>
            }

            <br/>
            {edit ? <TextField value={desc} onChange={(e)=>setDesc(e.target.value)}></TextField> :
           <Box  sx={{ border: "0.5px solid black", width: 467, borderRadius: 0.8, marginTop: 2,padding: 2, cursor: "pointer"}} onClick={handleClick} > <Typography sx={{marginLeft:1}}>{value?.groupDesc}</Typography> </Box>
            }
            <br/>
            
            <Button onClick={deleteGroup}>Delete</Button>
            {edit ? <Button onClick={putNewData}>SUBMIT</Button> :
            <Button onClick={()=>setEdit(true)}>EDIT</Button> 
            }
         </Box> 
        </>
    )
 }