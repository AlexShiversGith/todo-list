import TaskItem from "./TaskItem"

const CompletedTaskList = ({completedTasks, deleteTask}) => {
  return (
    <ul className="completed-task-list">
      {completedTasks.map(task => <TaskItem task={task} key={task.id} deleteTask={deleteTask}/>)}
    </ul>
  )
}

export default CompletedTaskList