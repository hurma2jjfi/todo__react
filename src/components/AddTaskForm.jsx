import Field from "../components/Field"
import Button from "../components/Button"

const AddTaskForm = () => {
    return (
        <>
        <form className="todo__form">
        <Field 
           className="todo__field"
           label="New task title"
           id="new-task"
        />
        <Button type="submit">Add</Button>
      </form>
        </>
    )
}

export default AddTaskForm