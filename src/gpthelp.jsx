import React, { useState } from 'react'


function User_List(props) {

   const [showOther,setShowOther] = useState(false);
   
   const [isDelete ,setIsDelete] = useState(true)
   
   const handleMouseEnter = () => {
    setShowOther (true);
   }

   const handleClick = () => {
    setShowOther (false);
   }

   const deleteUser = () => {
    setIsDelete(false)
   }


  return (
    
    isDelete&&(
       <div style={{border: "1px solid black",margin: "10px", padding: "10px", borderRadius: "8px",lineHeight: "2",display: "block", width: "220px" }}>
      
        ID: {props.usersData.id}<br/>
        Name:<input type="text" placeholder={props.usersData.name}/><br/>
        Email:<input type="text" placeholder={props.usersData.email}/><br/>
      
       <div style={{display: "flex", gap: "10px", marginTop: "10px" }}>
        <button onMouseEnter={handleMouseEnter} onClick={handleClick} style={{background:"grey"}}>Other Data</button>
        <button  style={{background:"yellow"}}>Update</button>
        <button onClick={deleteUser} style={{background:"yellow"}}>Delete</button>
        </div>

        {
            showOther&&(
             <div style={{border: "1px solid black",margin: "5px", padding: "10px" ,borderRadius: "8px"}}>
               Street: <input type='text' value={props.usersData.address.street}  style={{ width: "130px" }} ></input><br/>
               City: <input type='text'value={props.usersData.address.city} style={{ width: "130px" }}></input><br/>
               Zip Code: <input type='text' value={props.usersData.address.zipcode} style={{ width: "100px" }}></input><br/>
             </div>
                 )
       }

    </div>
  )

  )
}

export default User_List