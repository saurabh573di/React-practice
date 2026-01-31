import React from 'react'
import { useReducer } from 'react'


function reducerFunc(prevState,action){
  console.log("action and prevstate is ",action,prevState)
switch(action.type){
  case "increment":
  return {count:prevState.count+action.payload,arr: [...prevState.arr, 5]}

//  case "decrement":
//   return prevState-1
}


}

const UseReuducerHook = () => {
    let initalValue={count:0,arr:[]}

  const [state,dispatch]= useReducer(reducerFunc,initalValue)


  return (
    <>
    
    <h1>{initalValue.count}</h1>
     <h1>{state.count}</h1>
          <h1>{state.arr}</h1>

    <button className='bg-red-500 p-6 m-5' onClick={()=>dispatch({type:"increment",payload:5})}>incremet</button>
    <button className='bg-blue-500 p-6 m-5'>decrement </button>
    <h1>hello saurabh </h1>

    </>
  )
}

export default UseReuducerHook