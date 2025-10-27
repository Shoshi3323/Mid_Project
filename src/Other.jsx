import React from 'react'

function Other(props) {
  return (
    <div style={{border: "1px solid black",margin: "5px", padding: "10px" ,borderRadius: "8px"}}>
               Street: <input type='text' value={props.userData.address.street}readOnly  style={{ width: "130px" }} ></input><br/>
               City: <input type='text'value={props.userData.address.city}readOnly style={{ width: "130px" }}></input><br/>
               Zip Code: <input type='text' value={props.userData.address.zipcode}readOnly style={{ width: "100px" }}></input><br/>
             </div>
  )
}

export default Other