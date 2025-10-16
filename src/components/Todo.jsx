import AddTaskForm from "../components/AddTaskForm"
import SearchTaskForm from "../components/SearchTaskForm"
import TodoInfo from "../components/TodoInfo"
import TodoList from "../components/TodoList"


const Todo = () => {
  const tasks = [
    {id: 'task-1', title: 'Купить молоко', isDone: false},
    {id: 'task-2', title: 'Погладить кота', isDone: true},
    {id: 'task-3', title: 'Погладить жопу', isDone: true},
    {id: 'task-4', title: 'Погладить васю', isDone: false},
  ]


  return (
    <>
      <div className="todo">
        <h1 className="todo__title">To Do List</h1>
        <AddTaskForm />
        <SearchTaskForm />
        <TodoInfo 
          total={tasks.length}
          done={tasks.filter(({isDone }) => isDone).length}
        />
        <TodoList tasks={tasks} />
      </div>
    </>
  );
}

export default Todo;
