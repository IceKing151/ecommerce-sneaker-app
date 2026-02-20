import canvas1 from '../images/image-product-1.jpg';
import canvas1t from '../images/image-product-1-thumbnail.jpg';
import canvas2t from "../images/image-product-2-thumbnail.jpg";
import canvas3t from '../images/image-product-3-thumbnail.jpg';
import canvas4t from '../images/image-product-4-thumbnail.jpg';
import plusIcon from '../images/icon-plus.svg';
import minusIcon from '../images/icon-minus.svg';
import cartIcon from '../images/icon-cart.svg';
import './styles.css';
import { createContext, useContext, useEffect, useState } from 'react';
import Modal from './modal';
import { QuantityContext } from './App';
import { addtoCartContext } from './App';

const Body = ({cartItem, setCartItem}) => {
   
   const sneaker = [{name:'Fall  limited Edition Sneakers', price: 125.00}]
   
   const [showModal, setShowModal] = useState(false);
   let {quantity, setQuantity} = useContext(QuantityContext);

   var {addedToCart, setAddedToCart} = useContext(addtoCartContext);

   const increaseQty = () => {
     setQuantity(prev => prev + 1);
    //  let newQty = quantity + 1;
    //   addToCart(newQty);
   }

   const decreaseQty = () => {
     setQuantity(prev => {const newQty = prev ? prev - 1 : 0; 

      if (addedToCart) {
        if (newQty > 0) {
          const s = sneaker[0];
          setCartItem(`${s.name} x${newQty} $${s.price * newQty}`);
        } else {
          setCartItem('Your cart is empty');
          setAddedToCart(false);
        }
      }
      return newQty;
    });
     
      // let newQty = quantity - 1;
      // addToCart(newQty)
     if (cartItem == '') {
       setAddedToCart(false);
     }  
     else {
      setAddedToCart(true);
     }
   //   if (quantity == 0) {
   //     setCartItem('');
   //   }
   }

   function addToCart (newQty) {

     if (quantity > 0) {setCartItem(sneaker.map((s) => `${s.name} x${quantity} $${s.price * quantity}`));
       setAddedToCart(true);
   }

  //  else if (newQty > 0) {
  //   setCartItem(sneaker.map((s) => `${s.name} x${newQty} $${s.price * newQty}`));
  //      setAddedToCart(true);
  //  }

     else {setCartItem('Your cart is empty');
         setAddedToCart(false);
     }
   }

  
   useEffect (() => {addToCart()}, []);
   console.log(cartItem);
   

    return (
    <>
    <div className='big-flex'>
       <section className='half-one'>
         <img src={canvas1} alt="" className='canvas1' onClick={() => setShowModal(true)}/>
         {showModal && <Modal onClose={() => setShowModal(false)}/>}

         <div className='thumbnail-flex'>
            <em><img src={canvas1t} className='canvas-thumbnail'></img> </em>
            <em><img src={canvas2t} className='canvas-thumbnail'></img></em>
            <em><img src={canvas3t} className='canvas-thumbnail'></img></em>
            <em><img src={canvas4t} className='canvas-thumbnail'></img></em>
         </div>
       </section>    
       <section>
         <h6>SNEAKER COMPANY</h6>

         <h1>Fall Limited Edition Sneakers</h1>

         <p>These low profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand anything the weather can offer.
         </p>

      <div className='pricesNrate'>
         <span className='price-span'>$125.00</span>
         <span>50%</span>

         <del>$250.00</del>
      </div>

      <div className='bottom-buttons'>
        <div className='select-quantity-btn'>
         <img src={minusIcon} alt="" className='minusIcon' onClick={decreaseQty}/>
         <span>{quantity}</span>
         <img src={plusIcon} alt="" className='plusIcon' onClick={increaseQty}/>
        </div>

        <div className='addToCart-btn' onClick={addToCart}>
          <img src={cartIcon} alt="" className='cartIcon'/>
          Add to Cart
         </div>
       </div> 
       </section>
      </div>
 </>
 )
}
export default Body