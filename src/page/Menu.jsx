import React from "react";
import MenuType from "../components/section/MenuType";
import ImageText from "../components/common/ImageText";
import { imageTextData } from "../data/imageTextData";

const Menu = () => {
  return (
    <>
      <MenuType />
      <ImageText blindText={"1221212"} data={imageTextData} />
    </>
  );
};

export default Menu;
