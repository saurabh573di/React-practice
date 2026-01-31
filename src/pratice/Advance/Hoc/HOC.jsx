import React from 'react'
import { useState } from 'react'

const HOC = (Component) => {
    return function newComponent(){

        const[count,setCount]=useState(0)
        function updateCount(){
            setCount(prev=>prev+1)
        }
   
  return (
    <>
 <div>
        <h1>hoc</h1>
     <div  className={ "bg-red-500"}onClick={updateCount} > butooooonnnnnn</div>

        <Component prop={count}/>
    </div>
    </>
   
 
  )
}
 }

export default HOC


