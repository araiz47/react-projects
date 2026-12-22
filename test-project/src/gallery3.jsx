/*export default function Avatar(){
    const avatar = 'https://react.dev/images/docs/scientists/7vQD0fPs.jpg';
    const description =  'Gregorio Y. Zara';
    return(
        <img className="avatar"
        src={avatar}
        alt={description}
        />
    );
}*/

const person = {
    name: "Gregorio Y. Zara",
    theme:{
        backgroundColor: 'black',
        color: 'red'
    }
};

export default function ToDoList(){
    return(
        <div style={person.theme}>
            <h1>{person.name}'s ToDo's</h1>
            <img className="avatar"
             src="https://react.dev/images/docs/scientists/7vQD0fPs.jpg" 
             alt="Gregorio Y. Zara" 
            />
            <ul>
                <li>Improve the videophone</li>
                <li>Prepare aeronautics lectures</li>
                <li>Work on the alcohol-fuelled engine</li>
            </ul>
        </div>
    );
}