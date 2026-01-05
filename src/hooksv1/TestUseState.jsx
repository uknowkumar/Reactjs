import React, { useState } from 'react';


function TestUseState() {
    
    const [count, setCount] = useState(0); 
    const [decrementCount, setDecrementCount] = useState(0);
    const [user, setUser] = useState({ name: 'John', age: 30 });

    const updateUserAge = () => {
       
        setUser({ ...user, age: user.age + 1 });   
    }

    const increment = () => {
        console.log("Increment function called", count);   
        setCount(count + 1);
        console.log("Increment function ended", count);
    };  
    
    const decrement = () => {
        console.log("Decrement function called", decrementCount);    
        setDecrementCount(decrementCount - 1);
        console.log("Decrement function ended", decrementCount);
    };

    return (
        <div>
            <p> Increment count =  {count}  </p>
            <button onClick={increment}>Increment</button>

            <p> Decrement count =  {decrementCount}  </p>
            <button onClick={decrement}>Decrement</button>
            <p> User Name: {user.name}, Age: {user.age} </p>
            <button onClick={updateUserAge}>Increase Age</button>   
        </div>
    );
}
export default TestUseState;
