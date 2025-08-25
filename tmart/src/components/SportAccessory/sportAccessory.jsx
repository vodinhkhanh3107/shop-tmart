import ProductItem from "../ProductItem/productItem";
import { useProductItem } from "../../hooks/useProductItem/useProductItem";

export default function SportAccessory(){

  const {data} = useProductItem(14);

    return (
        <>
           <ProductItem data={data}/> 
        </>
    )
}