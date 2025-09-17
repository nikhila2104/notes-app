function Employee(props){
const clickme =()=>alert (`hello from ${props.name}`);


    return (
        <>
        <h1>
                hello how are you {props.name}

        </h1>
        <button onClick={clickme}>{props.label}</button>
           
        
        </>

    );
    

}
export default Employee;