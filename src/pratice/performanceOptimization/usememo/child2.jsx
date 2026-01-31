import React from 'react'
import { useMemo } from 'react';

const child2 =React.memo(({ message }) => {
  console.log("Child rendered");
  return <p> message is :{message}</p>;
});

export default child2