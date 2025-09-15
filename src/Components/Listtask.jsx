import React, { useState } from "react";

function Listtask({ todos, deleteTask, toggleComplete, editTask }) {
  const [editIndex, setEditIndex] = useState(null);
  const [newText, setNewText] = useState("");

  const handleEdit = (index, text) => {
    setEditIndex(index);
    setNewText(text);
  };

  const handleUpdate = (index) => {
    editTask(index, newText);
    setEditIndex(null);
    setNewText("");
  };

  return (
    <ul>
      {todos.length === 0 ? (
        <p></p>
      ) : (
        todos.map((t, index) => (
          <li key={index} className={t.completed ? "completed" : ""}>
            {editIndex === index ? (
              <>
                <input
                  type="text"
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                />
                <button onClick={() => handleUpdate(index)}>Update</button>
              </>
            ) : (
              <>
                <span onClick={() => toggleComplete(index)}>{t.text}</span>
                <div className="btns">
                  <button onClick={() => handleEdit(index, t.text)}>✏️</button>
                  <button onClick={() => deleteTask(index)}>❌</button>
                </div>
              </>
            )}
          </li>
        ))
      )}
    </ul>
  );
}

export default Listtask;
