import { combineReducers } from "redux";
import { fetchApi } from "../reducers/fetchApi";
import { detailProduct } from "../reducers/detailProduct";
import { cart } from "./cart";


export const allReducers = combineReducers({
    fetchApi,
    detailProduct,
    cart
})