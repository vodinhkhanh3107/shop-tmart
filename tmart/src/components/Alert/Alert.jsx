import { TiTick } from "react-icons/ti";
import "./alert.css";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

export default function Alert() {
  const [showAlert, setShowAlert] = useState(false);
  const state = useSelector((state) => state.cart);
  
  const isShowAlert = state.some(element => {  
    return element.show === true
  });

  useEffect(() => {
    if (state.length > 0 && isShowAlert === true) {
      console.log("ok")
      setShowAlert(true);
      const timer = setTimeout(() => {
        setShowAlert(false)
      },4000)
    } else {
      setShowAlert(false);
    }
  }, [state.length,isShowAlert]);

  return (
    <>
      <div className={showAlert ? "alert active" : "alert"}>
        <TiTick className="icon" />

        <p>Thêm vào giỏ hàng thành công!</p>
      </div>
    </>
  );
}
