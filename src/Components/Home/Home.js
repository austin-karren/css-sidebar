import React from 'react';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';
import './Home.css';
import { Link } from 'react-router-dom';
// import '../../../public/Austin-Karren.png';

const useStyles = makeStyles({
   root: {
      color: 'white',
      border: 'white',
   },
   label: {
      textTransform: 'capitalize',
   },
});

const Home = props => {
   const classes = useStyles();
   return(
      <React.Fragment>
         <div className='portrait-box'>
            <img src='Austin-Karren.png' alt='Austin Karren' id='portrait'/> 
         </div>
         <Typography variant='h2' component='h1' style={{fontWeight: 'bold', color: 'currentColor'}}>
            Hi,<br/>I'm Austin,<br/>web developer.
         </Typography>
         <Typography variant='subtitle1' component='sub'>
            Full Stack / React Developer
         </Typography>
         <section className='button-box'>
            <Link className='contact-button'>
               <Typography variant='body1' component='label' style={{letterSpacing: '3px', textTransform: 'uppercase',}}>
                  Contact Me
               </Typography>
            </Link>
         </section>
      </React.Fragment>
   )
}

export default Home;