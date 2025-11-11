import { useState } from "react"

const TaskForm = () => {
  const [formValue, setFormValue] = useState('Enter task')

  return (
    <form action="" className="task-form">
      <input 
        type="text" 
        placeholder="Enter task"
        required  
      />
      <select name="" id="" value={''}>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
      <input type="datetime-local" required value={''}/>
      <button type="submit">Create task</button>
    </form>
  )
}

export default TaskForm