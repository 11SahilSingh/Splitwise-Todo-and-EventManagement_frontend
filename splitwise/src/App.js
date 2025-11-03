import React from "react";
import PracticeToDo3 from "./PracticeToDo3";
import Event from "./Event";
import SplitWise from "./SplitWise";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplitwiseGroupPage from "./SplitwiseGroupPage";
import TodoList from "./TodoList";

function App() {
  return (
    <BrowserRouter>
      <Routes>        
        <Route path="/" element={<SplitWise />} />
        <Route path="/SplitwiseGroupPage" element={<SplitwiseGroupPage />} />
        <Route path="/Event" element={<Event />} />
        <Route path="/TodoList" element={<TodoList />} />
        <Route path="/PracticeToDo3" element={<PracticeToDo3 />} />
      </Routes>
    </BrowserRouter>
  );
}
//


export default App;