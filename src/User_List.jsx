import React, { useState } from 'react'
import axios from 'axios'
import TodosPosts from './TodosPosts';
import Other from './Other';



function User_List(props) {

  const idUser = props.usersData.id;

   const [showOther,setShowOther] = useState(false);
   
   const [isName ,setIsName] = useState(props.usersData.name);

   const [isEmail ,setIsEmail] = useState(props.usersData.email);

   const [isDelete ,setIsDelete] = useState(true)

   const [showTodo , setShowTodo] = useState(false)
   
   const handleMouseEnter = () => {
    setShowOther (true);
   }

   const handleClick = () => {
    setShowOther (false);
   }

   const updateUser = async ()=> {
    const resp = await axios.put(`https://jsonplaceholder.typicode.com/users/${props.usersData.id}`,{ ...props.usersData, name: isName, email: isEmail })
     console.log(resp.data)
   }


   const deleteUser = async ()=> {
    const resp = await axios.delete(`https://jsonplaceholder.typicode.com/users/${props.usersData.id}`)
     console.log(resp.data)
     setIsDelete(false)
}

const todosuser = () => {
  setShowTodo(prev => !prev);

}


 

  return (
    
    isDelete&&(
      <div style={{ display: "flex", gap: "20px", margin: "10px",alignItems: "flex-start" }}>
       <div style={{border: "1px solid black", padding: "10px", borderRadius: "8px",lineHeight: "2", width: "220px" , backgroundColor: showTodo ? "orange" : "white"  }}>
        <span onClick={todosuser}>
        ID:
        </span>
        {props.usersData.id}<br/>
        Name:<input onChange={(event) => setIsName(event.target.value)} type="text" placeholder={props.usersData.name}/><br/>
        Email:<input onChange={(event) => setIsEmail(event.target.value)} type="text" placeholder={props.usersData.email}/><br/>
      
       <div style={{display: "flex", gap: "10px", marginTop: "10px" }}>
        <button onMouseEnter={handleMouseEnter} onClick={handleClick} style={{background:"grey"}}>Other Data</button>
        <button onClick={updateUser} style={{background:"yellow"}}>Update</button>
        <button onClick={deleteUser} style={{background:"yellow"}}>Delete</button>
        </div>
     
        {
            showOther&&(
             <Other userData={props.usersData}/>
                 )
       }
    </div>
    
     { showTodo && (<div style={{border: "1px solid black", padding: "10px", borderRadius: "3px",   width: "270px", }}>
        <TodosPosts idUser={idUser}/></div> )
      }
    </div>
  )

  )
}

export default User_List