const TaskItem = ({task, deleteTask, completeTask}) => {
  const {title, priority, deadLine, id, completed} = task

  return (
    <li className={`task-item ${priority.toLowerCase()}`}>
      <div className="task-info">
        <div>{title} <strong>{priority}</strong></div>
        <div className="task-deadline">Due: {new Date(deadLine).toLocaleString()}</div>
      </div>
      <div className="task-buttons">
        {!completed && <button className="complete-button" onClick={() => completeTask(id)}>
          Complete
        </button>}
        <button className="delete-button" onClick={() => deleteTask(id)}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TaskItem