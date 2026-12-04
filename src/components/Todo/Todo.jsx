import {useContext} from 'react'
import AddTaskForm from '../AddTaskForm/AddTaskForm.jsx'
import SearchTaskForm from '../SearchTaskForm/SearchTaskForm.jsx'
import TodoInfo from '../TodoInfo/TodoInfo.jsx'
import TodoList from '../TodoList/TodoList.jsx'
import Button from '../Button/Button.jsx'
import {TasksContext} from '../../context/TasksContext.js'
import styles from './Todo.module.scss'

const Todo = () => {
    const {firstIncompleteTaskRef} = useContext(TasksContext)

    return (
        <div className={styles.todo}>
            <h1 className={styles.title}>Список задач</h1>
            <AddTaskForm styles={styles}/>
            <SearchTaskForm styles={styles}/>
            <TodoInfo styles={styles}/>
            <Button
                children='К первой невыполненной задаче'
                onClick={() => firstIncompleteTaskRef.current?.scrollIntoView({behavior: 'smooth'})}
            />
            <TodoList styles={styles}/>
        </div>
    )
}

export default Todo
