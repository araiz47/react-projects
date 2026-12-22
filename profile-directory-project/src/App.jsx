import './App.css'
import ProfileCard from './ProfileCard'
import { people } from './People';

function App() {
  const cards = people.map(person =>(
    <ProfileCard key={person.id}
    name={person.name}
    role={person.role}
    bio={person.bio}
    imageUrl={person.imageUrl}
    tagList={person.tagList}
    />

  ));

 return(
  <>
  <div className='profile-list'>
    {cards}
  </div>
  </>
 );
}

export default App
