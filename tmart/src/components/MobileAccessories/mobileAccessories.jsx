import ProductItem from "../ProductItem/productItem";
import { useProductItem } from "../../hooks/useProductItem/useProductItem";

export default function MobileAccessories(){

  const {data} = useProductItem(10);

    return (
        <>
           <ProductItem data={data}/> 
        </>
    )
}