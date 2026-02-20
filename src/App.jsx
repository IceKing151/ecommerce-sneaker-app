import { useState, createContext } from 'react'
import Body from './body';
import NavBar from './navBar';

 export const QuantityContext = createContext();
export var addtoCartContext = createContext();


function App() {
   let [cartItem, setCartItem] = useState([]);
 const [quantity, setQuantity] = useState(0);
   var [addedToCart, setAddedToCart] = useState(false);

  return (
    <>
    <QuantityContext.Provider value={{quantity, setQuantity}}>
    <addtoCartContext.Provider value={{ addedToCart, setAddedToCart }}>
      <NavBar cartItem={cartItem} setCartItem={setCartItem}/>
      <Body cartItem={cartItem} setCartItem={setCartItem}/>
    </addtoCartContext.Provider>
    </QuantityContext.Provider>
    </>
  )
}

export default App;
