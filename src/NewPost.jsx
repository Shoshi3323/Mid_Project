import React from 'react'

function NewPost(props) {
  return (
    <div style={{margin: "10px" , padding: "10px"}}>
        Title: <input type='text'></input><br/>
        Body: <input type='text'></input><br/>
       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "5px" }}>
        <button onClick={() => props.setAddP(true)}>Censle</button>
        <button>Add</button>
        </div>
    </div>
  )
}

export default NewPost