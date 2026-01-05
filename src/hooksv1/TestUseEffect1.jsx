import React, { useEffect } from "react";

function TestUseEffect1() {
    
    useEffect(() => {
        console.log("useEffect1 - Component Mounted");

        return () => {
            console.log("useEffect1 - Component Unmounted");
        }

    }, []); // Empty dependency array

   
    return (
        <div>
           <h1> TestUseEffect1 Component </h1>
        </div>  
    );
}
export default TestUseEffect1;