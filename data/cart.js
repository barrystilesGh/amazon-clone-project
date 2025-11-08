export let cart = JSON.parse(localStorage.getItem("cart"));

if (!cart) {
  cart = [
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

export const saveCartToStorage = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

export const getMatchingProduct = (productId) => {
  let foundMatchingProduct;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      foundMatchingProduct = cartItem;
    }
  });

  const selector = document.querySelector(`.js-selector-${productId}`);
  const selectorNum = Number(selector.value);

  if (foundMatchingProduct) {
    foundMatchingProduct.quantity += selectorNum;
  } else {
    cart.push({
      productId,
      quantity: selectorNum,
      deliveryOptionId: "1",
    });
  }

  saveCartToStorage();

  selector.value = 1;
  return foundMatchingProduct;
};

export const getCartQuantity = () => {
  let quantity = 0;
  cart.forEach((cartItem) => {
    quantity += cartItem.quantity;
  });

  return quantity;
};

export const removeCartItem = (productId) => {
  let newCart = [];
  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });
  cart = newCart;

  saveCartToStorage();
};

export const updatedeliveryOption = (productId, deliveryOptionId) => {
  let foundMatchingProduct;

  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      foundMatchingProduct = cartItem;
    }
  });

  foundMatchingProduct.deliveryOptionId = deliveryOptionId;
  saveCartToStorage();
};

export const addToCart = (productId) => {
  let foundMatchingProduct;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      foundMatchingProduct = cartItem;
    }
  });

  if (foundMatchingProduct) {
    foundMatchingProduct.quantity += 1;
  } else {
    cart.push({
      productId,
      quantity: 1,
      deliveryOptionId: "1",
    });
  }

  saveCartToStorage();
};
