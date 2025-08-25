export const cart = (imgItem, nameItem, priceItem, show = true) => {
  return {
    type: "add",
    display: {
      imgItem,
      nameItem,
      priceItem,
      show,
      quantity: 1,
    },
  };
};

export const update = (imgItem, nameItem, priceItem, quantity, show = true) => {
  return {
    type: "update",
    display: {
      imgItem,
      nameItem,
      priceItem,
      quantity,
      show,
    },
  };
};

export const remove = (nameItem, quantity, show = false) => {
  return {
    type: "remove",
    display: {
      nameItem,
      quantity,
      show,
    },
  };
};
