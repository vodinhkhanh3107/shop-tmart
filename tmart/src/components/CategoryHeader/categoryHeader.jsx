import { CiFaceSmile } from "react-icons/ci";
import MainHeader from "../MainHeader/mainHeader";
import "./categoryHeader.css";

export default function CategoryHeader(props) {
  const show = "header";


  return (
    <div className="acc-cate">
      <div className="account mx-0 my-0 py-3 px-3">
        <CiFaceSmile className="icon" />
        <div className="sign-up">
          <span>Tài khoản</span>
          <span>Đăng nhập</span>
        </div>
        <span className="close" onClick={props.handleClick}>x</span>
      </div>
      <div className="list-category">
        <MainHeader show={show} />
      </div>
    </div>
  );
}
