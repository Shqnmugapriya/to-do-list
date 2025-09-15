import React, { useState } from "react";
import Addtask from "./Components/Addtask";
import Listtask from "./Components/Listtask";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  const addTask = (task) => {
    if (task.trim() !== "") {
      setTodos([...todos, { text: task, completed: false }]);
    }
  };

  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    setTodos(
      todos.map((t, i) =>
        i === index ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const editTask = (index, newText) => {
    setTodos(
      todos.map((t, i) => (i === index ? { ...t, text: newText } : t))
    );
  };

  return (
    <div className="container">
     
      <h1>To-Do List</h1>
      <Addtask addTask={addTask} />

     
      <div className="list-section">
        <h2>Your Tasks</h2>
        <Listtask
          todos={todos}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          editTask={editTask}
        />
      </div>
    </div>
  );
}

export default App;
