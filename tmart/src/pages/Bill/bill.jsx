import Container from "react-bootstrap/esm/Container";
import logo from "../../assets/image/Logo.webp";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";

import { FaMoneyBillAlt } from "react-icons/fa";
import { GrFormPrevious } from "react-icons/gr";
import "./bill.css";
import { Link } from "react-router-dom";

import { FaAngleDown } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function Bill() {
  const state = useSelector(state => state.cart);
  const lengthCart = state.reduce((total,item) => {
    return item.quantity + total
  },0)

  const [show,setShow] = useState(false);
  return (
    <>
      <div className="bill">
        <Container>
          <div className="infor-product">
            <Row>
              <Col lg={7}>
                <Row>
                  <div className="image">
                    <img src={logo} alt="Ảnh" />
                  </div>
                </Row>
                <Row>
                  <Col className="pl-0" lg={6}>
                    <div className="left">
                      <div className="infor-recieve">
                        <h3>Thông tin nhận hàng</h3>
                        <input type="text" placeholder="Email" />
                        <input type="text" placeholder="Họ và tên" />
                        <input type="text" placeholder="Số điện thoại" />
                        <input type="text" placeholder="Địa chỉ" />
                        <textarea cols={50} rows={3}></textarea>
                      </div>
                    </div>
                  </Col>
                  <Col lg={6}>
                    <div className="right">
                      <div className="delivery">
                        <h3>Vận chuyển</h3>
                        <p>Vui lòng nhập thông tin giao hàng</p>
                      </div>
                      <div className="payment">
                        <h3>Thanh toán</h3>
                        <div className="detail-payment">
                          <input type="radio" onChange={() => setShow(true)}/>
                          <p>Bằng tiền mặt khi nhận hàng hoặc chuyển khoản</p>
                          <FaMoneyBillAlt />
                        </div>
                        <p className={show ? ("desc") : ("d-none")}>
                          Có thể có yêu cầu đặt cọc để hạn chế việc hủy đơn giữa
                          chừng. Mức đặt cọc tối thiểu 10% giá trị đơn hàng. Xin
                          quý khách lưu ý
                        </p>
                      </div>
                    </div>
                  </Col>
                </Row>
                <Row>
                  <div className="footer-bill">
                    <span>Chính sách hoàn trả</span>
                    <span>Chính sách bảo mật</span>
                    <span>Điều khoản sử dụng</span>
                    <p>Công ty TNHH Tmart</p>
                    <p>
                      Số 6 Biệt thự 2 Bán đảo Linh Đàm, phường Hoàng Liệt, quận
                      Hoàng Mai, TP Hà Nội
                    </p>
                    <p>
                      Giấy phép kinh doanh số 0106502747 do sở kế hoạch đầu tư
                      thành phố Hà Nội cấp ngày 04/04/2014
                    </p>
                  </div>
                </Row>
              </Col>

              <Col lg={5}>
                <div className="bill-cart">
                  <div className="all-cart">
                    <h1>Đơn hàng({lengthCart} sản phẩm)</h1>
                    <FaAngleDown />
                  </div>
                  <div className="list-bill">
                    {state.map((item,index) => {
                      return <div className="bill-item" key={index}>
                      <div className="image">
                        <img src={item.imgItem} alt="Ảnh" />
                        <span className="quantity">{item.quantity}</span>
                      </div>
                      <p className="name">
                        {item.nameItem}
                      </p>
                      <span className="price">{item.priceItem}</span>
                    </div>
                    })}
                    
                  </div>
                  <div className="voucher">
                    <input type="text" placeholder="Nhập mã giảm giá" />
                    <button>Áp dụng</button>
                  </div>
                  <div className="fee">
                    <div className="temp-calculate">
                      <span>Tạm tính</span>
                      <span>251.900.000</span>
                    </div>
                    <div className="temp-delivery">
                      <span>Phí vận chuyển</span>
                      <span>Miễn phí</span>
                    </div>
                  </div>
                  <div className="total">
                    <span>Tổng cộng</span>
                    <span>100$</span>
                  </div>
                  <div className="compelte-payment">
                    <div className="back">
                      <GrFormPrevious />
                      <Link to="/cart">Quay về giỏ hàng</Link>
                    </div>
                    <button>Đặt hàng</button>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </div>
    </>
  );
}
