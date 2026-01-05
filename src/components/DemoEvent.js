function DemoEvent() {
    

    const handleEvent = () => {
       alert("I am clicked");
    }

    return (
        <button onClick={handleEvent}>Click Me</button>
    );
}

export default DemoEvent;