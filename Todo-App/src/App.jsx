import React, { useState } from "react";

function App() {
  // Step 1: State banaya
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  // Step 2: Add Todo function
  const addTodo = () => {
    if (input.trim() === "") return;

    setTodos([...todos, input]);
    setInput(""); // input clear
  };

  // Step 3: Delete Todo function
  const deleteTodo = (index) => {
    const newTodos = todos.filter((todo,i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Todo App</h1>

      {/* Input box */}
      <input
        type="text"
        placeholder="Enter todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {/* Add button */}
      <button onClick={addTodo}>Add</button>

      {/* Todo list */}
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;