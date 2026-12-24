import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Gallery from './gallery'
import { Profile } from './gallery'
import { Profile2 } from './gallery2'
import Gallery2 from './gallery2'
import Avatar from './gallery3'
import ToDoList from './gallery3'
import Pfp from './propspractice'
import Pfp2 from './scientists'
import Pfp3 from './scientistsCards'
import PackingList from './items'
import List from './scientistsapp'
import Tea from './tearecipe'
import Button from './button'
import Toolbar from './alertButton'
import Toolbar2 from './ButtonNew'
import App2 from './ButtonNew2'
function App() {
    return(
       <> 
       <Profile/>
        <Gallery/>
        <Gallery2/>
        <ToDoList/>
        <Pfp/>
        <Pfp2/>
        <Pfp3/>
        <List/>
        <Tea/>
        <Button/>
        <Toolbar/>
        <Toolbar2/>
        <App2/>
        </>
    );

   
}

export default App
