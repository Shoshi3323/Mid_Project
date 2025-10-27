import React from 'react'
import { useState } from "react"

function NewTodo(props) {
  return (
    <div style={{margin: "10px" , padding: "10px"}}>
        Title: <input type='text'></input><br/>
       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "5px" }}>
        <button onClick={() => props.setAddT(true)}>Censle</button>
        <button>Add</button>
        </div>
    </div>
  )
}

export default NewTodo