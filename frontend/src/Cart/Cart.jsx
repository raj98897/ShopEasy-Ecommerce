import React from "react";
import "../CartStyles/Cart.css";
import PageTitle from "../components/PageTitle";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";
import CartItem from "../Cart/CartItem.jsx";
import { Link, useNavigate } from "react-router-dom";

function Cart() {
  const { cartItems } = useSelector(state => state.cart);
  console.log(cartItems);
  
   const subtotal = cartItems.reduce((acc,item)=>acc+item.price*item.quantity,0);
   const tax = subtotal*0.18;
   const shippingCharges=subtotal>500?0:50;
   const total=(subtotal+tax+shippingCharges);
  const navigate=useNavigate();
   const checkoutHandler=()=>{
    navigate(`/login?redirect=/shipping`)
   }

  return (
    <>
    <Navbar />
    <PageTitle title="Your Cart" />
    {cartItems.length===0?(
      <div className="empty-cart-container">
        <p className="empty-cart-message">Your cart is empty</p>
        <Link to="/products" className="viewProducts">View Products</Link>
      </div>
    ):(<>
      
      
      <div className="cart-page">
        <div className="cart-items">
          <div className="cart-items-heading">Your Cart</div>
          <div className="cart-table">
            <div className="cart-table-header">
              <div className="header-product">Product</div>
              <div className="header-product">Quantity</div>
              <div className="item-total-heading">Item Total</div>
              <div className="header-action">Actions</div>
            </div>

            {/* Cart Item */}
            {cartItems && cartItems.map((item) => <CartItem item={item} key={item.product} />)}

            {/* <div className="cart-item">
              <div className="item-info">
                <img src="" alt="Product" className="item-image" />
                <div className="item-details">
                  <h3 className="item-name">Mobile</h3>
                  <p className="item-price">
                    <strong>Price: </strong>200/-
                  </p>
                  <p className="item-quantity">
                    <strong>Quantity: </strong>
                  </p>
                </div>
              </div>
            <div className="quantity-controls">
                <button className="quantity-button decrease-btn">-</button>
                <input
                  type="number"
                  value={1}
                  className="quantity-input"
                  readOnly
                  min="1"
                />
                <button className="quantity-button increase-btn">+</button>
              </div>

            <div className="item-total">
                <span className="item-total-price">₹200.00/-</span>
              </div>

            <div className="item-actions">
                <button className="update-item-btn">Update</button>
                <button className="remove-item-btn">Remove</button>
              </div>
          </div> */}
        </div>
      </div>
      

      {/* Price Summary */}
      <div className="price-summary">
        <h3 className="price-summary-heading">Price Summary</h3>
        <div className="summary-item">
          <p className="summary-label">Subtotal :</p>
          <p className="summary-label">₹{subtotal.toFixed(2)}</p>
        </div>

        <div className="summary-item">
          <p className="summary-label">Tax(18%) </p>
          <p className="summary-label">₹{tax.toFixed(2)}</p>
        </div>

        <div className="summary-item">
          <p className="summary-label">Shipping :</p>
          <p className="summary-label">₹{shippingCharges.toFixed(2)}</p>
        </div>

        <div className="summary-total">
          <p className="summary-label">Total </p>
          <p className="summary-label">₹{total.toFixed(2)}</p>
        </div>
        <button className="checkout-btn" onClick={checkoutHandler}>Proceed to Checkout</button>
      </div>
    </div>
      
    </>)}
    <Footer />
    </>
  );
}

export default Cart;
