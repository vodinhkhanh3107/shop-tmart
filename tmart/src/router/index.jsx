import MainPage from "../pages/MainPage/mainPage";
import Home from "../pages/Home/home";
import DetailProduct from "../pages/DetailProduct/DetailProduct.jsx";
import Cart from "../components/Cart/cart";
import ProductList from "../pages/ProductList/productList";
import PayMent from "../pages/Payment/payment";
import Bill from "../pages/Bill/bill";
import Error404 from "../pages/Error404/error404";

export const allRouter = [
  {
    element: <MainPage />,
    path: "/",
    children: [
      {
        element: <Home />,
        path: "/",
      },
      {
        element: <DetailProduct />,
        path: "detail-product",
      },
      {
        element: <Cart />,
        path: "cart",
      },
      {
        element: <ProductList />,
        path: "product-list",
      },
      {
        element: <PayMent />,
        path: "payment",
      },
      {
        element: <Bill />,
        path: "bill",
      },
      
    ],
  },
];
