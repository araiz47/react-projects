export default function Button(){
   function handleClick(){
    console.log('Liked !');
   }
   return <button onClick={handleClick}>Click Me</button>
}