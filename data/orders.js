class Orders {
  #localStorageKey;
  orders;
  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.loadOrders();
  }

  loadOrders() {
    this.orders = JSON.parse(localStorage.getItem(this.#localStorageKey)) || [];

    if (!this.orders) {
      this.orders = [
        {
          id: "4eb74d6a-f9b2-4e73-ad2d-c02e4253d25f",
          orderTime: "2025-07-17T18:57:20.798Z",
          products: [
            {
              productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
              quantity: 2,
              estimatedDeliveryTime: "2025-07-24T18:57:20.798Z",
              variation: null,
            },

            {
              productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
              quantity: 1,
              estimatedDeliveryTime: "2025-07-18T18:57:20.798Z",
              variation: null,
            },
          ],

          totalCostCents: 5801,
        },
      ];
    }
  }

  addOrders(order) {
    this.orders.unshift(order);
    this.saveOrdersToStorage();
  }

  saveOrdersToStorage() {
    return localStorage.setItem(
      this.#localStorageKey,
      JSON.stringify(this.orders)
    );
  }
  matchOrder(orderId) {
    let foundMatchingOrder;
    this.orders.forEach((orderItem) => {
      if (orderItem.id === orderId) {
        foundMatchingOrder = orderItem;
      }
    });
    return foundMatchingOrder;
  }
}

export const newOrder = new Orders("orders");
console.log(newOrder);
