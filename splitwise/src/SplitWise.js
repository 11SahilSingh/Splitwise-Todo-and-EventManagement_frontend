import React, { useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { TextField } from "@mui/material";
import axios from "axios";
import SplitWiseCard from "./SplitWiseCard";
import { useNavigate } from "react-router-dom";
import Event from "./Event";

export default function () {
  const [splitWiseButton, setSplitwiseButton] = useState(false);
  const [addGroupButton, setAddGroupButton] = useState(false);
  const [groupName,setGroupName] = useState("");
  const [groupDes,setGroupDes]= useState("");
  const [groupData,setGroupData]=useState([]);
  const [loading,setLoading]=useState(true);
   const [groupBox,setGroupBox] = useState(false);

   const navigate = useNavigate();

  function postGroupData(){
    axios.post(`http://localhost:8080/splitWiseController/postGroupData`,{
      groupName:groupName,
      groupDesc:groupDes
    })
    .then(()=>{
      setGroupName("");
      setGroupDes("");
      setAddGroupButton(false);
      getGroupData();
    });
  }

  function getGroupData(){
    setLoading(true);
    axios.get(`http://localhost:8080/splitWiseController/getGroupData?GROUP_PK_ID=null`,
    ).then((res)=>{
      setGroupData(res.data);
      setLoading(false);
    })
  }

  function eventOpenerFunction() {
    setSplitwiseButton(false);
    navigate("/Event");
  }

  function ToDoOpenerFunction() {
    setSplitwiseButton(false);
    navigate("/TodoList");
  }


  return (
    <>
      <Box>
        <AppBar sx={{ marginBottom: 2 }}>
          <Toolbar>
            <Button color="#5e35b1" onClick={eventOpenerFunction}>Events</Button>
            <Button color="#5e35b1" onClick={ToDoOpenerFunction}>ToDo</Button>
            <Button
              color="#5e35b1"
              onClick={() => {
                setSplitwiseButton(true);
                getGroupData();
              }}
            >
              SplitWise
            </Button>
          </Toolbar>
        </AppBar>
      </Box>

      {
        splitWiseButton && !addGroupButton && !groupBox && <Button variant="contained" style={{ marginTop: 5,position:'fixed',right:15 }} onClick={()=>{setAddGroupButton(true)}}> Add Group </Button>
      }

    
      {
        addGroupButton &&
        <Box style={{display:'flex',justifyContent:'center',alignItems:'center', marginTop:200}}>
          
        <Box sx={{border:"0.5px black solid",width:500,borderRadius:2}}>
          <Box fullwidth style={{background:'#1976d2',height:25,padding:5,borderTopLeftRadius:7,borderTopRightRadius:7,color:'white'}}>Add Group Data</Box>
            <TextField  label="Group Name" sx={{width:450,padding:2}} onChange={(e)=>(setGroupName(e.target.value))}>Group Name</TextField>
            <br/>
            <TextField  label="Group Description" sx={{width:450,padding:2}} onChange={(e)=>(setGroupDes(e.target.value))}>Group Desc</TextField>
            <Button variant="contained" style={{marginLeft:380,marginBottom:20}} onClick={postGroupData}>SUBMIT</Button>
        </Box>
        </Box>
        
      }
      
      {
        !loading && Array.isArray(groupData) && !groupBox && !addGroupButton &&
        groupData.map((data)=>{
        return <SplitWiseCard index={data.groupPkId} value={data} refresh={getGroupData} groupBox={groupBox} setBoxStatus={setGroupBox}/>
      })
      }
    </>
  );
}
