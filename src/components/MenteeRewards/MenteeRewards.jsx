import React, { useState } from "react";
import "./MenteeRewards.css";
import MLogo from "../../assets/logo-png.png";

const MenteeRewards = () => {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [newMentor, setNewMentor] = useState("");

  const handleAddTask = (medal) => {
    if (newTask && newMentor) {
      const newTodo = {
        id: todos.length + 1,
        task: newTask,
        mentor: newMentor,
        medal: medal,
      };
      setTodos([...todos, newTodo]);
      setNewTask("");
      setNewMentor("");
    }
  };

  return (
    <div className="rewards-page">
      <div className="logo-container">
        <img src={MLogo} alt="Mentor Connect Logo" className="LOgo" />
      </div>
      <h1 className="achievements-title">ACHIEVEMENTS</h1>
      {/* <div className="form-container">
        <h2 className="title">Rewards</h2>
        <input
          type="text"
          placeholder="Enter task/project name"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter mentor name"
          value={newMentor}
          onChange={(e) => setNewMentor(e.target.value)}
        />
        <div className="medal-buttons">
          <button className="gold-btn" onClick={() => handleAddTask("gold")}>
            Gold{" "}
            <span role="img" aria-label="gold-medal">
              🏅
            </span>
          </button>
          <button
            className="silver-btn"
            onClick={() => handleAddTask("silver")}
          >
            Silver{" "}
            <span role="img" aria-label="silver-medal">
              🥈
            </span>
          </button>
          <button
            className="bronze-btn"
            onClick={() => handleAddTask("bronze")}
          >
            Bronze{" "}
            <span role="img" aria-label="bronze-medal">
              🥉
            </span>
          </button>
        </div>
      </div> */}

      {todos.length > 0 && (
        <div className="todo-list">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Task/Project</th>
                <th>Given by ( Mentor )</th>
                <th>Medal</th>
              </tr>
            </thead>
            <tbody>
              {todos.map((todo) => (
                <tr key={todo.id}>
                  <td>{todo.id}</td>
                  <td>{todo.task}</td>
                  <td>{todo.mentor}</td>
                  <td>
                    {todo.medal === "gold" ? "🏅 Gold" : ""}
                    {todo.medal === "silver" ? "🥈 Silver" : ""}
                    {todo.medal === "bronze" ? "🥉 Bronze" : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MenteeRewards;
