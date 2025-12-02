import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav>
      <div className='imageWrapper'>
        <img src="./Logo.png" alt="" />
      </div>

      <div className='nav-links'>
        {["Home", "Shop", "About Us", "FAQ", "Blog", "Contact Us"].map((link, key) => (
          <a className='link' key={key} href="">{link}</a>
        ))}
      <div className='bag'>
        <img src="./bag.png" alt="" />
      </div>
      </div>


    </nav>
  )
}

export default Navbar