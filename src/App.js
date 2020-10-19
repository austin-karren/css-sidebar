import React from 'react';
import './App.css';
import './Components/Navbar/navbar.css'
import NavBar from './Components/Navbar/Navbar';
import routes from './routes';

const App = (props) => {
  return(
    <div className='App'>
      <NavBar />
      <main>
        {routes}
      </main>
    </div>

  )
}

export default App;
