import React, { useState, useEffect } from "react";

function TestUseEffect() {
    
    const [count, setCount] = useState(10);
    const[age,setAge]=useState(25);

    const incrementCount = () => {
        setCount(count + 1);
    };
    const incrementAge = () => {
        setAge(age + 1);
    };

    useEffect(() => {
        console.log("useEffect - Component Mounted");
    }, []); // Empty dependency array

    useEffect(() => {
        console.log("useEffect - count Updated");
    }, [count]); // Dependency array with count     

    useEffect(() => {
        console.log("useEffect - age Updated");
    }, [age]); // Dependency array with age    

    useEffect(() => {
        console.log("useEffect - Component Mounted or count/age Updated");
        document.title = `You clicked ${count} times and age is ${age}`;
    }, [count,age]); // Dependency array    

    return (
        <div>
            <p>count : {count}</p>
            <button onClick={incrementCount}>
                Increment Count
            </button>
            <p>age : {age}</p>
            <button onClick={incrementAge}>
                Increment Age
            </button>

        </div>  
    );
}
export default TestUseEffect;
