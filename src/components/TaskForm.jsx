import { useState } from "react"

const TaskForm = ({taskArr, setTaskArr}) => {
  const [inputValue, setInputValue] = useState('')
  const [priority, setPriority] = useState('Low')
  const [deadLine, setDeadLine] = useState(null)
  
  const submitForm = (e) => {
    e.preventDefault()
    if (inputValue !== null && deadLine !== null) {
      setTaskArr([...taskArr, {
        title: inputValue, 
        priority: priority, 
        deadLine: deadLine, 
        completed: false, 
        id: Date.now()
      }])
      setInputValue('')
      setDeadLine('')
    }
    console.log(taskArr);
  }

  return (
    <form 
      action="" 
      className="task-form"
      onSubmit={(e) => submitForm(e)}  
    >
      <input 
        type="text" 
        placeholder="Enter task"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        required  
      />
      <select 
        name="" 
        id="" 
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
      <input 
        type="datetime-local" 
        required
        value={deadLine}
        onChange={(e) => setDeadLine(e.target.value)}/>
      <button type="submit">Create task</button>
    </form>
  )
}

export default TaskForm