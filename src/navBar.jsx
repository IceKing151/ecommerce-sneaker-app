import './styles.css'
import cartIcon from '../images/icon-cart.svg';
import avatar from '../images/image-avatar.png';
import { useState, useEffect, useContext } from 'react';
import { QuantityContext } from './App';
import { addtoCartContext } from './App';

const NavBar = function ({ cartItem, setCartItem }) {
  let [border, setBorder] = useState(false);
  //  const [showCart, setShowCart] = useState(false);

  function toggleBorder() {
    setBorder(b => !b);
    //  setShowCart(s => !s);
  }

  const {addedToCart, setAddedToCart} = useContext(addtoCartContext);

  let { quantity, setQuantity } = useContext(QuantityContext);

  const Clear = () => {
    setCartItem('');
    setQuantity(0)
    setBorder(b => !b);
    setAddedToCart(false);
  }

  return (
    <>
      <div className="navbar-container">


        <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
          <div className="container-fluid">
            {/* Brand */}
            <a className="navbar-brand fw-bold" href="#">
              <h1>sneakers</h1>
            </a>

            {/* Toggler button */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Navbar links */}
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Collections
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Men
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Women
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    About
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <div className='dropdown'>
          <img src={cartIcon} alt="" className='cart-icon' onClick={toggleBorder} />
        
          {addedToCart && (<span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
           {quantity}
          </span>)}

          <section className='cart-box' style={{ display: border ? 'inline-block' : 'none' }}>
            <h4 className='cart-title'>Cart</h4>

            <hr />
            {cartItem !== '' ? <p className='cart-text'>{cartItem}</p> : <p className='cart-text'>Your cart is empty</p>}

            <button className='checkoutBtn' onClick={Clear}>Checkout</button>
          </section>
        </div>

        <img src={avatar} alt="" className='avatar' />
      </div>

      <hr />
    </>
  )
}

export default NavBar;