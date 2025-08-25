import Logo from "../../assets/image/Logo.webp";
import "../../assets/style/main.css";
import "./header.css";
import { CiFaceSmile } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { IoCart } from "react-icons/io5";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import CategoryHeader from "../../components/CategoryHeader/categoryHeader";
import { useDispatch, useSelector } from "react-redux";
import { FaListUl } from "react-icons/fa";
import { BsGrid3X3Gap } from "react-icons/bs";
import { setDetailProduct } from "../../constant/setDetailProduct";
import { showDetail } from "../../actions/showDetail";

function Header() {
  const [showCategoryHeader, setShowCategoryHeader] = useState(false);
  const [showModalSearch, setShowModalSearch] = useState(false);
  const [res, setRes] = useState("");
  const inputRef = useRef();
  const [data, setData] = useState([]);
  const [dataSeacrh, setDataSearch] = useState([]);
  const dispath = useDispatch();
  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch("http://localhost:3002/categories");
      const data = await response.json();
      const listData = data.map((item) => {
        return Object.values(item)[0];
      });
      setData(listData.flat());
    }

    fetchProducts();
    const setPlaceholder = () => {
      setTimeout(() => {
        inputRef.current.placeholder = "Bạn cần tìm gì...";
      }, 0);

      setTimeout(() => {
        inputRef.current.placeholder = "Nhập tên sản phẩm...";
      }, 4000);
    };
    setPlaceholder();
    const timer = setInterval(() => {
      setPlaceholder();
    }, 8000);

    const handleScroll = () => {
      const header = document.querySelector(".header");
      if (window.pageYOffset >= header.clientHeight) {
        header.classList.add("fixed");
      } else {
        header.classList.remove("fixed");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(timer);
    };
  }, []);

  // Hien thi danh muc bằng thanh bar
  const handleShowCategories = () => {
    const header = document.querySelector(".header");
    setShowCategoryHeader(true);
  };
  // Đóng danh muc bằng dấu x
  const handleCloseModal = () => {
    setShowCategoryHeader(false);
  };

  // Tìm kiếm sản phẩm
  const handleSearchProduct = (e) => {
    if (e.target.value !== "") {
      setShowModalSearch(true);
      const text = e.target.value;
      setRes(`"${text}"`);
      const searchRes = data.filter((item) => {
        return item.title.toLowerCase().includes(text);
      });

      setDataSearch(searchRes);
    } else {
      setShowModalSearch(false);
    }
  };

  const handleShowDetail = (e) => {
    setDetailProduct(e,dataSeacrh,dispath,showDetail);
    setShowModalSearch(false);
  };

  const stateCart = useSelector((state) => state.cart);
  const lengthCart =
    stateCart !== undefined && stateCart.length > 0
      ? stateCart.reduce((total, item) => {
          return item.quantity + total;
        }, 0)
      : [];


  const handleCloseSearch = () => {
    setShowModalSearch(false)
  }
  return (
    <>
      <div className="header pt-3 pb-xl-0 pb-3">
        <Container>
          <Row>
            <Col sm={4} xs={6} className="d-lg-none">
              <FaBars
                className="mt-3 d-block d-sm-none d-sm-block d-md-block d-lg-none bar"
                onClick={handleShowCategories}
              />
            </Col>
            <Col md={4} lg={3} sm={4} xs={6}>
              <div className="img mb-md-3">
                <Link to="/">
                  <img src={Logo} alt="Ảnh logo" />
                </Link>
              </div>
            </Col>
            <Col md={12} lg={5} xl={5}>
              <div className="search mt-2">
                <input
                  type="text"
                  placeholder="Bạn cần tìm gì..."
                  className="px-3 w-100 p-3"
                  onChange={handleSearchProduct}
                  ref={inputRef}
                />
                <CiSearch className="search-icon h-75" />
              </div>
            </Col>
            <Col lg={2} xl={2} className="d-none d-lg-block">
              <div className="account mt-md-2">
                <CiFaceSmile />
                <span>Tài khoản</span>
              </div>
            </Col>
            <Col sm={4} md={3} lg={2} xl={2}>
              <div className="cart mt-1 mb-md-3 d-sm-none d-md-flex">
                <IoCart className="icon" />
                <Link to="/cart">Giỏ hàng</Link>
                {lengthCart > 0 ? (
                  <span className="quantity">{lengthCart}</span>
                ) : (
                  ""
                )}
              </div>
            </Col>
          </Row>
        </Container>
        {showCategoryHeader ? (
          <CategoryHeader handleClick={handleCloseModal} />
        ) : (
          ""
        )}
      </div>
      <div className={showModalSearch ? "modal-search" : "d-none"} onClick={handleCloseSearch}>
        <div className="box">
          <div className="display">
            <p>
              Kết quả tìm kiếm cho <span>{res}</span>
            </p>
            <div className="icon">
              <FaListUl />
              <BsGrid3X3Gap />
            </div>
          </div>
          <p className="res">Hiển thị kết quả:</p>
          <div className="display-list">
            {dataSeacrh &&
              dataSeacrh.map((item) => {
                return (
                  <div className={`item ${item?.category}`} key={item.id} id={item.id}>
                    <Link to="/detail-product">
                      <img
                        src={item.thumbnail}
                        alt="Ảnh"
                        onClick={handleShowDetail}
                      />
                    </Link>
                    <div className="infor-product">
                      <p className="name">{item.description}</p>
                      <span className="price-discount">{item.price}$</span>
                      <span className="price">
                        {(item.price - item.discountPercentage).toFixed(2)}$
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
