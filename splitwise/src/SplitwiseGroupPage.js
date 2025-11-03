import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { colors } from "@mui/material";
import DeleteSharpIcon from '@mui/icons-material/DeleteSharp';
import DeleteForeverSharpIcon from '@mui/icons-material/DeleteForeverSharp';

import {
  Button,
  Box,
  AppBar,
  Toolbar,
  Typography,
  TextField,
  Chip,
  Snackbar,
  Alert,
  FormControl,
  Select,
  MenuItem,
  InputLabel
} from "@mui/material";
//import { FontAwesomeIcon } from "@fontawesome/react-fontawesome";
//import { faClose } from "@fontawesome/free-solid-svg-icons";
import { height, width } from "@mui/system";



export default function SplitwiseGroupPage() {
  const location = useLocation();
  const groupData = location.state?.groupData;
  const [addMember, setAddMember] = useState(false);
  const [person, setPerson] = useState([]);
  const [memberList, setMemberList] = useState([]);
  const [addExpense, setAddExpense] = useState(false);

  const [expenseTitle, setExpenseTitle] = useState("");
  const [curr, setCurrency] = useState("");
  const [amount, setAmount] = useState();
  const [paidBy, setPaidBy] = useState("");
  const [distributeAmong, setDistributeAmong] = useState([]);
  const [Expense, setExpense] = useState([]);
  // const [totalAmount,setTotalAmount]=useState();

 function start(){
    axios.get(`http://localhost:8080/splitWiseController/getSwPersonData?PERSON_PK_ID=null`)
      .then((res) => {
        setPerson(res.data)
        console.log(res)
      })
    axios.get(`http://localhost:8080/splitWiseController/getSwExpenseData?EXPENSE_PK_ID=null&inputFkId=${groupData.groupPkId}`)
      .then((res) => {
        setExpense(res.data);
        console.log("---------------------")
        console.log(res)
      })
 }

 useEffect(() => {
   start()
 }, [])
 
  

  const reqBodyOfMembers = []

  function addMemReqBody() {
    memberList.map((value) => {
      reqBodyOfMembers.push(
        {
          groupFkId: groupData.groupPkId,
          personFkId: value
        }
      )
    })
  }


  function addMemberFun() {
    addMemReqBody();

    console.log("reqBodyOfMembers", reqBodyOfMembers)

    axios.post(`http://localhost:8080/splitWiseController/postSwGroupMemberData`,
      reqBodyOfMembers
    )
  }

  const distPersonReq = []

  function addDistPersonBody() {
    console.log()
    distributeAmong.map((value) => {
      return distPersonReq.push({
        expenceFkId: null,
        lenderPersonFkId: value,
        lendedAmount: amount / (distributeAmong.length + 1)
      })
    })
  }



  function postExpense() {
    addDistPersonBody()
    console.log("distPersonReq", distPersonReq)
    axios.post(`http://localhost:8080/splitWiseController/postSwExpenseData`, {
      "expenseTitle": expenseTitle,
      "expenseAmount": amount,
      "paidByPersonFkId": paidBy,
      "groupFkId": groupData.groupPkId,
      "currencyCode": curr,
      "swDistPersonList": distPersonReq
    }).then(()=>{
      setDistributeAmong([])
      setPaidBy("")
      start()
    })
  }

  function deleteExpense(expenseId) {
    axios.delete(`http://localhost:8080/splitWiseController/deleteSwExpenseData?EXPENSE_PK_ID=${expenseId}`)
      .then(() => {
        setExpense((prev) => prev.filter((exp) => exp.expensePkId !== expenseId));
      })
  }

  return (
    <>
      {
        <Box>
          <Box style={{ background: '#1976d2', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '50px' }}>
            <Typography >
              {groupData.groupName}
            </Typography>
          </Box>
          <Button onClick={() => setAddMember(true)}>Add Member</Button>
          <Button onClick={() => setAddExpense(true)}>Add Expense</Button>

          {/* Expense cards Here */}
          { !addExpense &&
            Expense.map((value, index) => (

              <Box sx={{ border: "0.5px black solid", width: 500, borderRadius: 0.8, marginTop: 5 }}>

                <Typography key={index} sx={{ backgroundColor: '#1976d2', color: 'white', padding: 0.8 }}>{value.expenseTitle}
                  <Button variant="contained" endIcon={<DeleteSharpIcon />} sx={{ float: 'right', marginTop: -0.7, boxShadow: 0, background: 'none' }} onClick={() => deleteExpense(value.expensePkId)}></Button>
                </Typography>
                <Typography sx={{ padding: 0.5,marginLeft:0.57 }} key={index}>Paid by : {value.swPerson.personName}</Typography>
                <Typography sx={{ padding: 0.5,marginLeft:0.57 }} key={index}>Amount : {value.expenseAmount}</Typography>

                {
                  value.swDistPersonList.map((person) => (
                    <Box sx={{ background: '#c4d0dcff', width: 'auto', borderRadius: '5px', margin: 0.5 }}>
                      <Typography sx={{ padding: 0.5 }} key={person.distPrnPkId}>{person.distributionPerson.personName}</Typography>
                      <Typography sx={{ padding: 0.5 }} key={index}>have to pay : {person.lendedAmount}</Typography>
                    </Box>
                  ))
                }


              </Box>
            ))
          }
        </Box>
      }

      {/* ------------Add expense form here----------- */}
      {
        addExpense && !addMember &&
        <Box style={{display: 'flex', alignItems: 'center', justifyContent: "center" ,width:100,height:100}}>
          <Box sx={{position:'fixed',marginTop:'370px',marginLeft:180,zIndex:100, backgroundColor: '#80808014', border: "0.5px solid black", width: 300, padding: '30px', paddingTop: '0px', borderRadius: 1 }}>
            <Button style={{ width: 5, color: "white", display: "flex", marginLeft: 240, marginTop: 20, position: 'absolute' }} variant="error" onClick={() => setAddExpense(false)} />close<Button />
            <Typography sx={{ backgroundColor: '#1976d2', color: 'white', padding: '7px' }}> Enter Expense Details</Typography>
            <TextField onChange={(e) => setExpenseTitle(e.target.value)} sx={{ width: '300px', marginTop: '10px' }} label="Title" variant="outlined" ></TextField>
            <br />
            <TextField onChange={(e) => setCurrency(e.target.value)} sx={{ width: '100px', marginTop: '15px', marginBottom: '15px' }} label="Currency" variant="outlined" ></TextField>
            <TextField onChange={(e) => setAmount(e.target.value)} sx={{ width: '170px', marginLeft: '30px', marginTop: '15px', marginBottom: '15px' }} label="Amount" variant="outlined" ></TextField>
            <br />
            <FormControl fullWidth sx={{ width: '300px', marginTop: '15px' }}>
              <InputLabel id="amountPaiedByPrnId">Select Amount Paid By Person</InputLabel>
              <Select
                label="Distributed Among"
                value={paidBy}
                labelId="amountPaiedByPrnId"
                onChange={(e) => setPaidBy(e.target.value)}
              >
                {person.map((prn) => (
                  <MenuItem key={prn.personPkId} value={prn.personPkId}>
                    {prn.personName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth sx={{ width: '300px', marginTop: '15px' }}>
              <InputLabel id="disId">Select Amount distributeAmong</InputLabel>
              <Select
                multiple
                label="Distributed Among"
                labelId="person-select-label"
                value={distributeAmong}
                onChange={(e) => setDistributeAmong(e.target.value)}
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {selected.length > 0 ? (
                      selected.map((id) => {
                        const prn = person.find(
                          (a) => a.personPkId === id
                        );
                        return (
                          <Chip
                            key={id}
                            label={prn?.personName || "Unknown"}
                          />
                        );
                      })
                    ) : (
                      <em>No Person selected</em>
                    )}
                  </Box>
                )}
              >
                {person.map((prn) => (
                  <MenuItem key={prn.personPkId} value={prn.personPkId}>
                    {prn.personName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {
              console.log("distributeAmong", distributeAmong)
            }
            <Button style={{ float: 'right' }} onClick={() => { postExpense(); setAddExpense(false) }}>Submit</Button>

          </Box>
        </Box>

      }

      {/* ---------------------ADD member---------------- */}

      {
        addMember && !addExpense &&
        <Box sx={{ display: 'flex', alignItems: "center", justifyContent: "center" }}>
          <Box sx={{ backgroundColor: '#80808014', border: "0.5px solid black", }}>

            <Box sx={{ background: '#3488dcff', color: 'White', padding: 1.5, marginTop: '0px' }}>Add Person</Box>
            <Button style={{ width: 5, color: "white", display: "flex", marginLeft: 530, marginTop: -38, position: 'absolute' }} variant="error"  onClick={() => setAddMember(false)} /><Button />
{/* endIcon={<FontAwesomeIcon icon={faClose} />} */}
            <FormControl fullWidth sx={{ margin: 2, width: 500 }}>
              <Select
                multiple
                value={memberList}
                onChange={(e) => setMemberList(e.target.value)}
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {selected.length > 0 ? (
                      selected.map((id) => {
                        const prn = person.find(
                          (a) => a.personPkId === id
                        );
                        return (
                          <Chip
                            key={id}
                            label={prn?.personName || "Unknown"}
                          />
                        );
                      })
                    ) : (
                      <em>No Person selected</em>
                    )}
                  </Box>
                )}
              >
                {person.map((prn) => (
                  <MenuItem key={prn.personPkId} value={prn.personPkId}>
                    {prn.personName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <br />
            <Button style={{ float: 'right', marginRight: '250px' }} onClick={addMemberFun}>SUBMIT</Button>
          </Box>
        </Box>
      }
    </>
  );
}

