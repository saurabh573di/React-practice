import { useState } from 'react'

import './App.css'
import { myRouting } from './pratice/Routing/Routing'
import { RouterProvider } from 'react-router-dom'
// import Child from './pratice/Advance/Hoc/Child'
import UseReuducerHook from './pratice/hooks/useReducerHook/useReuducerHook'

// import Callback from './pratice/performanceOptimization/useCallback/Callback'
import API from './pratice/api/API'

// import HOC from './pratice/Advance/Hoc/HOC'
// import CounterUSeMemo from './pratice/performanceOptimization/usememo/CounterUSeMemo'
function App() {

// const EnhancedComponent = HOC(Child)
  return (
    <>
{/* <RouterProvider router={myRouting}/> */}
{/* <EnhancedComponent/> */}
{/* <CounterUSeMemo/> */}
{/* <Callback/> */}
{/* <API/> */}
<UseReuducerHook/>
  
</>


  )
}

export default App
