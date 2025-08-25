import { GrNext } from "react-icons/gr";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";
import Category from "../Category/category";

export default function MainHeader(props) {
  const [showCategories, setShowCategories] = useState(false);
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    if (props.show === "home" || props.show === "header") {
      setShowCategories(true);
    }
    

    async function fetchCategories() {
      const response = await fetch("http://localhost:3002/categories");
      const data = await response.json();
      const keys = data.map((item) => {
        return Object.keys(item)[0];
      });
      setCategories(keys);
    }
    fetchCategories();
  }, [props.show]);
  return (
    <>
      
        <ul className={showCategories ? `pl-0` : `pl-0 d-none`}>
          {categories &&
            categories.map((item, index) => {
              return (
                
                <Category item={item} key={index}/>
              );
            })}
        </ul>
    </>
  );
}
