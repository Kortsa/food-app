import React from "react";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import "./Cart.css";
import { useNavigate } from "react-router-dom";

export const Cart = () => {
  const { CartItems, food_list, removeFromCart, getTotalCartAmount } =
    useContext(StoreContext);

  const navigate = useNavigate();

  const navigateToPlaceorder = () => {
    navigate("/placeorder");
  };
  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (CartItems[item._id] > 0) {
            return (
              <div>
                <div className="cart-items-title cart-items-item">
                  <img src={item.image} alt="" />
                  <p>{item.name}</p>
                  <p>GHS {item.price}</p>
                  <p>{CartItems[item._id]}</p>
                  <p>GHS {CartItems[item._id] * item.price}</p>
                  <p onClick={() => removeFromCart(item._id)} className="cross">
                    x
                  </p>
                </div>
                <hr />
              </div>
            );
          }
        })}
      </div>

      {/* cart items div ends here  */}

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>GHS {getTotalCartAmount()}</p>
            </div>

            <hr />

            <div className="cart-total-details">
              <p>Delivery Charges</p>
              <p>GHS {getTotalCartAmount() === 0 ? 0 : 10}</p>
            </div>

            <hr />

            <div className="cart-total-details">
              <p>Total</p>
              <p>
                GHS {getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 0}
              </p>
            </div>
          </div>

          <button onClick={() => navigateToPlaceorder()}>
            Proceed To Checkout
          </button>
        </div>



        <div className="cart-promocode">
          <div>
            <p>Enter promo code here</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder="Promo code" />
              <button>Submit</button>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};
