import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.css'

const Navbar = props => {

   return(
      <React.Fragment>
         <nav className='navbar'>
            <ul className='navbar-nav'>
               <li className='logo'>
                  <Link href='#' className='nav-link'>
                     <span className='link-text'>Austin Karren</span>
                     <svg
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fad"
                        data-icon="angle-double-right"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 448 512"
                        class="svg-inline--fa fa-angle-double-right fa-w-14 fa-5x"
                     >
                        <g class="fa-group">
                        <path
                           fill="currentColor"
                           d="M224 273L88.37 409a23.78 23.78 0 0 1-33.8 0L32 386.36a23.94 23.94 0 0 1 0-33.89l96.13-96.37L32 159.73a23.94 23.94 0 0 1 0-33.89l22.44-22.79a23.78 23.78 0 0 1 33.8 0L223.88 239a23.94 23.94 0 0 1 .1 34z"
                           class="fa-secondary"
                        ></path>
                        <path
                           fill="currentColor"
                           d="M415.89 273L280.34 409a23.77 23.77 0 0 1-33.79 0L224 386.26a23.94 23.94 0 0 1 0-33.89L320.11 256l-96-96.47a23.94 23.94 0 0 1 0-33.89l22.52-22.59a23.77 23.77 0 0 1 33.79 0L416 239a24 24 0 0 1-.11 34z"
                           class="fa-primary"
                        ></path>
                        </g>
                     </svg>
                  </Link>
               </li>
               <li className='nav-item'>
                  <Link className='nav-link'>
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"
                           class="fa-primary"
                        />
                        <path d="M0 0h24v24H0z" fill="none"
                           class="fa-secondary"
                        />
                     </svg>
                     <span className='link-text'>Home</span>
                  </Link>
               </li>
               <li className='nav-item'>
                  <Link className='nav-link'>
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                     <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" class="fa-secondary"/>
                     <path d="M0 0h24v24H0z" fill="none" class="fa-secondary"/>
                     </svg>
                     <span className='link-text'>About</span>
                  </Link>
               </li>
               <li className='nav-item'>
                  <Link class='nav-link'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                     <path d="M0 0h24v24H0V0z" fill="none" 
                        class="fa-primary"
                     />
                     <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"
                        class="fa-primary"
                     />
                  </svg>
                     <span className='link-text'>Skills</span>
                  </Link>
               </li>
               <li className='nav-item'>
                  <Link className='nav-link'>
                  <svg xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 24 24" viewBox="0 0 24 24" fill="currentColor"><g><rect fill="none"/></g><g><g/>
                     <path d="M12,3c-0.46,0-0.93,0.04-1.4,0.14C7.84,3.67,5.64,5.9,5.12,8.66c-0.48,2.61,0.48,5.01,2.22,6.56C7.77,15.6,8,16.13,8,16.69 V19c0,1.1,0.9,2,2,2h0.28c0.35,0.6,0.98,1,1.72,1s1.38-0.4,1.72-1H14c1.1,0,2-0.9,2-2v-2.31c0-0.55,0.22-1.09,0.64-1.46 C18.09,13.95,19,12.08,19,10C19,6.13,15.87,3,12,3z M14,19h-4v-1h4V19z M14,17h-4v-1h4V17z M12.5,11.41V14h-1v-2.59L9.67,9.59 l0.71-0.71L12,10.5l1.62-1.62l0.71,0.71L12.5,11.41z" class="fa-secondary"/></g>
                     </svg>
                     <span className='link-text'>My Work</span>
                  </Link>
               </li>
               <li className='nav-item small-display-none'>
                  <Link className='nav-link'>
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
                           class="fa-primary"
                        />
                        <path d="M0 0h24v24H0z" fill="none"
                           class="fa-secondary"
                        />
                     </svg>
                     <span className='link-text'>Contact</span>
                  </Link>
               </li>
               <li className='nav-item small-display-none'>
                  <li class='nav-item-secondary'>
                     <a className="nav-link" href='https://www.linkedin.com/in/austin-karren/'>
                        <span className='link-text'>Linkedin</span>
                     </a>
                  </li>
                  <li class='nav-item-secondary'>
                     <a className="nav-link" href='https://github.com/Austin-Karren'>
                        <span className='link-text'>GitHub</span>
                     </a>
                  </li>
               </li>
            </ul>
         </nav>
      </React.Fragment>
   )
}

export default Navbar;