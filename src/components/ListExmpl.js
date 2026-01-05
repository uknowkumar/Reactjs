import React from 'react';

function ListExmpl() {
    const items = ['Apple', 'Banana', 'Cherry', 'Date'];

    const users = [
        { id: 1, name: 'Alice' , age: 25},
        { id: 2, name: 'Bob', age: 30 },
        { id: 3, name: 'Charlie', age: 35 },
    ];  

   
    return (
        <div>
            <h2>Fruit List</h2>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>   
            <h2>User List</h2>  
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                       User name: {user.name} - Age: {user.age}
                    </li>
                ))}
            </ul>
        </div>
    );  
}

export default ListExmpl;