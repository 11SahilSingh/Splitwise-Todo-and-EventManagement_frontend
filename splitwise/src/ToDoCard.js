import React, { useState } from "react";
import { Button, Typography, Box, TextField } from "@mui/material";
import axios from "axios";

export default function ToDoCard({ data, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(data.toDoTitle);

  // Delete todo
  function handleDelete() {
    axios
      .delete(
        `http://localhost:8080/toDoController/deleteToDoData?toDoPkId=${data.toDoPkId}`
      )
      .then(() => {
        onDelete(data.toDoPkId);
      })
      .catch((err) => console.error("Error deleting todo", err));
  }

  // Update todo
  function handleUpdate() {
    axios
      .put("http://localhost:8080/toDoController/updateToDoData", {
        ...data,
        toDoTitle: editValue,
      })
      .then((res) => {
        onUpdate(res.data);
        setIsEditing(false);
      })
      .catch((err) => console.error("Error updating todo", err));
  }

  return (
    <Box
      style={{
        display: "flex",
        justifyContent: "space-between",
        backgroundColor: "#e2e2e2ff",
        padding: "10px",
        border: "1px solid black",
        marginBottom: "10px",
      }}
    >
      {isEditing ? (
        <TextField
          size="small"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
        />
      ) : (
        <Typography>{data.toDoTitle}</Typography>
      )}

      <Box>
        {isEditing ? (
          <Button
            variant="outlined"
            style={{ marginRight: "8px" }}
            onClick={handleUpdate}
          >
            Save
          </Button>
        ) : (
          <Button
            variant="outlined"
            style={{ marginRight: "8px" }}
            onClick={() => setIsEditing(true)}
          >
            Edit
          </Button>
        )}

        <Button variant="outlined" color="error" onClick={handleDelete}>
          Delete
        </Button>
      </Box>
    </Box>
  );
}
