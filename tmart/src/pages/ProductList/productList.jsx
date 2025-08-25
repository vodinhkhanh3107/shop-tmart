import Container from "react-bootstrap/esm/Container";
import MainTitle from "../../components/MainTitle/mainTitle";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import "./productList.css";

import OptionInput from "../../components/OptionInput/optionInput";
import RenderProducts from "../../components/RenderProducts/renderProducts";
import { useDispatch, useSelector } from "react-redux";
export default function ProductList() {

  const dispath = useDispatch();
  const state = useSelector(state => state.fetchApi);
  
  const handleChangePage = (e) => {
    const listPages = document.querySelectorAll(".pages span");
    listPages.forEach(item => {
      if(item.textContent !== "..."){
        item.classList.remove("active");

        item.textContent = +item.textContent + 1;
      }
    })
    e.target.classList.add("active");
  }

  
  return (
    <>
      <MainTitle />
      <div className="product-list">
        <Container>
          <Row>
            <Col sm={3} lg={3} className="pl-0 d-none d-lg-block">
              <OptionInput />
            </Col>

            <Col sm={12} md={12} lg={9}>
              <Row>
                <h2>Tất cả sản phẩm</h2>
              </Row>
              
              <Row>
                <RenderProducts />
              </Row>
              
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
