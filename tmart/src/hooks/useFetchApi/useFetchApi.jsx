import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export const useFetchApi = (number, pageNumber) => {
  const [data, setData] = useState([]);
  const [allData,setAllData] = useState([]); 
  const [dataCategory,setDataCategory] = useState([]);
  const products = useSelector((state) => state.detailProduct);

  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch("http://localhost:3002/categories");
      const data = await response.json();
      const listData = data.map((item) => {
        return Object.values(item)[0];
      });
      setAllData(listData);
      const listProducts = [];
      for (let i = 0; i < listData.length; i++) {
        for (let j = 0; j < listData[i].length; j++) {
          listProducts.push(listData[i][j]);
        }
        
      }
      setData(listProducts);
      const dataCategory = data.find(item => {
        return Object.keys(item)[0] === products?.categoryName.toLowerCase();
      })
      setDataCategory(Object.values(dataCategory)[0]);
    }

    fetchProducts();
  }, [number, pageNumber,products.categoryName]);

  return {
    data,
    allData,
    dataCategory
  };
};
