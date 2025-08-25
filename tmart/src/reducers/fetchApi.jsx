export const fetchApi = (state = [], action) => {
  let newState = [...state, action.productCategory].flat();
  
  switch (action.type) {
    case "select":
      return newState;
    case "un-select":
      return [];
    case "arrange":
      return state
    default:
      return state;
  }
};
