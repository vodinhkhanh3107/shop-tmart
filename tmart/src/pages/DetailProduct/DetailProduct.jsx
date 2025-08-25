import "bootstrap/dist/css/bootstrap.min.css";
import { PiGreaterThanThin } from "react-icons/pi";
import { PiLessThanThin } from "react-icons/pi";
import { CiDeliveryTruck } from "react-icons/ci";
import { AiOutlineFileProtect } from "react-icons/ai";
import { IoAdd } from "react-icons/io5";


import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import avartar from "../../assets/image/avartar.jpg";
import "./detailProduct.css";
import MainTitle from "../../components/MainTitle/mainTitle";
import { useDispatch, useSelector } from "react-redux";
import { useSlider } from "../../hooks/useSlider/useSlider";
import { useState } from "react";
import { cart } from "../../actions/cart";
import { settingCart } from "../../constant/settingCart";
import { settingQuantity } from "../../constant/settingQuantity";
import { useFetchApi } from "../../hooks/useFetchApi/useFetchApi";
import { Rate } from "antd";
import { Flex } from "antd";
function DetailProduct() {
  const products = useSelector((state) => state.detailProduct);
  const stateCart = useSelector((state) => state.cart);
  const { dataCategory } = useFetchApi(0, 10);
  const { sliderWrapper, handleSlider } = useSlider();
  const desc = ["terrible", "bad", "normal", "good", "wonderful"];
  const [value, setValue] = useState(0);
  const dispatch = useDispatch();
  const handleAddProduct = () => {
    settingCart(
      stateCart,
      products.attributeProduct.images[0],
      products.attributeProduct.description,
      `${products.attributeProduct.price}$`,
      dispatch
    );
  };

  const index = stateCart.findIndex((item) => {
    return item.nameItem === products.attributeProduct.description;
  });
  const handleSetQuantity = (e) => {
    if (index !== -1) {
      settingQuantity(
        e,
        dispatch,
        products.attributeProduct.images[0],
        products.attributeProduct.description,
        `${products.attributeProduct.price}$`,
        stateCart[index].quantity
      );
    } else {
      dispatch(
        cart(
          products.attributeProduct.images[0],
          products.attributeProduct.description,
          `${products.attributeProduct.price}$`
        )
      );
    }
  };
  return (
    <>
      {products.attributeProduct ? (
        <div className="detail-product">
          <Container>
            <MainTitle attribute={products} />
            <Row>
              <Col xl={9} lg={12} md={12} className="px-0">
                <div className="left">
                  <div className="image">
                    <div className="wrapper">
                      {/* <div className="prev" > */}

                      <div className="prev" onClick={handleSlider}>
                        <PiLessThanThin className="icon" />
                      </div>
                      {/* <div className="main-img"> */}

                      <div className="main-img" ref={sliderWrapper}>
                        {products.attributeProduct.images.length > 1 ? (
                          products.attributeProduct.images.map(
                            (item, index) => {
                              return (
                                <div className="item-image" key={index}>
                                  <img src={item} alt="Ảnh" />
                                </div>
                              );
                            }
                          )
                        ) : (
                          <div className="item-image">
                            <img
                              src={products.attributeProduct.thumbnail}
                              alt="Ảnh"
                            />
                          </div>
                        )}
                      </div>
                      {/* <div className="next"> */}

                      <div className="next" onClick={handleSlider}>
                        <PiGreaterThanThin className="icon" />
                      </div>
                    </div>
                    {products.attributeProduct.images.length > 1 ? (
                      <div className="footer-img d-md-none d-lg-flex">
                        {products.attributeProduct.images.map((item, index) => {
                          return (
                            <img
                              src={item}
                              alt="Ảnh"
                              key={index}
                              onClick={handleSlider}
                              id={index}
                            />
                          );
                        })}
                      </div>
                    ) : (
                      <div className="footer-img d-md-none d-lg-flex justify-content-center">
                        <img
                          src={products.attributeProduct.images[0]}
                          alt="Ảnh"
                        />
                      </div>
                    )}
                  </div>

                  <div className="main-product">
                    <h3>{products.productName}</h3>
                    <p className="mr-xl-3 d-xl-inline">
                      Thương hiệu:{" "}
                      <span className="text-success">
                        {products.attributeProduct.title}
                      </span>
                    </p>
                    <p className=" d-xl-inline">
                      <span>Mã sản phẩm:</span>
                      <span className="text-success">
                        {products.attributeProduct.sku}
                      </span>
                    </p>
                    <div className="detail-price">
                      <span className="price-discount">
                        {products.attributeProduct.price}$
                      </span>

                      <span className="price-main">
                        {(
                          products.attributeProduct.price -
                          products.attributeProduct.discountPercentage
                        ).toFixed(2)}
                        $
                      </span>
                      <span className="discount-percent">
                        -{products.attributeProduct.discountPercentage}%
                      </span>
                      <div className="">
                        (Tiết kiệm:{" "}
                        <span>
                          {(
                            products.attributeProduct.discountPercentage -
                            products.attributeProduct.price
                          ).toFixed(2)}
                          $
                        </span>
                        )
                      </div>
                      <div className="my-2">(Giá sản phẩm đã bao gồm VAT)</div>
                      <div className="quantity">
                        <span>Số lượng: </span>
                        <div className="change-quantity">
                          <button className="sub" onClick={handleSetQuantity}>
                            -
                          </button>
                          <span>
                            {index === -1 ? 1 : stateCart[index].quantity}
                          </span>
                          <button className="add" onClick={handleSetQuantity}>
                            +
                          </button>
                        </div>
                      </div>

                      <div className="buy">
                        <span>MUA NGAY</span>
                        <div className="">
                          Thanh toán bằng tiền mặt hoặc chuyển khoản
                        </div>
                      </div>
                      <button className="add" onClick={handleAddProduct}>
                        THÊM VÀO GIỎ HÀNG
                      </button>
                    </div>
                  </div>
                </div>
              </Col>
              <Col xl={3} lg={12} className="pl-0">
                <div className="right">
                  <div className="special">
                    <CiDeliveryTruck className="icon text-warning" />
                    <h3>Giao hàng nhanh</h3>

                    <p className="desc">
                      Giao hàng nhanh, được xem hàng trước khi thanh toán, phí
                      vận chuyển siêu rẻ
                    </p>
                  </div>
                  <div className="special">
                    <AiOutlineFileProtect className="icon text-primary" />
                    <h3>Mua hàng tiết kiệm</h3>
                    <p className="desc">
                      Cam kết bán hàng chính hãng phân phối, đền gấp 10 lần nếu
                      phát hiện hàng giả, hàng nhái
                    </p>
                  </div>
                  <div className="special">
                    <CiDeliveryTruck className="icon text-danger" />
                    <h3>Sản phẩm chính hãng</h3>

                    <p className="desc">
                      Giá tốt hơn từ 10% - 30% so với thị trường, thanh toán
                      linh hoạt, trả góp lãi suất 0% qua thẻ tín dụng Visa,
                      Master, JCB
                    </p>
                  </div>
                </div>
              </Col>
            </Row>
            <Row>
              <Col className="px-0">
                <div className="infor-product">
                  <h1>CHI TIẾT SẢN PHẨM</h1>
                  <p className="desc">{products.productName}</p>
                  <ul>
                    <li
                      className={
                        products.attributeProduct.dimensions ? "" : "d-none"
                      }
                    >
                      Độ sâu: {products.attributeProduct.dimensions.depth},Chiều
                      cao: {products.attributeProduct.dimensions.height}, Chiều
                      dài: {products.attributeProduct.dimensions.width}
                    </li>
                    <li
                      className={
                        products.attributeProduct.category ? "" : "d-none"
                      }
                    >
                      Danh mục: {products.attributeProduct.category}
                    </li>
                    <li
                      className={products.attributeProduct.meta ? "" : "d-none"}
                    >
                      Mã vạch: {products.attributeProduct.meta.barcode}, Ngày
                      sản xuất: {products.attributeProduct.meta.createdAt}, Cập
                      nhât ngày: {products.attributeProduct.meta.updatedAt}
                    </li>
                    <li>Đánh giá: {products.attributeProduct.rating}</li>
                    <li
                      className={
                        products.attributeProduct.returnPolicy ? "" : "d-none"
                      }
                    >
                      Chính sách trả lại:{" "}
                      {products.attributeProduct.returnPolicy}
                    </li>
                    <li
                      className={
                        products.attributeProduct.stock ? "" : "d-none"
                      }
                    >
                      Số lượng còn lại: {products.attributeProduct.stock}
                    </li>
                  </ul>
                </div>
              </Col>
            </Row>
            <Row>
              <Col className="px-0">
                <div className="add-cart">
                  <table>
                    <tbody>
                      <tr>
                        <td>
                          <img
                            src={products.attributeProduct.thumbnail}
                            alt="Ảnh"
                          />
                        </td>
                        <td>
                          <h3>{products.productName}</h3>
                          <span className="price-discount">
                            {products.attributeProduct.price}
                          </span>

                          <span className="price-main">
                            {(
                              products.attributeProduct.price -
                              products.attributeProduct.discountPercentage
                            ).toFixed(2)}
                            $
                          </span>
                          <span className="discount-percent">
                            -{products.attributeProduct.discountPercentage}%
                          </span>
                          <div className="">
                            (Tiết kiệm:{" "}
                            {(
                              products.attributeProduct.discountPercentage -
                              products.attributeProduct.price
                            ).toFixed(2)}
                            ₫)
                          </div>
                        </td>
                        <td>
                          <div className="quantity">
                            <span>Số lượng: </span>
                            <div className="change-quantity">
                              <button
                                className="sub"
                                onClick={handleSetQuantity}
                              >
                                -
                              </button>
                              <span>
                                {index === -1 ? 1 : stateCart[index].quantity}
                              </span>
                              <button
                                className="add"
                                onClick={handleSetQuantity}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </td>
                        <td>
                          <button onClick={handleAddProduct}>
                            THÊM VÀO GIỎ HÀNG
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Col>
            </Row>
            <Row>
              <Col className="px-0">
                <div className="relate-to">
                  <h1>Sản phẩm liên quan</h1>
                  <div className="relate-content product-item">
                    {dataCategory.map((item, index) => {
                      return (
                        <div className="item" key={index}>
                          <img src={item.thumbnail} alt="Ảnh" />
                          <h3 className="name">{item.description}</h3>
                          <h3 className="price">{item.price}</h3>
                          <h3 className="price-discount">
                            {(item.price - item.discountPercentage).toFixed(2)}
                          </h3>
                          <span className="discount-percent">
                            -{item.discountPercentage}%
                          </span>
                          <IoAdd className="icon" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Col>
            </Row>
            <Row>
              <Col className="px-0">
                <div className="all-ratings">
                  <h1>Đánh giá sản phẩm</h1>
                  <table>
                    <tbody>
                      {products.attributeProduct.reviews.map((item, index) => {
                        return (
                          <tr key={index}>
                            <td>
                              <img src={avartar} alt="Ảnh" />
                            </td>
                            <td>
                              <div className="user">
                                <span className="name">
                                  {item.reviewerName}
                                </span>
                                <span>-</span>
                                <span className="date">{item.date}</span>
                              </div>
                              <div className="comment">{item.comment}</div>
                            </td>
                            <td>
                              <Rate disabled defaultValue={products.attributeProduct.rating} />;
                              
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Col>
            </Row>

            <Row>
              <Col className="px-0">
                <div className="add-rating">
                  <h2>Thêm đánh giá</h2>

                  <div className="ratings">
                    <label>Đánh giá của bạn</label>
                    <div className="stars">
                      <Flex gap="middle" vertical>
                        <Rate
                          tooltips={desc}
                          onChange={setValue}
                          value={value}
                        />
                        {value ? <span>{desc[value - 1]}</span> : null}
                      </Flex>
                    </div>
                  </div>
                  <form>
                    <label>Để lại bình luận</label>
                    <textarea rows={8}></textarea>
                    <label>Name *</label>

                    <input type="text" />
                    <label>Email *</label>

                    <input type="text" />
                    <button>Submit</button>
                  </form>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      ) : (
        <div>Không có sản phẩm</div>
      )}
    </>
  );
}

export default DetailProduct;
