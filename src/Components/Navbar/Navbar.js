import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.css'
import GitHubIcon from '@material-ui/icons/GitHub';
import LinkedInIcon from '@material-ui/icons/LinkedIn';

const Navbar = props => {

   return(
      <React.Fragment>
         <nav className='navbar'>
            <ul className='navbar-nav'>
               <li className='logo'>
                  <Link href='#' className='nav-link' to='/'>
                     <span className='link-text'>Austin Karren</span>
                     <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24" fill="currentColor"><g>
                        <rect fill="none" /></g><g><g>
                        <polygon points="15.5,5 11,5 16,12 11,19 15.5,19 20.5,12" class="fa-primary"/>
                        <polygon points="8.5,5 4,5 9,12 4,19 8.5,19 13.5,12" class="fa-secondary"/></g></g>
                     </svg>
                  </Link>
               </li>
               <li className='nav-item'>
                  <Link className='nav-link' to='/'>
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M0 0h24v24H0V0z" fill="none" class='fa-secondary'/>
                        <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm5 15h-2v-6H9v6H7v-7.81l5-4.5 5 4.5V18z" class='fa-secondary'/>
                        <path d="M7 10.19V18h2v-6h6v6h2v-7.81l-5-4.5z" opacity=".3" class='fa-secondary'/>
                     </svg>
                     <span className='link-text'>Home</span>
                  </Link>
               </li>
               <li className='nav-item'>
                  <Link className='nav-link' to='/about'>
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill='currentColor'>
                        <path d="M0 0h24v24H0V0z" class='fa-primary' fill="none"/>
                        <circle cx="12" cy="8" opacity=".3" r="2" class='fa-secondary'/>
                        <path d="M12 15c-2.7 0-5.8 1.29-6 2.01V18h12v-1c-.2-.71-3.3-2-6-2z" opacity=".3" class='fa-secondary'/>
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 7c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4zm6 5H6v-.99c.2-.72 3.3-2.01 6-2.01s5.8 1.29 6 2v1z" class='fa-secondary'/>
                     </svg>
                     <span className='link-text'>About</span>
                  </Link>
               </li>
               <li className='nav-item'>
                  <Link class='nav-link' to='/skills'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill='currentColor'>
                     <path d="M0 0h24v24H0V0z" fill="none"/>
                     <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" class='fa-secondary'/>
                  </svg>
                     <span className='link-text'>Skills</span>
                  </Link>
               </li>
               <li className='nav-item'>
                  <Link className='nav-link' to='/portfolio'>
                     <svg xmlns="http://www.w3.org/2000/svg" enableBackground="new 0 0 24 24" viewBox="0 0 24 24" fill='currentColor'>
                        <g>
                           <rect fill="none" height="24" width="24"/>
                           </g><g><g/>
                           <g>
                              <rect height="1" opacity=".3" width="4" x="10" y="18" class='fa-secondary'/>
                              <rect height="1" opacity=".3" width="4" x="10" y="16" class='fa-secondary'/>
                              <path d="M12,3c-0.46,0-0.93,0.04-1.4,0.14C7.84,3.67,5.64,5.9,5.12,8.66c-0.48,2.61,0.48,5.01,2.22,6.56 C7.77,15.6,8,16.13,8,16.69V19c0,1.1,0.9,2,2,2h0.28c0.35,0.6,0.98,1,1.72,1s1.38-0.4,1.72-1H14c1.1,0,2-0.9,2-2v-2.31 c0-0.55,0.22-1.09,0.64-1.46C18.09,13.95,19,12.08,19,10C19,6.13,15.87,3,12,3z M14,19h-4v-1h4V19z M14,17h-4v-1h4V17z M15.31,13.74c-0.09,0.08-0.16,0.18-0.24,0.26H8.92c-0.08-0.09-0.15-0.19-0.24-0.27c-1.32-1.18-1.91-2.94-1.59-4.7 c0.36-1.94,1.96-3.55,3.89-3.93C11.32,5.03,11.66,5,12,5c2.76,0,5,2.24,5,5C17,11.43,16.39,12.79,15.31,13.74z" class='fa-secondary'/>
                           </g>
                           <g>
                              <rect height="3" width="1" x="11.5" y="11" class='fa-secondary'/>
                              <rect height="3" transform="matrix(0.7071 -0.7071 0.7071 0.7071 -4.0312 10.8536)" width="1" x="10.59" y="8.79" class='fa-secondary'/>
                              <rect height="3" transform="matrix(-0.7071 -0.7071 0.7071 -0.7071 14.7678 26.7028)" width="1" x="12.41" y="8.79" class='fa-secondary'/>
                           </g>
                        </g>
                     </svg>
                     <span className='link-text'>My Work</span>
                  </Link>
               </li>
               <li className='nav-item small-display-none'>
                  <Link className='nav-link' to='/contact'>
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M0 0h24v24H0V0z" fill="none"/>
                        <path d="M20 6H4l8 4.99zM4 8v10h16V8l-8 5z" opacity=".3" class='fa-secondary' fill='currentColor'/>
                        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 2l-8 4.99L4 6h16zm0 12H4V8l8 5 8-5v10z" class='fa-secondary' fill='currentColor'/>
                     </svg>
                     <span className='link-text'>Contact</span>
                  </Link>
               </li>
               <li className='nav-item small-display-none'>
                  <li class='nav-item-secondary'>
                     <a className="nav-link small-display-none" href='https://www.linkedin.com/in/austin-karren/'>
                        <LinkedInIcon />
                        <span className='link-text'>Linkedin</span>
                     </a>
                  </li>
                  <li class='nav-item-secondary small-display-none'>
                     <a className="nav-link" href='https://github.com/Austin-Karren'>
                        <GitHubIcon />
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