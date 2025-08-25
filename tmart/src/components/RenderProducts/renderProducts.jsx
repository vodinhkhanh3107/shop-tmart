import ProductItem from "../ProductItem/productItem";
import { useFetchApi } from "../../hooks/useFetchApi/useFetchApi";

export default function RenderProducts(){
    const {data} = useFetchApi(0,0);
    return (
        <>
            <ProductItem data={data}/>
        </>
    )
}