import React from "react";
import AboutType from "../components/section/AboutType";
import Image from "../components/common/Image";
import { imageData2 } from "../data/imageData";

const About = () => {
  return (
    <>
      <AboutType />
      <Image
        blindTitle={"디저트 만들기"}
        title={"222222프리미어 케이크와 디저트를 만나보세요"}
        desc={"222222유러피언 디저트의 본질을 추구한"}
        data={imageData2}
      />
    </>
  );
};

export default About;
