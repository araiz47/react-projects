export function Profile2(){
    return(
        <>
        <img
            src="https://react.dev/images/docs/scientists/yXOvdOSs.jpg"
            alt="Hedy Lamarr"
            className="photo"
        />
        <ul>
            <li>
                Invent new traffic lights
            </li>
            <li>
                Rehearse a movie scene
            </li>
            <li>
                Improve the spectrum technology
            </li>
        </ul>
        </>
        
    );
}

export default function Gallery2(){
    return(
     <section>
            <Profile2/>
        </section>
    );
}