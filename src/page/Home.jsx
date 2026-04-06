import React from "react";
import Slider from "../components/section/Slider";
import Image from "../components/common/Image";
import ImageText from "../components/common/ImageText";
import Card from "../components/section/Card";
import Banner from "../components/section/Banner";
import { imageData } from "../data/imageData";

const Home = () => {
  return (
    <div>
      <Slider />
      <Image
        blindTitle={"디저트 만들기"}
        title={"111111프리미어 케이크와 디저트를 만나보세요"}
        desc={"111111유러피언 디저트의 본질을 추구한"}
        data={imageData}
      />
      <ImageText />
      <Card />
      <Banner />
    </div>
  );
};

export default Home;
