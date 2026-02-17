import React from "react";
import "./PlaceOrder.css";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";

export const PlaceOrder = () => {
  const { getTotalCartAmount } = useContext(StoreContext);
  return (
    <form className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>

        <div className="multi-fields">
          <input type="text" name="" id="" placeholder="First Name" />
          <input type="text" name="" id="" placeholder="Last Name" />
        </div>

        <input type="text" name="" id="" placeholder="Email Address" />
        <input type="text" name="" id="" placeholder="Street" />

        <div className="multi-fields">
          <input type="text" name="" id="" placeholder="Zip Code" />
          <input type="text" name="" id="" placeholder="Country" />
        </div>

        <input type="text" name="" id="" placeholder="Phone Number" />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>SubTotal</p>
              <p>GHS {getTotalCartAmount()}</p>
            </div>

            <div className="cart-total-details">
              <p>Delivery Charges</p>
              <p>GHS {getTotalCartAmount() === 0 ? 0 : 10}</p>
            </div>
            <hr />

            <div className="cart-total-details">
              <p>Total</p>
              <p>
                GHS {getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 10}
              </p>
            </div>
          </div>
          <button>Proceed to Payment</button>
        </div>
      </div>
    </form>
  );
};
