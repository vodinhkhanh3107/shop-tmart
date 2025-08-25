import { useEffect, useState } from "react";

export function useProductItem(quantity) {
    const [data,setData] = useState([]);

    useEffect(() => {
    async function fetchCategories() {
      const response = await fetch("http://localhost:3002/categories");
      const data = await response.json();
      const listData = data.map(item => {
        return Object.values(item)[0];
      })

      const listProducts = [];
      for(let i=0;i < 10; i++){
        listProducts.push(listData[quantity][i])
      }
      setData(listProducts);
    }
    
    fetchCategories();
  },[quantity]);
    return {
        data
    }
}