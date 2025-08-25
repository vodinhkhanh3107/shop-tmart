import ProductItem from "../ProductItem/productItem";
import { useProductItem } from "../../hooks/useProductItem/useProductItem";

export default function KitchenCategories(){
  const {data} = useProductItem(5);

    return (
        <>
           <ProductItem data={data}/> 
        </>
    )
}