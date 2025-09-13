import React from 'react';
import '../componentStyles/Footer.css';
import {Phone, Mail, GitHub, LinkedIn, Instagram, YouTube} from '@mui/icons-material';

function Footer() {
  return (
    <footer className='footer'>
      <div className='footer-container'>
        {/* Section1 */}
        <div className='footer-section contact'>
          <h3>Contact Us</h3>
          <p><Phone fontSize='small'/>Phone : +919889871987</p>
          <p><Mail fontSize='small'/>Email : mrransh2002@gmail.com</p>
        </div>
        {/* Section3 */}
        <div className='footer-section social'>
          <h3>Follow me</h3>
          <div className='social-links'>
            <a href='' target="_blank">
              <GitHub className='social-icon'/>
            </a> 
            <a href='' target="_blank">
              <LinkedIn className='social-icon'/>
            </a> 
            <a href='' target="_blank">
              <YouTube className='social-icon'/>
            </a> 
            <a href='' target="_blank">
              <Instagram className='social-icon'/>
            </a>  
          </div>
        </div>
        {/* Section3 */}
        <div className='footer-section about'>
          <h3>About</h3>
          <p>Welcome to ShopEasy, your one-stop destination for seamless online shopping. We bring you a wide range of quality products at the best prices, from fashion and electronics to home essentials and lifestyle accessories.

At ShopEasy, we believe shopping should be simple, secure, and enjoyable.</p>
        </div>
      </div>
      <div className='footer-bottom'>
        <p>&copy; 2025 Raj. All rights reserved. | Made with 🩵 by Raj</p>
      </div>
    </footer>
  )
}

export default Footer