import { useState } from "react";
import CompletedTaskList from "./components/CompletedTaskList";
import Footer from "./components/Footer";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [taskArr, setTaskArr] = useState([])
  const [openSection, setOpenSection] = useState({
    taskForm: true,
    taskList: true,
    completedTasks: true
  })

  const activeTasks = taskArr.filter(task => task.completed === false)
  const completedTasks = taskArr.filter(task => task.completed === true)

  const toggleSection = (section) => {
    setOpenSection((prev) => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  return <div className="app">
    <div className="task-container">
      <h1>Todo-list with Priority</h1>
      <button className={`close-button ${openSection.taskForm ? 'open' : 'close'}`}
      onClick={() => toggleSection('taskForm')}>+</button>
      {openSection.taskForm && <TaskForm  
        taskArr = {taskArr} 
        setTaskArr = {setTaskArr}
      />}
    </div>
    <div className="task-container">
      <h2>Tasks</h2>
      <button className={`close-button ${openSection.taskList ? 'open' : 'close'}`}
      onClick={() => toggleSection('taskList')}>+</button>
      <div className="sort-controls">
        <button className="sort-button">
          By Date
        </button>
        <button className="sort-button">
          By Priority
        </button>
      </div>
        {openSection.taskList && <TaskList activeTasks={activeTasks}/>}
    </div>
    <div className="completed-task-container">
      <h2>Completed Tasks</h2>
      <button className={`close-button ${openSection.completedTasks ? 'open' : 'close'}`}
      onClick={() => toggleSection('completedTasks')}>+</button>
        {openSection.completedTasks && <CompletedTaskList completedTasks={completedTasks}/>}
    </div>
    <Footer />
  </div>;
}

export default App;
