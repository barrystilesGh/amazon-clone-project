import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";

class DeliveryOption {
  id;
  optionDays;
  priceCents;
  constructor(option) {
    this.id = option.id;
    this.optionDays = option.optionDays;
    this.priceCents = option.priceCents;
  }
}

export const deliveryOption = [
  {
    id: `1`,
    optionDays: 7,
    priceCents: 0,
  },
  {
    id: `2`,
    optionDays: 3,
    priceCents: 499,
  },
  {
    id: `3`,
    optionDays: 1,
    priceCents: 999,
  },
].map((option) => {
  return new DeliveryOption(option);
});

export function getfoundMatchingOption(cartItem) {
  let foundMatchingOption;

  deliveryOption.forEach((option) => {
    if (cartItem.deliveryOptionId === option.id) {
      foundMatchingOption = option;
    }
  });
  return foundMatchingOption || deliveryOption[0];
}

function isWeekend(optionDate) {
  const weekDays = optionDate.format("dddd");
  // console.log(weekDays);

  return weekDays === `Sunday` || weekDays === "Saturday";
}

export function calculateDeliveryDate(deliveryOption) {
  let remainingDays = deliveryOption;

  let optionDate = dayjs();

  while (remainingDays > 0) {
    optionDate = optionDate.add(1, "day");

    if (!isWeekend(optionDate)) {
      remainingDays--;
    }
  }

  const deliveryOptionDay = optionDate.format(`dddd, MMMM DD`);
  //console.log(deliveryOptionDay);

  return deliveryOptionDay;
}
