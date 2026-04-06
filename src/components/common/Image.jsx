import React from "react";

const Image = ({ blindTitle, title, desc, data }) => {
  return (
    <section id="imageType" className="section">
      <h1 className="blind">{blindTitle}</h1>
      <h2>{title}</h2>
      <p>{desc}</p>
      <div className="image_inner container">
        {data.map((image) => (
          <article className={`image ${image.className}`} key={image.id}>
            <h3 className="image_title">{image.title}</h3>
            <p className="image_desc">{image.desc}</p>
            <p className={`image_btn ${image.btnClsaa}`}>자세히 보기</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Image;
