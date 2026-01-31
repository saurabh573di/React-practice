import React from 'react'
import Child3 from './Child3'
import { useState,useCallback } from 'react'

const Callback = () => {

    const [count,setCount] = useState(0)
  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []); // dependency array is empty, function will never be recreated



  return (
   <div>
      <h1>Count: {count}</h1>
      <Child3 handleClick={increment} />
    </div>

  )
}

export default Callback