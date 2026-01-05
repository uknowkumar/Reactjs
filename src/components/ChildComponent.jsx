const ChildComponent = ({Person}) => {
    return ( 
        <>
        <h2>Hello {Person.userId} </h2>
        <h2>Hello {Person.username} </h2>
        </>
     

);
}
export default ChildComponent