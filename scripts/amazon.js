import { products } from "../data/products.js";
import {
  cart,
  getMatchingProduct,
  getCartQuantity,
  saveCartToStorage,
} from "../data/cart.js";

const cartQunatityDiv = document.querySelector(".js-cart-quantity");

cartQunatityDiv.innerHTML = getCartQuantity();

getSearchData();

export function getSearchData() {
  let productsHTML = "";

  const url = new URL(window.location.href);
  const searchInput = url.searchParams.get("search");

  let searchedProducts = products;

  if (searchInput) {
    searchedProducts = products.filter((product) => {
      return product.name.includes(searchInput);
    });
  }

  searchedProducts.forEach((product) => {
    productsHTML += `
  <div class="product-container">
          <div class="product-image-container">
            <img
              class="product-image"
              src="${product.image}"
            />
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img
              class="product-rating-stars"
              src="images/ratings/rating-${product?.rating?.stars * 10}.png"
            />
            <div class="product-rating-count link-primary">${
              product?.rating?.count
            }</div>
          </div>

          <div class="product-price">$${product.priceCalculator()}</div>

          <div class="product-quantity-container">
            <select class="js-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer">
         ${product.productLinks()}
          </div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png" />
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart-button" data-product-id="${
            product.id
          }">Add to Cart</button>
        </div>
 `;
  });

  const productsGrid = document.querySelector(".js-products-grid");
  productsGrid.innerHTML = productsHTML;

  const addToCartBtn = document.querySelectorAll(".js-add-to-cart-button");

  addToCartBtn.forEach((eachBtn) => {
    eachBtn.addEventListener("click", () => {
      const { productId } = eachBtn.dataset;

      getMatchingProduct(productId);

      const cartQuantity = getCartQuantity();
      cartQunatityDiv.innerHTML = cartQuantity;
    });
  });

  document.querySelector(".search-button").addEventListener("click", () => {
    const search = document.querySelector(".js-search-bar").value;

    window.location.href = `amazon.html?search=${search}`;
  });
}
