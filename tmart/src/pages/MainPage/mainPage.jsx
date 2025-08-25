import Header from "../Header/header";
import Footer from "../Footer/footer";
import Contact from "../../components/Contact/contact";
import { Outlet} from "react-router-dom";
export default function MainPage() {
  
  return (
    <>
      <div className="app">
        <Header />

        <Outlet />

        <Footer />
        <Contact />
      </div>
    </>
  );
}
