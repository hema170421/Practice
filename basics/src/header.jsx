import React from 'react';
import './header.css'
import image from './image.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';

const Header = () => {
  return (
    <div>
      <nav>
        <h1>REACT</h1>
        <div className='search'>
          <input type="text" placeholder='Search..' name='search' />
          <FontAwesomeIcon icon={faSearch} className="search-icon" />
        </div>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
      <img src={image} alt="img" />

    </div>
  );
}

export default Header;
