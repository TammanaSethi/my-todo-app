import React from "react";
import { useState } from "react";
import styles from "./Todo.module.css";

const Todo = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  //add task
  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  // Delete Task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  //toogle task
  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  return (
    <div className={styles.container}>
      <h1>Todo App</h1>

      <div className={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className={styles.input}
        />
        <button onClick={addTask} className={styles.addBtn}>
          Add
        </button>
      </div>

      <ul className={styles.list}>
        {tasks.map((t, index) => (
          <li
            key={index}
            onClick={() => toggleTask(index)}
            className={`${styles.listItem} ${t.completed ? styles.completed : ""}`}
          >
            {t.text}

            <button
              onClick={(e) => {
                e.stopPropagation(); // prevent toggle
                deleteTask(index);
              }}
              className={styles.deleteBtn}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;