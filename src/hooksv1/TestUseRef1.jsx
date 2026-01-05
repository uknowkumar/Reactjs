import { useRef, useState } from "react";

function TestUseRef1() {
    
     const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <div>
        <p>Focus the input field using useRef</p>
      <input ref={inputRef} type="text" />
      <button onClick={handleClick}>Focus Input</button>
    </div>
  );
}

export default TestUseRef1;
