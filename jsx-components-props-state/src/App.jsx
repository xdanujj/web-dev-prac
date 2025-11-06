import React, { useState } from "react";

// Child Component to display a single task
function Task({ task, index, removeTask }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", margin: "5px 0" }}>
      <span>{task}</span>
      <button onClick={() => removeTask(index)}>Delete</button>
    </div>
  );
}

// Main App Component
function App() {
  const [tasks, setTasks] = useState([]); // State to store tasks
  const [input, setInput] = useState(""); // State for form input

  // Handle input change
  const handleChange = (e) => setInput(e.target.value);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    if (input.trim() === "") return; // ignore empty input
    setTasks([...tasks, input]);
    setInput(""); // clear input field
  };

  // Remove a task
  const removeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // Handle pressing "Enter" key in the input field
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial" }}>
      <h1>Task Manager</h1>

      {/* Form for adding tasks */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a task"
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyPress} // detect Enter key
          style={{ width: "70%", padding: "5px" }}
        />
        <button type="submit" style={{ padding: "5px 10px", marginLeft: "10px" }}>
          Add
        </button>
      </form>

      {/* List of tasks */}
      <div style={{ marginTop: "20px" }}>
        {tasks.map((task, index) => (
          <Task key={index} task={task} index={index} removeTask={removeTask} />
        ))}
      </div>
    </div>
  );
}

export default App;
