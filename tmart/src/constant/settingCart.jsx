import { cart, update } from "../actions/cart";

export const settingCart = (
  stateCart,
  imgItem,
  nameItem,
  priceItem,
  dispath
) => {
  const checkItem = stateCart.find((item) => {
    return item.nameItem === nameItem;
  });
  if (checkItem !== undefined) {
    dispath(update(imgItem, nameItem, priceItem, checkItem.quantity));
  } else {

    dispath(cart(imgItem, nameItem, priceItem, true));
  }
};
