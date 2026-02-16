import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { increment,decrement } from './features/CounterSlice'
const Counter = () => {

    const count = useSelector((state)=>state.myCounter.count)
    const dispatch = useDispatch()
  return (
<>
<h1>count val is :{count}</h1>

<button onClick={()=>dispatch(increment())}>increment </button>

</> 

)
}

export default Counter