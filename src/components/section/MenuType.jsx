import React from "react";
import { Link } from "react-router-dom";

const MenuType = () => {
  return (
    <section id="menuType">
      <h1>MenuType</h1>
      <Link to="/menu/cake">
        <h2>케잌메뉴 바로가기</h2>
      </Link>
    </section>
  );
};

export default MenuType;
