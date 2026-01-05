import { useRef, useState } from "react";

function PractofUseRef() {

  const countRef = useRef(0);
  const [stateCount, setStateCount] = useState(0);

  function increaseRef() {
    countRef.current = countRef.current + 1;
    console.log("Ref count:", countRef.current);
  }

  function increaseState() {
    setStateCount(stateCount + 1);
  }

  return (
    <div>
      <p>State count: {stateCount}</p>
      <p>Ref count: {countRef.current}</p>
      <button onClick={increaseState}>Increase State</button>
      <button onClick={increaseRef} style={{ marginLeft: '30px' }}>Increase Ref</button>
    </div>
  );
}
export default PractofUseRef;