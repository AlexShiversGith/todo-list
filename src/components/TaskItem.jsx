const TaskItem = ({task}) => {
  const {title, priority, deadLine, id} = task

  return (
    <li className="task-item">
      <div className="task-info">
        <div>{title} <strong>{priority}</strong></div>
        <div className="task-deadline">Due: {new Date(deadLine).toLocaleString()}</div>
      </div>
      <div className="task-buttons">
        <button className="complete-button">
          Complete
        </button>
        <button className="delete-button">
          Delete
        </button>
      </div>
    </li>
  )
}

export default TaskItem