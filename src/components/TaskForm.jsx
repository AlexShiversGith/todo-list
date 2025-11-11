const TaskForm = () => {
  return (
    <form action="" className="task-form">
      <input 
        type="text" 
        value={''} 
        placeholder="task title"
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