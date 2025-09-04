import React from 'react'
import '../css/style.css'



function child(props) {
  return (
    <div>    
        <h1 className="head">hi {props.name} , Your Course is {props.course} from the department of {props.dept}.</h1>
        <p style={{color:'green', textAlign:'center',fontSize:'100px'}}>DASHBOARD</p>
    </div>
  )
}

export default child
