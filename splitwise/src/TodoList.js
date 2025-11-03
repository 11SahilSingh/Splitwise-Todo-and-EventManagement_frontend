import React, { useState, useEffect } from "react";
import { Button, Typography, Box, TextField } from "@mui/material";
import ToDoCard from "./ToDoCard";
import axios from "axios";

export default function TodoList() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inputValue, setInputValue] = useState("");


  useEffect(() => {
    axios
      .get("http://localhost:8080/toDoController/getToDoTable?toDoPkId=null")
      .then((response) => {
        setUserData(response.data);
        setLoading(false);
      })
      .catch((e) => {
        setLoading(false);
        alert("Can't fetch data");
      });
  }, []);

  
  function addData() {
    if (!inputValue.trim()) return;

    axios.post("http://localhost:8080/toDoController/addToDoTable", {
        toDoTitle: inputValue,
        toDoDes: "Default description",
        isCompleted: false,
        createdDateTime: new Date().toISOString(),
      })
      .then((res) => {
        console.log("New Todo added: ", res.data);
        setUserData((prev) => [...prev, res.data]); // backend returns full todo
        setInputValue("");
      })
      .catch((err) => console.error("Error adding todo", err));
  }

  function deleteData(id) {
    axios
      .delete(
        `http://localhost:8080/toDoController/deleteToDoData?toDoPkId=${id}`
      )
      .then(() => {
        setUserData((prev) => prev.filter((todo) => todo.toDoPkId !== id));
      })
      .catch((err) => console.error("Error deleting todo", err));
  }

  function editData(updatedTodo) {
    setUserData((prev) =>
      prev.map((todo) =>
        todo.toDoPkId === updatedTodo.toDoPkId ? updatedTodo : todo
      )
    );
  }

  return (
    <>
      {/* Input Section */}
      <Box
        sx={{
          maxWidth: 800,
          margin: "40px auto",
          backgroundColor: "white",
          padding: 3,
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Box sx={{ textAlign: "center", mb: 2 }}>
          <Typography sx={{ fontWeight: 700, fontSize: 40 }}>
            TODO LIST
          </Typography>
        </Box>

        <TextField
          fullWidth
          placeholder="Add items.."
          variant="outlined"
          size="small"
          sx={{ borderRadius: 2 }}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <Button
          variant="outlined"
          style={{
            backgroundColor: "black",
            color: "white",
            marginTop: 20,
            marginBottom: 30,
          }}
          onClick={addData}
        >
          ADD
        </Button>
      </Box>

      {/* List Section */}
      {!loading &&
        Array.isArray(userData) &&
        userData.map((value) => (
          <ToDoCard
            key={value.toDoPkId}
            data={value}
            onDelete={deleteData}
            onUpdate={editData}
          />
        ))}
    </>
  );
}
