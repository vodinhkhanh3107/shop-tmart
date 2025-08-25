const cartLocalStore =
  JSON.parse(localStorage.getItem("cart")).length > 0
    ? JSON.parse(localStorage.getItem("cart"))
    : [];

export function cart(state = cartLocalStore, action){
  

  switch (action.type) {
    case "add":
      localStorage.setItem("cart", JSON.stringify([...state, action.display]));

      return [...state, action.display];

    case "update":
      const indexUpdate =
        state &&
        state.findIndex((item) => {
          return item.nameItem === action.display.nameItem;
        });
      localStorage.setItem(
        "cart",
        JSON.stringify(
          state.map((item, index) =>
            index === indexUpdate
              ? { ...item, quantity: item.quantity + 1 }
              : { ...item }
          )
        )
      );

      return state.map((item, index) =>
        index === indexUpdate
          ? { ...item, quantity: item.quantity + 1 }
          : { ...item }
      );
    case "remove":
      const indexRemove =
        state &&
        state.findIndex((item) => {
          return item.nameItem === action.display.nameItem;
        });
      const removeItem =
        state &&
        state.filter((item) => {
          return item.nameItem !== action.display.nameItem;
        });
      localStorage.setItem(
        "cart",
        JSON.stringify(
          action.display.quantity > 1
            ? state.map((item, index) =>
                index === indexRemove
                  ? { ...item, quantity: item.quantity - 1, show: false }
                  : { ...item }
              )
            : removeItem
        )
      );

      return action.display.quantity > 1
        ? state.map((item, index) =>
            index === indexRemove
              ? { ...item, quantity: item.quantity - 1, show: false }
              : { ...item }
          )
        : removeItem;

    default:
      return state;
  }
};
