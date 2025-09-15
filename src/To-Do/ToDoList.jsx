import { useEffect, useState} from 'react'
import './ToDo.css'

export default function ToDoList(){


const [task, setTask] = useState( () =>{
    const storedTask = localStorage.getItem('tasks')
    return storedTask ? JSON.parse(storedTask) : []
} )


useEffect( () => {
    localStorage.setItem('tasks', JSON.stringify(task))
}, [task] )

    function remove(indexToremove){
        setTask(t => t.filter( (_, idx) => idx !== indexToremove))
    }
    const [newtask, setNewtask] = useState('')

    function add(){
        if(newtask == '') return
        setTask(t => [...t, {text: newtask, isCompleted: false}])
        setNewtask('')
    }

    function toggleComplete(indexCompleted){
        setTask( t =>
            t.map( (element, index) =>
                index === indexCompleted ?
                {...element, isCompleted: !element.isCompleted}
                : element

            )
         )
    }

    return(
        <div className='To-Do' >
            <h1>To-Do List</h1>
            <div className="input">
            <input type="text" id='inp' placeholder='Enter task... '  onKeyDown={ (e) => {
                if(e.key == 'Enter'){
                    add()
                }
            }  }        
            onChange={ (e) => setNewtask(e.target.value) } value={newtask} />
            <button id='add' onClick={add} >Add</button>
            </div>
            <ul>
                {task.map( (item, index) => (
                    <li key={index} onClick={() => toggleComplete(index)} className= {item.isCompleted ? "completed": "notCompleted"}  > <span> {item.text} </span>
                    <button  id='del' onClick={ (e) =>{
                        e.stopPropagation()
                        remove(index)
                     }}
                    >Delete</button>
                     </li>
                ) )}
            </ul>
        </div>
    )
}