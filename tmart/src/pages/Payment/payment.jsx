import Container from "react-bootstrap/esm/Container"
import Row from "react-bootstrap/esm/Row"
import Col from "react-bootstrap/esm/Col"

import MainTitle from "../../components/MainTitle/mainTitle"
import anh_qr from "../../assets/image/anh_qr.png"
import "./payment.css"
export default function PayMent(){
    return (
        <>
            <MainTitle />
            <div className="wrap-payment">
                <Container>
                    <Row>
                        <Col>
                            <div className="payment">
                                <h1>Hình thức thanh toán</h1>
                                <p>
                                Khi mua hàng tại Khánh Hân Computer quý khách có thể lựa chọn các hình thức thanh toán sau:
                                </p>
                                <ol>
                                    <li>
                                    Thanh toán và nhận hàng tại trụ sở công ty tại D19 Khu đấu giá Ngô Thì Nhậm, Phố Ngô Thì Nhậm, Hà Đông, Hà Nội
                                    </li>
                                    <li>
                                    Nhận hàng và thanh toán tại nhà.
                                    </li>
                                    <li>
                                    Chuyển khoản vào tài khoản cá nhân sau : (nếu quý khách là cá nhân)
                                    </li>

                                </ol>
                                <span>Mã QR</span>
                                <div className="qr">
                                    <img src={anh_qr} alt="Ảnh" />
                                    <div className="">
                                        <p>Ngân Hàng Quân Đội - MB</p>
                                        <p>Võ Đình Khánh</p>
                                        <p>Số TK: 9431072004</p>

                                    </div>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    )
}