import React from 'react'
import { memo } from 'react'

const Child3 = React.memo(({ handleClick }) => {
  console.log("Child rendered");
  return <button onClick={handleClick}>Click Me</button>;
});


export default Child3