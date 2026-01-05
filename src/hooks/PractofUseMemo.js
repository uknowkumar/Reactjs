import { useState, useMemo } from "react";

function PractofUseMemo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const doubleCount = useMemo(() => {
    console.log("Calculating...");
    return count * 2;
  }, [count]); // only recalculates when count changes

  return (
    <>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something"
      />
      <p>Count: {count}</p>
      <p>Double: {doubleCount}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </>
  );
}
export default PractofUseMemo;