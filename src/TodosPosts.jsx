import React, { useState,useEffect } from 'react'
import axios from "axios"
import Todos from './Todos';
import Posts from './Posts';
import NewTodo from './NewTodo';
import NewPost from './NewPost';

function TodosPosts(props) {
 
 const [todos,setTodos] = useState([]);

 const [posts,setPosts] = useState([]);

 const [addT,setAddT] = useState([true]);

 const [addP,setAddP] = useState([true]);
  
 useEffect(() => {
  axios.get("https://jsonplaceholder.typicode.com/todos")
    .then((resp) => setTodos(resp.data));

    axios.get("https://jsonplaceholder.typicode.com/posts")
    .then((resp) => setPosts(resp.data));

}, []);

const addTodo = () => {
  setAddT(false)
}

const addPost = () => {
  setAddP(false)
}

  return (
    <div>
      <div>
       Todos - User {props.idUser}
      <button onClick={addTodo} style={{background:"yellow"}}>Add</button>
      <div style={{border: "1px solid black", margin: "3px"}}>
          { addT&& 
              todos.filter((todo)=>todo.userId===props.idUser).slice(0, 3).map((todo) => (
                 <Todos key={todo.id} todoData={todo} />))
          }
          {!addT&&
            <NewTodo setAddT={setAddT} />
          }
        </div>
      
      </div>
      <div >
          Posts - User {props.idUser} 
      <button onClick={addPost} style={{background:"yellow"}}>Add</button> <br/>
      <div style={{border: "1px solid black",margin: "3px"}}>
           { addP&&
                posts.filter((post)=>post.userId===props.idUser).slice(0, 3).map((post) => (
                 <Posts key={post.id} postData={post} />))
           }
           {!addP&&
            <NewPost setAddP={setAddP}/>
           }

        </div>
      </div>
    </div>
  )
}

export default TodosPosts