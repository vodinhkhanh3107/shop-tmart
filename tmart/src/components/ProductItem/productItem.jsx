import { IoAdd } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { showDetail } from "../../actions/showDetail";
import { settingCart } from "../../constant/settingCart";
import { setDetailProduct } from "../../constant/setDetailProduct";
export default function ProductItem({ data }) {
  const dispath = useDispatch();

  const state = useSelector((state) => state.fetchApi);
  const stateCart = useSelector((state) => state.cart);

  const handleShowDetailProduct = (e) => {
    setDetailProduct(e,data,dispath,showDetail)
    
  };

  const handleAddCart = (e) => {
    const product = e.target.parentNode;
    const imgItem = product.querySelector("img")?.src;
    console.log(imgItem);
    const nameItem = product.querySelector(".name")?.textContent;
    const priceItem = product.querySelector(".price")?.textContent;
    console.log(priceItem)
    settingCart(stateCart, imgItem, nameItem, priceItem, dispath);
  };
  return (
    <>
      <div className="product-item">
        {state.length <= 0
          ? data.map((item, index) => {
              return (
                <div
                  className={`item ${item?.category}`}
                  key={index}
                  id={item?.id}
                >
                  <Link to="/detail-product">
                    <img
                      src={item?.thumbnail}
                      alt="Ảnh"
                      onClick={handleShowDetailProduct}
                    />
                    <h3 className="name" onClick={handleShowDetailProduct}>
                      {item?.description}
                    </h3>
                  </Link>
                  <h3 className="price">{item?.price}$</h3>
                  <h3 className="price-discount">
                    {(item?.price - item?.discountPercentage).toFixed(2)}$
                  </h3>
                  <span className="discount-percent">
                    -{item?.discountPercentage}%
                  </span>
                  <IoAdd className="icon" onClick={handleAddCart} />
                </div>
              );
            })
          : state.length > 0 &&
            state.map((item, index) => {
              return (
                <div
                  className={`item ${item?.category}`}
                  key={index}
                  id={item?.id}
                >
                  <Link to="/detail-product">
                    <img
                      src={item?.thumbnail}
                      alt="Ảnh"
                      onClick={handleShowDetailProduct}
                    />
                    <h3 className="name" onClick={handleShowDetailProduct}>
                      {item?.description}
                    </h3>
                  </Link>
                  <h3 className="price">{item?.price}$</h3>
                  <h3 className="price-discount">
                    {(item?.price - item?.discountPercentage).toFixed(2)}$
                  </h3>
                  <span className="discount-percent">
                    -{item?.discountPercentage}%
                  </span>
                  <IoAdd className="icon" />
                </div>
              );
            })}
      </div>
    </>
  );
}
