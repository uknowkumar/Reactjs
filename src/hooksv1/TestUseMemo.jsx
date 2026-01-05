import React, { useMemo, useState } from 'react';

function TestUseMemo() {
    
    const [count, setCount] = useState(0);
    const [number, setNumber] = useState(5);

    const square = useMemo(() => {
        console.log('Calculating square...');
        return number * number;
    }, [number]);

    return (
        <div>
            <p>square: {square}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setNumber(number + 1)}>Increment Number</button>
        </div>


    );
}
export default TestUseMemo;

