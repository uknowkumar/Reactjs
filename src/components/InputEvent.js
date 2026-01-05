import React, { useState } from 'react';
function InputEvent() {
    
    const [inputValue, setInputValue] = useState("Hellow World");

    const handleChange = (event) => {
        setInputValue(event.target.value);
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        alert(`You entered: ${inputValue}`);
        setInputValue("");
    }
    
    return (
        <div>
            <form className="form-container" action="" onSubmit={handleSubmit}>
            <input className="input-gap" type="text" value={inputValue} onChange={handleChange}/>
            <button type="submit">Submit</button>
        </form>
        </div>
    )
    
}

export default InputEvent;