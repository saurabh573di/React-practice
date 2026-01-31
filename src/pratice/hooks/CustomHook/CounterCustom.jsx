import React from 'react'
import { useState } from 'react'
const useCounterCustom = (initialval) => {

    const [state,setState]=useState(initialval)

    function update(){
        setState(prev=>prev+1)
    }
    return[state,update]
}

export default useCounterCustom