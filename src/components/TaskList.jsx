import TaskItem from "./TaskItem"

const TaskList = ({activeTasks}) => {
  console.log()
  return (
    <ul className="task-list">
      {activeTasks.map(task => <TaskItem task={task}/>)}
    </ul>
  )
}

export default TaskList
