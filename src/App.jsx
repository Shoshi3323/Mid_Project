import { useState,useEffect } from "react"
import User_List from "./User_List"
 import axios from "axios"

function App() {
  
 
  const [users,setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [adduser,setAddUser]= useState(true)
  
  
  //פונקציה שקולטת את כל הנתונים מהקישור

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((resp) => setUsers(resp.data));
  }, []);

 


  return (
   
      <div>
       <div style={{display: "flex", alignItems: "center", gap: "5px", marginBottom: "3px"}}>
         <h3>Search</h3>

         <input onChange={(e) => setSearchTerm(e.target.value)} id="input" type="text" />

         <button  style={{background:"yellow"}}>Add</button>
         </div>  
         
       
        <div> 
           { users.map((user)=>
                 (user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                 user.email.toLowerCase().includes(searchTerm.toLowerCase())) ? (
                 <User_List key={user.id} usersData={user} />
               ) : null
            )}
        </div>
     
        
         
      </div>
     
   
  )
}

export default App
