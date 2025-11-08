import { newOrder } from "../data/orders.js";
import { products } from "../data/products.js";
import { getCartQuantity } from "../data/cart.js";
import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";

const cartQunatityDiv = document.querySelector(".js-cart-quantity");

cartQunatityDiv.innerHTML = getCartQuantity();

const url = new URL(window.location.href);
const orderId = url.searchParams.get("orderId");
const productId = url.searchParams.get("productId");

const trackingDiv = document.querySelector(".js-tracking-main");

const foundMatchingOrder = newOrder.matchOrder(orderId);

let matchingOrder;
foundMatchingOrder.products.forEach((orderProduct) => {
  if (orderProduct.productId === productId) {
    matchingOrder = orderProduct;
  }
});

let foundMatchingProduct;

products.forEach((product) => {
  if (product.id === productId) {
    foundMatchingProduct = product;
  }
});

const today = dayjs();
const orderTime = dayjs(foundMatchingOrder.orderTime);
const deliveryTime = dayjs(matchingOrder.estimatedDeliveryTime);

const progressPercent =
  ((today - orderTime) / (deliveryTime - orderTime)) * 100;

let progressStatus;
if (progressPercent <= 49) {
  progressStatus = "Preparing";
} else if (progressPercent >= 50 && progressPercent <= 99) {
  progressStatus = "shipped";
} else {
  progressStatus = "Delivered";
}

trackingDiv.innerHTML += `
<div class="order-tracking">
        <a class="back-to-orders-link link-primary" href="orders.html">
          View all orders
        </a>

        <div class="delivery-date">Arriving on ${deliveryTime.format(
          "dddd, MMMM DD"
        )}</div>

        <div class="product-info">
          ${foundMatchingProduct.name}
        </div>

        <div class="product-info">Quantity: ${matchingOrder.quantity} </div>

        <img
          class="product-image"
          src="${foundMatchingProduct.image}"
        />

        <div class="progress-labels-container">
          <div class="progress-label">Preparing</div>
          <div class="progress-label current-status">
         <span style='color:black'>Status</span>: ${progressStatus}
          </div>
          <div class="progress-label">Delivered</div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar" style='width:${progressPercent}%'></div>
        </div>
      </div>
`;
