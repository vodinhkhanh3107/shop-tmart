import { useEffect, useState } from "react";

export function useTopTen() {
     const [top,setTop] = useState([]);

    useEffect(() => {
    async function fetchCategories() {
      const response = await fetch("http://localhost:3002/categories");
      const data = await response.json();
      
      const topTen = data.map(item => {
        return Object.values(item)[0][0];
      })

      const listTop = []
      for(let i=0;i < 10; i++){
        listTop.push(topTen[i])
      }
      setTop(listTop);
    }
    
    fetchCategories();
  },[]);
    
    return {
        top
    }
}