import React, { useState } from 'react'

function Todos(props) {

  const [isCompleted,setIsCompleted] = useState(props.todoData.completed) 
   
  const markCompleted = () => {
    return(
        setIsCompleted(true)
        ) 
  }

  return (
    <div style={{border: "1px solid purple", padding: "10px", margin: "10px"}}> 
         title: {props.todoData.title} <br/>
        <div >
         completed: {isCompleted ? "True" :"Falce"}  
          {!isCompleted&&(
        <button onClick={markCompleted}  style={{background:"yellow"}}>Mark Completed</button>
        )}</div>
    </div>
  )
}

export default Todos