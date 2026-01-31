import React, { useState, memo ,useMemo} from "react";
import child2 from "./child2";

const CounterUSeMemo = () => {
   const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  console.log(" COMPONENT rendered");

  // useMemo to memoize an expensive calculation
  const doubled = useMemo(() => {
    console.log("Calculating doubled...");
    return count * 2;
  }, [count]); // only recalculates when count changes

  return (
    <div>
      <h1>Count: {count}</h1>
      <h2>Doubled: {doubled}</h2>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something"
      />
    </div>
  );
}


export default CounterUSeMemo