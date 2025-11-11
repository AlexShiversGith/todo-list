import TaskItem from "./TaskItem"

const CompletedTaskList = (props) => {
  return (
    <ul className="completed-task-list">
      <TaskItem />
    </ul>
  )
}

export default CompletedTaskList