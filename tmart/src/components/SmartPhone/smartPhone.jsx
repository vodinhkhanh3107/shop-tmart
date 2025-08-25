import ProductItem from "../ProductItem/productItem";
import { useProductItem } from "../../hooks/useProductItem/useProductItem";

export default function SmartPhone(){

  const {data} = useProductItem(13);

    return (
        <>
           <ProductItem data={data}/> 
        </>
    )
}