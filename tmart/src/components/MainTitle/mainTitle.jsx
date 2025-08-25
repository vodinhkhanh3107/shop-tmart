import Title from "../Title/title";
import MainHeader from "../MainHeader/mainHeader";
import MainSupport from "../MainSupport/mainSupport";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Menu from "../Menu/menu";

export default function MainTitle(props) {
  return (
    <>
      <div className="">
        <Container>
          <Row>
            <Col >
              <Menu />
            </Col>
            <Col sm={3} lg={4} className="px-0 d-none">
              <MainHeader />
            </Col>
            <Col sm={9} lg={8} className="px-0">
              <MainSupport />
            </Col>
          </Row>
          <Row>
            <Title attribute={props.attribute}/>
          </Row>
        </Container>
      </div>
    </>
  );
}
