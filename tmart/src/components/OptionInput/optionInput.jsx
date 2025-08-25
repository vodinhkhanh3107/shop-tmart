import { FaChevronDown } from "react-icons/fa";
import { FaChevronUp } from "react-icons/fa";
import "./optionInput.css";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchCategory } from "../../actions/fetchCategory";

export default function OptionInput() {
  const [data,setData] = useState({
    categories: [],
    products: []
  })
  const [IsShowMore, setShow] = useState(false);
  const dispath = useDispatch();
  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch("http://localhost:3002/categories");
      const data = await response.json();
      

      const categories = data.map((item) => {
        return Object.keys(item)[0];
      });

      setData({
        categories,
        products: data
      });
    }

    fetchProducts();
  }, []);

  const handleShowMore = (e) => {
    const ul = e.target.parentNode.previousSibling.querySelector("ul");
    ul.style.height = "auto";
    setShow(true);
  };

  const handleHiddenMore = (e) => {
    const ul = e.target.parentNode.previousSibling.querySelector("ul");
    ul.style.height = "300px";
    setShow(false);
  };

  const handleChangeCategory = (e) => {
    const categoryName = e.target.nextElementSibling.textContent;
    
    const newProducts = data.products.find(item => {
      if(Object.keys(item)[0] === categoryName.toLowerCase()){
          return Object.values(item)[0]
        }
      
    })
    console.log(e.target.checked)
    if(e.target.checked){

      dispath(fetchCategory("select",Object.values(newProducts)[0]))
    }
    else{
      dispath(fetchCategory("un-select",[],categoryName.toLowerCase()))

    }
    
  }

  return (
    <>
      <div className="selection">
        <div className="categories">
          <div className="list-categories">
            <h2>DANH MỤC SẢN PHẨM</h2>
            <ul>
              {data.categories &&
                data.categories.map((item, index) => {
                  return (
                    <li key={index}>
                      <input type="checkbox" onChange={handleChangeCategory}/>
                      <label>
                        {item.charAt(0).toUpperCase() + item.slice(1)}
                      </label>
                    </li>
                  );
                })}
            </ul>
          </div>
          {!IsShowMore ? (
            <div className="see-more">
              <span onClick={handleShowMore}>Xem thêm</span>
              <FaChevronDown />
            </div>
          ) : (
            ""
          )}
          {IsShowMore ? (
            <div className="see-compact">
              <span onClick={handleHiddenMore}>Thu gọn</span>
              <FaChevronUp />
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
    </>
  );
}
