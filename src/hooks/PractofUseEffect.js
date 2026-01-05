import React, { useEffect, useState } from 'react';

const PractofUseEffect = () => {
    const [city,setCity] = useState("Hyderabad"); 

    useEffect(() => {
       
        alert("useEffect called" + {city});
        if (city === "Hyderabad") {
        
            setCity("Bangalore");
        }   
        else {
           
                setCity("Pune");
            }
    }, []);
    
    

    return (
        <div> 
            <p> I live in {city}    </p>  </div>

    );
}
export default PractofUseEffect;
