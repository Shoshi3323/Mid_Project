import React from 'react'

function Posts(props) {
  return (
    <div style={{border: "1px solid purple", padding: "10px", margin: "10px"}}>
      <strong><u>title:</u></strong> {props.postData.title} <br/>
      <strong><u>body:</u></strong> {props.postData.body}<br/>
    </div>
  )
}

export default Posts