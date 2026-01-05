
import React from "react";

function Button({label, type}){
    const buttonStyle = {
        backgroundColor: type === "primary" ? "#007bff" : "#6c757d",
        color: "#fff",
        padding: "10px 20px",
        margin: "5px",
        marginTop: "50px",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
       

            };
    return (
    
    <button style={buttonStyle}>{label}</button>
    );

}
export default Button;
