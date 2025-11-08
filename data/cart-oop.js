class Cart {
  cart;
  #localStorageKey;
  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }
  #loadFromStorage() {
    this.cart = JSON.parse(localStorage.getItem(this.#localStorageKey));

    if (!this.cart) {
      this.cart = [
        {
          productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
          quantity: 2,
          deliveryOptionId: "1",
        },
        {
          productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
          quantity: 1,
          deliveryOptionId: "2",
        },
      ];
    }

    return this.cart;
  }
  saveCartToStorage = () => {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cart));
  };

  getMatchingProduct = (productId) => {
    let foundMatchingProduct;

    this.cart.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        foundMatchingProduct = cartItem;
      }
    });

    if (foundMatchingProduct) {
      foundMatchingProduct.quantity += 1;
    } else {
      this.cart.push({
        productId,
        quantity: 1,
        deliveryOptionId: "1",
      });
    }

    this.saveCartToStorage();

    // selector.value = 1;
  };
  getCartQuantity = () => {
    let quantity = 0;
    this.cart.forEach((cartItem) => {
      quantity += cartItem.quantity;
    });

    return quantity;
  };
  removeCartItem = (productId) => {
    let newCart = [];
    this.cart.forEach((cartItem) => {
      if (cartItem.productId !== productId) {
        newCart.push(cartItem);
      }
    });
    this.cart = newCart;

    this.saveCartToStorage();
  };

  updatedeliveryOption = (productId, deliveryOptionId) => {
    let foundMatchingProduct;

    this.cart.forEach((cartItem) => {
      if (cartItem.productId === productId) {
        foundMatchingProduct = cartItem;
      }
    });

    foundMatchingProduct.deliveryOptionId = deliveryOptionId;
    this.saveCartToStorage();
  };
}
export const newCart1 = new Cart("cart");
const newCart = new Cart("cart-oop");

/* const xhr = new XMLHttpRequest();
xhr.addEventListener("load", () => {
  const data = JSON.parse(xhr.response);
  console.log(data);
});

xhr.open("GET", "https://supersimplebackend.dev/products");
xhr.send(); */

/*let products = [];
async function dataF() {
  try {
    const response = await fetch("https://supersimplebackend.dev/products");

    products = await response.json();
    return products;
  } catch (error) {
    console.log("Unexpected error");
  }
}
console.log(dataF());*/
