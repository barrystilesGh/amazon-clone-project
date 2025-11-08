import { newOrder } from "../data/orders.js";
import calculatePrice from "../checkout/utils/calculate-price.js";
import { products } from "../data/products.js";
import { addToCart, cart, getCartQuantity } from "../data/cart.js";

import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";
//import "../practice/practice.js";

const ordersDiv = document.querySelector(".js-orders-grid");

const cartQunatityDiv = document.querySelector(".js-cart-quantity");

cartQunatityDiv.innerHTML = getCartQuantity();

renderOrdersPage();

export function renderOrdersPage() {
  let ordersHTML = "";

  newOrder.orders.forEach((order) => {
    //console.log(order);

    const today = order.orderTime;
    const date = dayjs(today);

    const dateString = date.format("MMMM DD");

    ordersHTML += `
   <div class="order-container">
             <div class="order-header">
               <div class="order-header-left-section">
                 <div class="order-date">
                   <div class="order-header-label">Order Placed:</div>
                   <div>${dateString}</div>
                 </div>
                 <div class="order-total">
                   <div class="order-header-label">Total:</div>
                   <div>$${calculatePrice(order.totalCostCents)}</div>
                 </div>
               </div>
   
               <div class="order-header-right-section">
                 <div class="order-header-label">Order ID:</div>
                 <div>${order.id}</div>
               </div>
             </div>
             <div class="order-details-grid js-order-details-grid">
   ${getMatchingProduct(order)}
           </div>   
           </div>
   
   `;
  });

  function getMatchingProduct(orderDetails) {
    let orderGridHtml = "";

    let foundMatchingProduct;
    let productDeliveryOptionDate;

    orderDetails.products.forEach((orderProduct) => {
      const orderDeliveryOptionDate = dayjs(orderProduct.estimatedDeliveryTime);

      productDeliveryOptionDate = orderDeliveryOptionDate.format("MMMM DD");
      products.forEach((product) => {
        if (orderProduct.productId === product.id) {
          foundMatchingProduct = product;
        }
      });

      orderGridHtml += `
               <div class="product-image-container">
                 <img src="${foundMatchingProduct.image}" />
               </div>
   
               <div class="product-details">
                 <div class="product-name">
                  ${foundMatchingProduct.name}
                 </div>
                 <div class="product-delivery-date">Arriving on: ${productDeliveryOptionDate}</div>
                 <div class="product-quantity">Quantity: ${orderProduct.quantity}</div>
                 <button class="buy-again-button js-buy-again-button button-primary"
                 data-product-id='${orderProduct.productId}'
                 >
                   <img class="buy-again-icon" src="images/icons/buy-again.png" />
                   <span class="buy-again-message">Buy it again</span>
                 </button>
               </div>
   
               <div class="product-actions">
                 <a href="tracking.html?orderId=${orderDetails.id}&productId=${orderProduct.productId}">
                   <button class="track-package-button js-track-package-button  button-secondary">
                     Track package
                   </button>
                 </a>
               </div>
      `;
    });
    return orderGridHtml;
  }
  ordersDiv.innerHTML = ordersHTML;

  const buyAgainBtn = document.querySelectorAll(".js-buy-again-button");
  buyAgainBtn.forEach((buyBtn) => {
    buyBtn.addEventListener("click", () => {
      const { productId } = buyBtn.dataset;
      addToCart(productId);
    });
  });
}
