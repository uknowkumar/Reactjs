import React, { useState } from 'react';

function PractofUseState() {
    
    const [car, setCar] = useState({
        brand: 'Ford',
         model: 'Mustang', 
         year: 1964 }); 
         
    const updateCar = () => {
        setCar( prevCar => {
            return { ...prevCar, model: 'Honda' }
        });
    }

    return (
        <>
        <p> I have a car brand <b>{car.brand}</b> and car model is <b>{car.model}</b> </p>
        <button  onClick={() => updateCar()}> Update Car Model </button>
        </>   
    );
    }
export default PractofUseState;