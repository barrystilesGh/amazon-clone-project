import {
  cart,
  removeCartItem,
  getCartQuantity,
  updatedeliveryOption,
} from "../data/cart.js";
import { products } from "../data/products.js";
import {
  deliveryOption,
  getfoundMatchingOption,
  calculateDeliveryDate,
} from "../data/deliveryOption.js";
import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";
import calculatePrice from "./utils/calculate-price.js";
import { renderPaymentSummary } from "./paymentsummary.js";

export function renderOrderSummary() {
  let html = "";

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    let foundMatchingProduct;

    products.forEach((product) => {
      if (productId === product.id) {
        foundMatchingProduct = product;
      }
    });

    const foundMatchingOption = getfoundMatchingOption(cartItem);

    html += `<div class="cart-item-container js-cart-item-container">
            <div class="delivery-date">
              Delivery date: ${calculateDeliveryDate(
                foundMatchingOption.optionDays
              )}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${foundMatchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${foundMatchingProduct.name}
                </div>
                <div class="product-price">
                  $${foundMatchingProduct.priceCalculator()}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${
                      cartItem.quantity
                    }</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-link-primary" data-product-id="${productId}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                
              ${deliveryOptionHtml(cartItem)} 
              </div>
            </div>
          </div>
`;
  });
  function deliveryOptionHtml(cartItem) {
    let html = "";

    deliveryOption.forEach((option) => {
      let priceString =
        option.priceCents == 0
          ? `FREE - `
          : `$${calculatePrice(option.priceCents)} -`;

      let isChecked = option.id === cartItem.deliveryOptionId ? `checked` : ` `;

      html += `
      <div class="delivery-option js-delivery-option"
      >
        <input type="radio" 
      ${isChecked}
        class="delivery-option-input js-delivery-option-input" name="delivery-option-${
          cartItem.productId
        }" 
        data-delivery-option-id="${option.id}"
        data-product-id="${cartItem.productId}"
        >
        <div>
          <div class="delivery-option-date">
          ${calculateDeliveryDate(option.optionDays)}
          </div>
          <div class="delivery-option-price">
          ${priceString} Shipping
          </div>
        </div>
      </div>
`;
    });
    return html;
  }

  const orderSummaryDiv = document.querySelector(".js-order-summary");
  orderSummaryDiv.innerHTML = html;

  const checkoutLink = document.querySelector(".js-return-to-home-link");
  checkoutLink.innerHTML = `${getCartQuantity()} Items`;

  const deleteBtn = document.querySelectorAll(`.js-link-primary`);

  deleteBtn.forEach((eachBtn) => {
    eachBtn.addEventListener("click", () => {
      const { productId } = eachBtn.dataset;

      if (productId) {
        document.querySelector(".js-cart-item-container").remove();
        removeCartItem(productId);
        renderOrderSummary();
      }
    });
  });

  const deliveryOptionBtn = document.querySelectorAll(
    ".js-delivery-option-input"
  );

  deliveryOptionBtn.forEach((eachInputBtn) => {
    eachInputBtn.addEventListener("click", () => {
      const { productId, deliveryOptionId } = eachInputBtn.dataset;

      updatedeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
    });
  });

  /* This will regenerate the payment summary HTML */
  renderPaymentSummary();
}
