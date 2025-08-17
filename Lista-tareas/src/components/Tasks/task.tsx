/*Crea un componente que permita:
Agregar nuevas tareas.
Marcar tareas como completadas.
Eliminar tareas.
Filtrar tareas (todas, completadas, pendientes)*/

import  { useState } from "react";
import "./task.css";

interface Task
{
    id: number;
    name: string;
    completed: boolean;
}


export  function Tasks() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState("");
    const [filter, setFilter] = useState<("all" | "completed" | "pending")>("all");

    const handleAddTask=()=>
    {
        if (newTask.trim() === "") return;
        const taskObj: Task=
        {
            
            id: Math.floor(Math.random() * 1000),
            name: newTask,
            completed: false
        }
        setTasks([...tasks, taskObj]);
        setNewTask("");
    }

    const handleTaskAsCompleted=(id:number)=>
    { 
        setTasks(tasks.map(task=> task.id===id? {...task,completed: task.completed===false?true: false} : task));
    }
    
    const handleDeleteTask=( id:number )=>
    {
        setTasks(tasks.filter(task=> task.id !== id));
    }

    const handleFilterTasks=(filterType: "all" | "completed" | "pending")=>
    {
        setFilter(filterType);
    }

    return (
        <div className="tasks-container">
            <h1>Tasks</h1>
            <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
            />
            <button className="add-task-button" onClick={handleAddTask}>Add Task</button>
            <div className="filter-buttons">
                <button onClick={() => handleFilterTasks("all")}>All</button>
                <button onClick={() => handleFilterTasks("completed")}>Completed</button>
                <button onClick={() => handleFilterTasks("pending")}>Pending</button>
            </div>
            <ul className="task-list">
                {
                    tasks.filter(task =>{
                        if (task.completed && filter === "completed") return true;
                        else if (!task.completed && filter === "pending") return true;
                        else if (filter === "all") return true;
                        return false;
                    })
                .map(task=>
                    (
                        <li key={task.id}>
                            <span className={task.completed?"task-text completed": "task-text"}>
                            {task.name}
                            </span>
                            <button className="button-task" onClick={() => handleTaskAsCompleted(task.id)}>Toggle</button>
                            <button className="button-task" onClick={() => handleDeleteTask(task.id)}>Delete</button>
                        </li>
                    )
                )}
            </ul>
        </div>
    );
}