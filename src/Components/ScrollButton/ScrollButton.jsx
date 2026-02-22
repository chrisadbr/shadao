import React, { useEffect, useState } from "react";
import { IoIosArrowDropup } from "react-icons/io";
import "./ScrollButton.css";

const ScrollButton = () => {
  const [visible, setVisible] = useState(false);
  //
  const toggleVisibility = () => {
    if (window.pageYOffset > 1000) {
      setVisible(true);
    } else if (window.pageYOffset <= 1000) {
      setVisible(false);
    }
  };
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
  }, []);
  return (
    <div className="scroll__to__top__btn">
      {visible && (
        <IoIosArrowDropup className="scroll__top__btn" onClick={scrollToTop} />
      )}
    </div>
  );
};

export default ScrollButton;
