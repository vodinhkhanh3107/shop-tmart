import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import anh_2 from "../../assets/image/anh_2.png";
import anh_3 from "../../assets/image/anh_3.webp";
import anh_4 from "../../assets/image/anh_4.webp";
import anh_5 from "../../assets/image/anh_5.jpg";
import { GrNext } from "react-icons/gr";

import "./home.css";
import MainHeader from "../../components/MainHeader/mainHeader";
import MainSupport from "../../components/MainSupport/mainSupport";
import { Link } from "react-router-dom";
import { useTopTen } from "../../components/useTopTen/useTopTen";
import Groceries from "../../components/Groceries/groceries";
import KitchenCategories from "../../components/KitchenCategories/kitchenCategories";
import MobileAccessories from "../../components/MobileAccessories/mobileAccessories";
import SmartPhone from "../../components/SmartPhone/smartPhone";
import Menu from "../../components/Menu/menu";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SportAccessory from "../../components/SportAccessory/sportAccessory";

function Home() {
  const show = "home";

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
  };

  const { top } = useTopTen();

  return (
    <>
      <div className="home">
        <Container>
          <Row>
            <Col xs={3} className="pr-0 d-none d-lg-block">
              <div className="list-category">
                <Menu />

                <MainHeader show={show} />
                <Link to="/product-list">Xem thêm</Link>
              </div>
            </Col>
            <Col xs={9} className="">
              <MainSupport />
              <div className="adv mt-3">
                <Row>
                  <Col xl={8} lg={8} sm={12}>
                    <div className="slider-wrapper d-md-block">
                      {/* <div className="left"> */}
                      <Slider {...settings}>
                        <div className="item-image">
                          <img src={anh_4} alt="Ảnh" />
                        </div>
                        <div className="item-image">
                          <img src={anh_2} alt="Ảnh" />
                        </div>
                        <div className="item-image">
                          <img src={anh_3} alt="Ảnh" />
                        </div>
                        <div className="item-image">
                          <img src={anh_4} alt="Ảnh" />
                        </div>
                        <div className="item-image">
                          <img src={anh_5} alt="Ảnh" />
                        </div>
                      </Slider>
                    </div>
                  </Col>
                  <Col
                    xl={4}
                    lg={4}
                    className="px-0 d-sm-none d-none d-lg-block"
                  >
                    <div className="right">
                      <img src={anh_2} alt="Ảnh" />
                    </div>
                    <div className="right">
                      <img src={anh_3} alt="Ảnh" />
                    </div>
                  </Col>
                </Row>
                <Row>
                  <div className="footer d-sm-none d-none d-lg-flex">
                    <Col xl={4} lg={4} className="pr-0">
                      <div className="">
                        <img src={anh_3} alt="Ảnh" />
                      </div>
                    </Col>
                    <Col xl={4} lg={4} className="pr-0">
                      <div className="">
                        <img src={anh_4} alt="Ảnh" />
                      </div>
                    </Col>
                    <Col xl={4} lg={4} className="pr-0">
                      <div className="">
                        <img src={anh_5} alt="Ảnh" />
                      </div>
                    </Col>
                  </div>
                </Row>
              </div>
            </Col>
          </Row>
          <h2 className="top mt-5">Top 10 nhóm sản phẩm bán chạy nhất</h2>
          <Row className="mt-5">
            <div className="wrapper">
              <div className="top-ten d-flex justify-content-between">
                {top &&
                  top.map((item) => {
                    return (
                      <Col
                        sm={3}
                        md={2}
                        lg={1}
                        xs={6}
                        className="px-0 mr-xl-3"
                        key={item.id}
                      >
                        <div className="best-seller">
                          <div className="">
                            <img src={item.thumbnail} alt="Ảnh" />
                            <span>
                              {item.category.charAt(0).toUpperCase() +
                                item.category.slice(1)}
                            </span>
                          </div>
                        </div>
                      </Col>
                    );
                  })}

                <div className="slide d-lg-none d-md-inline">
                  <GrNext />
                </div>
              </div>
            </div>
          </Row>
          <h2 className="mt-5">Hàng tạp hóa</h2>
          <Groceries />
          <Row>
            <div className="more">
              <button>Xem tất cả</button>
              <GrNext className="icon" />
            </div>
          </Row>
          <h2 className="mt-5">Dụng cụ nhà bếp</h2>
          <KitchenCategories />
          <Row>
            <div className="more">
              <button>Xem tất cả</button>
              <GrNext className="icon" />
            </div>
          </Row>
          <h2 className="mt-5">Phụ kiện điện thoại</h2>
          <MobileAccessories />
          <Row>
            <div className="more">
              <button>Xem tất cả</button>
              <GrNext className="icon" />
            </div>
          </Row>
          <h2 className="mt-5">Điện thoại</h2>
          <SmartPhone />
          <Row>
            <div className="more">
              <button>Xem tất cả</button>
              <GrNext className="icon" />
            </div>
          </Row>
          <h2 className="mt-5">Phụ kiện thể thao </h2>
          <SportAccessory />
          <Row>
            <div className="more">
              <button>Xem tất cả</button>
              <GrNext className="icon" />
            </div>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default Home;
