import ProductItem from "../ProductItem/productItem";
import { useProductItem } from "../../hooks/useProductItem/useProductItem";

export default function Groceries(){
  const {data} = useProductItem(3);

    return (
        <>
           <ProductItem data={data}/> 
        </>
    )
}