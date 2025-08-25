import { remove, update } from "../actions/cart";

export const settingQuantity = (e,dispatch,imgItem,nameItem,priceItem,quantityItem) => {
    if(e.target.matches(".add")){

      dispatch(update(imgItem,nameItem,priceItem,quantityItem))
    }
    else if(e.target.matches(".sub")){
      dispatch(remove(nameItem,quantityItem));
    }
}