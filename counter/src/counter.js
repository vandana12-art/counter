import React from 'react'
import {useState} from "react"
function Counter() {
    const[count,setcount]=useState(0)
    const increment=()=>{
        setcount(count+1)
    }
    const decrement=()=>{
        setcount(count-1)
    }
    const reset=()=>{
        setcount(0)
    }


  return (
    <div>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button> 
        <button onClick={reset}>Reset</button>
        <p>Count:{count}</p>
    
    </div>
  )
}

export default Counter
