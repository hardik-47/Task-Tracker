
import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
// Function to add a Task
  const addTask = () => {
    if (inputValue.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInputValue('');
  };
// Function to change completed pending state
  const toggleComplete = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  return (
    <div className="app-container">
      <h1>Task Tracker</h1>
    {/* Task input field */}
      <div className="input-group">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
        />
        <button className="add-btn" onClick={addTask}>
          Add Task
        </button>
      </div>
      {/* Task List */}
      <ul>
        {tasks.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888' }}>No tasks yet!</p>
        ) : (
          tasks.map((task) => (
            <li key={task.id} className="task-item">
              
              <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                {task.text}
              </span>

              <div className="task-actions">
              
                <span className={`status-badge ${task.completed ? 'done' : ''}`}>
                  {task.completed ? 'Completed' : 'Pending'}
                </span>

                
                <button 
                  className={`check-btn ${task.completed ? 'active' : ''}`}
                  onClick={() => toggleComplete(task.id)}
                >
                  {task.completed ? 'Undo' : '✔'}
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;