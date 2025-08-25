import { PiGreaterThanThin } from "react-icons/pi";
import { Link } from "react-router-dom";
import "./title.css";

export default function Title(props) {
  return (
    <>
      <div className="category">
        <Link to="/">Trang chủ</Link>
        <PiGreaterThanThin />

        <span>
          {!props.attribute?.categoryName
            ? "Tất cả sản phẩm"
            : props.attribute?.categoryName}
        </span>
        <PiGreaterThanThin
          className={props.attribute?.productName ? "" : "d-none"}
        />

        <span>
          {!props.attribute?.productName ? "" : props.attribute?.productName}
        </span>
      </div>
    </>
  );
}
