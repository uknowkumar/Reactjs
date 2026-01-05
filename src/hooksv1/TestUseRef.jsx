import { useRef, useState } from "react";

const list = [];


function TestUseRef() {
   
    const userRef = useRef({name: 'John', age: 30});   

    const [stateCount, setStateCount] = useState(0);

    const increment = () => {
        setStateCount(stateCount + 1);
    };

    list.push(userRef);
    
    if(list.length === 2) {
        console.log('List:', list[0] === list[1]);
        
    }

    return (
        <div>
            <p>Count: {stateCount}</p>
            <button onClick={increment}>Increment</button>
        </div>
    );
}
export default TestUseRef;


