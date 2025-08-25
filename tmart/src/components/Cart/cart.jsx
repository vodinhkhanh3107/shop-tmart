import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "bootstrap/dist/css/bootstrap.min.css";
import "./cart.css";
import { FaChevronDown } from "react-icons/fa";
import MainTitle from "../MainTitle/mainTitle";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { remove, update } from "../../actions/cart";
import { useState } from "react";
function Cart() {
  const state = useSelector((state) => state.cart);
  
  const dispatch = useDispatch();
  const [showRef,setShow] = useState(false);

  const totalPrice = state.reduce((total, item) => {
    return (
      Number(item.priceItem.slice(0, item.priceItem.length - 1)) *
        item.quantity +
      total
    );
  }, 0);

  const handleChangeQuantity = (e) => {
    const td = e.target.parentNode.parentNode.parentNode.parentNode;

    const imgItem = td.querySelector("img")?.src;
    const nameItem = td.querySelector(".name")?.textContent;
    const priceItem = td.querySelector(".price")?.textContent;
    const quantityItem = td.querySelector(".value")?.textContent;
    if (e.target.matches(".add")) {
      dispatch(update(imgItem, nameItem, priceItem, quantityItem));
    } else if (e.target.matches(".sub")) {
      dispatch(remove(nameItem, quantityItem));
    }
  };


  return (
    <>
      <MainTitle />
      <div className="cart-category">
        <Container>
          <Row>
            <h3>Giỏ hàng</h3>
          </Row>
          <Row>
            <Col className="pl-0" xl={8}>
              <table>
                <tbody>
                  {state &&
                    state.map((item, index) => {
                      return (
                        <tr key={index}>
                          <td>
                            <button>x</button>
                          </td>
                          <td>
                            <Link to="/detail-product">
                              <img src={item.imgItem} alt="Ảnh" />
                            </Link>
                          </td>
                          <td className="name">{item.nameItem}</td>
                          <td>
                            <span className="mr-3 price">{item.priceItem}</span>
                          </td>
                          <td>
                            <div className="quantity">
                              <div className="change-quantity">
                                <button
                                  className="sub"
                                  onClick={handleChangeQuantity}
                                >
                                  -
                                </button>
                                <span className="value">{item.quantity}</span>
                                <button
                                  className="add"
                                  onClick={handleChangeQuantity}
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
              <Row>
                <Col>
                  <div className="note">
                    <p>Ghi chú đơn hàng</p>
                    <input type="text" />
                  </div>
                </Col>
              </Row>
            </Col>
            <Col xl={4} className="px-0">
              <div className="order mt-4">
                <h3>HẸN GIỜ NHẬN HÀNG</h3>
                <div className="datetime">
                  <div className="date">
                    <span>Ngày nhận hàng</span>
                    <input type="date" />
                  </div>
                  <div className="time">
                    <span>Thời gian nhận hàng</span>
                    <select>
                      <option>8h00-10h00</option>
                      <option>10h00-12h00</option>
                      <option>13h00-17h00</option>
                    </select>
                  </div>
                </div>
                <div className={showRef ? ("infor-company") : ("infor-company not-show")}>
                  <div className="bill">
                    <input type="checkbox" onChange={(e) => e.target.checked ? (setShow(true)) : (setShow(false))}/>
                    <p>Xuất hóa đơn công ty</p>
                  </div>
                  <div className="fill-infor">
                    <div className="name">
                      <span>Tên công ty</span>
                      <input type="text" placeholder="Tên công ty" />
                    </div>
                    <div className="name">
                      <span>Mã số thuế</span>
                      <input type="text" placeholder="Mã số thuế" />
                    </div>
                    <div className="name">
                      <span>Địa chỉ công ty</span>
                      <input type="text" placeholder="Nhập địa chỉ công ty(bao gồm: Phường/Xã,Quận/Huyện, Tỉnh/Thành phố nếu có)" />
                    </div>
                    <div className="name">
                      <span>Email nhận hóa đơn</span>
                      <input type="text" placeholder="Email nhận hóa đơn" />
                    </div>
                  </div>
                </div>
                <div className="total">
                  <h2>TỔNG CỘNG</h2>
                  <span>{totalPrice.toFixed(2)}$</span>
                </div>
                <p>(Đã bao gồm VAT nếu có)</p>
                <Link to="/bill">Thanh toán</Link>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default Cart;
