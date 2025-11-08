import { cart, getCartQuantity } from "../data/cart.js";
import { products } from "../data/products.js";
import {
  deliveryOption,
  getfoundMatchingOption,
} from "../data/deliveryOption.js";
import calculatePrice from "../checkout/utils/calculate-price.js";
import { newOrder } from "../data/orders.js";

export function renderPaymentSummary() {
  let itemsPrice = 0;
  let shippingCost = 0;

  let foundMatchingProduct;

  cart.forEach((cartItem) => {
    products.forEach((product) => {
      if (cartItem.productId === product.id) {
        foundMatchingProduct = product;
      }
    });
    itemsPrice += foundMatchingProduct.priceCents * cartItem.quantity;

    const foundMatchingOption = getfoundMatchingOption(cartItem);

    shippingCost += foundMatchingOption.priceCents;
  });

  const totalBeforeTax = itemsPrice + shippingCost;
  const estimatedTax = 0.1 * totalBeforeTax;
  const orderTotal = totalBeforeTax + estimatedTax;

  const paymentSummaryDiv = document.querySelector(".js-payment-summary");

  paymentSummaryDiv.innerHTML = `  <div class="payment-summary-title">
      Order Summary
     </div>

      <div class="payment-summary-row">
       <div>Items (${getCartQuantity()}):</div>
        <div class="payment-summary-money">
         $${calculatePrice(itemsPrice)}
        </div>
      </div>

      <div class="payment-summary-row">
       <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money">
         $${calculatePrice(shippingCost)}
        </div>
      </div>

      <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
         <div class="payment-summary-money">$${calculatePrice(
           totalBeforeTax
         )}</div>
      </div>

      <div class="payment-summary-row">
       <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">
         $${calculatePrice(estimatedTax)}
        </div>
      </div>

      <div class="payment-summary-row total-row">
       <div>Order total:</div>
        <div class="payment-summary-money">
         $${calculatePrice(orderTotal)}
        </div>
      </div>

      <button class="place-order-button button-primary js-place-order-button">
       Place your order
      </button>
  
  `;

  const placeOrderBtn = document.querySelector(".js-place-order-button");
  placeOrderBtn.addEventListener("click", async () => {
    try {
      const response = await fetch("https://supersimplebackend.dev/orders", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          cart: cart,
        }),
      });

      const orderData = await response.json();
      newOrder.addOrders(orderData);
    } catch (error) {
      console.log("unexpected error: Try again later");
    }

    window.location.href = "orders.html";
  });
}
