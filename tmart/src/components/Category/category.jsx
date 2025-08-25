import { GrNext } from "react-icons/gr";
import { Link } from "react-router-dom";


export default function Category(props) {
  return (
    <li key={props.index}>
      <Link to="/product-list" className="text-left text-secondary text-decoration-none">
        <span>{props.item.charAt(0).toUpperCase() + props.item.slice(1)}</span>

      </Link>
      <GrNext />
    </li>
  );
}
