import TaskItem from "./TaskItem"

const CompletedTaskList = ({completedTasks}) => {
  return (
    <ul className="completed-task-list">
      {completedTasks.map(task => <TaskItem task={task}/>)}
    </ul>
  )
}

export default CompletedTaskList