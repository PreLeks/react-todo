import {useContext} from 'react'
import AddTaskForm from './AddTaskForm'
import SearchTaskForm from './SearchTaskForm'
import TodoInfo from './TodoInfo'
import TodoList from './TodoList'
import Button from './Button'
import {TasksContext} from '../context/TasksContext'

const Todo = () => {
    const {firstIncompleteTaskRef} = useContext(TasksContext)

    return (
        <div className="todo">
            <h1 className="todo__title">Список задач</h1>
            <AddTaskForm/>
            <SearchTaskForm/>
            <TodoInfo/>
            <Button
                children='К первой невыполненной задаче'
                onClick={() => firstIncompleteTaskRef.current?.scrollIntoView({behavior: 'smooth'})}
            />
            <TodoList/>
        </div>
    )
}

export default Todo
