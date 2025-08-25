import { useRef, useReducer, useEffect } from "react";

export function useSlider() {
  const sliderWrapper = useRef();
  const init = {
    sliderValue: 0,
    sliderCounter: 1,
  };
  const reducer = (state, action) => {
    switch (action.type) {
      case "next":
        return {
          sliderCounter: state.sliderCounter + 1,
          sliderValue: state.sliderValue + action.values.width,
        };
      case "prev":
        return {
          sliderCounter: state.sliderCounter - 1,
          sliderValue: state.sliderValue - action.values.width,
        };
      default:
        return {
          ...state,
          sliderCounter: action.values.index + 1,
          sliderValue: action.values.index * action.values.width,
        };
    }
  };
  const [slider, dispath] = useReducer(reducer, init);
  useEffect(() => {
    const footerImages = document.querySelectorAll(".footer-img img");
    const imageFirst = footerImages[slider.sliderCounter - 1];
    footerImages.forEach((item) => {
      if (item.classList.contains("active")) {
        item.classList.remove("active");
      }
    });
    imageFirst && imageFirst.classList.add("active");

    updateSliderTransform(slider.sliderValue);
  }, [slider]);

  const updateSliderTransform = (value) => {
    sliderWrapper.current.style.transform = `translateX(-${value}px)`;
  };

  const setSlider = (TypeOrIndex) => {
    const items = sliderWrapper.current.querySelectorAll("img");
    const width = sliderWrapper.current.clientWidth;
    if (TypeOrIndex === "next" && slider.sliderCounter < items.length) {
      dispath({
        type: "next",
        values: {
          width,
        },
      });
    } else if (TypeOrIndex === "prev" && slider.sliderCounter > 1) {
      dispath({
        type: "prev",
        values: {
          width,
        },
      });
    } else if (typeof TypeOrIndex === "number") {
      dispath({
        type: "number",
        values: {
          index: TypeOrIndex - 1,
          width,
        },
      });
    }
  };

  const handleSlider = (e) => {
    if (e.target.matches(".next")) {
      setSlider("next");
    } else if (e.target.matches(".prev")) {
      setSlider("prev");
    } else {
      const index = [...e.target.parentNode.children].indexOf(e.target);
      if (index !== -1) {
        setSlider(index + 1);
      }
    }
  };
  return {
    sliderWrapper,
    handleSlider
  }
}
