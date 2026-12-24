function Button({onClick, children}){
    return(
        <button onClick={onClick}>
            {children}
        </button>
    );
}

function PlayButton({movieName}){
    function handlePlayClick(){
        alert(`Playing ${movieName} !`);
    }
    return(
        <Button onClick={handlePlayClick}>
            Play "{movieName}"
        </Button>
    );
}

function UploadButton(){
    return(
        <Button onClick={()=> alert('Uploading')}>
            Upload Image
        </Button>
    );
}

export default function Toolbar2(){
    return(
        <div>
            <PlayButton movieName={"Avengers Doomsday"}></PlayButton>
            <UploadButton/>
        </div>
    );
}